// Usage: node scripts/check-website.mjs <phone|-> <name> [<name> ...]
//   e.g. node scripts/check-website.mjs "0543 292 64 52" "mika pet" "mika pet kuafor" calistoconcept
// Guesses the domains of a business from its name variants and Instagram handle and lists those that answer.
// "PHONE MATCH" means the business already has a site. No match is a hint, not proof: open the sites that look related.
import { Resolver } from "node:dns/promises";

const TLDS = [".com", ".com.tr", ".net", ".istanbul"];
const WORKERS = 12;
const DEADLINE_MS = 55_000;
const TURKISH = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };

const [phone, ...names] = process.argv.slice(2);
if (!phone || names.length === 0) {
  console.error('Usage: node scripts/check-website.mjs <phone|-> <name> [<name> ...]');
  process.exit(1);
}

// The last ten digits are the same with and without 0 or +90 in front.
const phoneDigits = phone.replace(/\D/g, "").slice(-10);

function labels(name) {
  const words = name
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşü]/g, c => TURKISH[c])
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return [words.join(""), words.join("-")];
}

const queue = [...new Set(names.flatMap(labels))].flatMap(label => TLDS.map(tld => label + tld));
const total = queue.length;
let checked = 0;

// Public resolvers with a short timeout: the system resolver blocks for seconds on every dead domain.
const resolver = new Resolver({ timeout: 1500, tries: 2 });
resolver.setServers(["1.1.1.1", "8.8.8.8"]);

async function findHost(domain) {
  for (const host of [domain, `www.${domain}`]) {
    try {
      await resolver.resolve4(host);
      return host;
    } catch (error) {
      if (!["ENOTFOUND", "ENODATA"].includes(error.code)) console.log(`${domain}: DNS ${error.code}, not checked`);
    }
  }
  return null;
}

async function describe(host) {
  let failure = "";
  for (const protocol of ["https", "http"]) {
    try {
      const res = await fetch(`${protocol}://${host}`, {
        signal: AbortSignal.timeout(6000),
        headers: { "User-Agent": "Mozilla/5.0" },
      });
      const html = await res.text();
      const title = html.match(/<title[^>]*>([^<]*)/i)?.[1].trim().slice(0, 80) ?? "no title";
      const match = phoneDigits.length === 10 && html.replace(/[\s().+-]/g, "").includes(phoneDigits);
      return `${res.status} ${res.url} "${title}"${match ? " PHONE MATCH" : ""}`;
    } catch (error) {
      failure = error.cause?.code ?? error.name;
    }
  }
  return `registered, does not open (${failure})`;
}

async function work() {
  while (queue.length > 0) {
    const domain = queue.shift();
    const host = await findHost(domain);
    if (host) console.log(`${domain}: ${await describe(host)}`);
    checked++;
  }
}

const deadline = setTimeout(() => {
  console.log(`Stopped at the time limit: ${checked} of ${total} domains checked`);
  process.exit(1);
}, DEADLINE_MS);
await Promise.all(Array.from({ length: WORKERS }, work));
clearTimeout(deadline);
console.log(`${checked} of ${total} domains checked`);
