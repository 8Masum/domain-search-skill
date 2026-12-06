#!/usr/bin/env node
/**
 * check_domains.js: bulk domain availability via public RDAP registry lookups.
 *
 * Usage:
 *   node check_domains.js name1 name2 --tld com
 *   node check_domains.js --file candidates.txt --tld com --json
 *
 * Status meanings:
 *   available  RDAP 404, no registration record (confirm price on a registrar: may be premium)
 *   taken      RDAP 200, registered
 *   unknown    any other response or network error (check manually)
 *
 * Only the domain name is sent to the registry.
 */
'use strict';

const fs = require('fs');

const MAX_CONCURRENCY = 4;
const REQUEST_TIMEOUT_MS = 10000;
const RETRY_DELAY_MS = 1500;
const MAX_RETRIES = 2;
const VALID_LABEL = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;

const RDAP_BASE = {
  com: 'https://rdap.verisign.com/com/v1/domain/',
  net: 'https://rdap.verisign.com/net/v1/domain/',
};

function parseArgs(argv) {
  const opts = { names: [], tld: 'com', json: false, file: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--tld') opts.tld = String(argv[++i] || '').replace(/^\./, '').toLowerCase();
    else if (arg === '--file') opts.file = argv[++i];
    else if (arg === '--json') opts.json = true;
    else opts.names.push(arg);
  }
  if (opts.file) {
    const lines = fs.readFileSync(opts.file, 'utf8').split(/\r?\n/);
    opts.names.push(...lines.map((l) => l.replace(/#.*/, '').trim()).filter(Boolean));
  }
  return opts;
}

function normalize(name, tld) {
  const label = name.toLowerCase().trim().replace(new RegExp(`\\.${tld}$`), '');
  return VALID_LABEL.test(label) ? label : null;
}

function rdapUrl(label, tld) {
  const base = RDAP_BASE[tld] || 'https://rdap.org/domain/';
  return `${base}${label}.${tld}`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function lookup(label, tld, attempt = 0) {
  const domain = `${label}.${tld}`;
  const base = { domain, length: label.length };
  try {
    const res = await fetch(rdapUrl(label, tld), {
      headers: { accept: 'application/rdap+json' },
      redirect: 'follow',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (res.status === 404) return { ...base, status: 'available' };
    if (res.status === 200) return { ...base, status: 'taken' };
    if (res.status === 429 && attempt < MAX_RETRIES) {
      await sleep(RETRY_DELAY_MS * (attempt + 1));
      return lookup(label, tld, attempt + 1);
    }
    return { ...base, status: 'unknown', detail: `HTTP ${res.status}` };
  } catch (err) {
    if (attempt < MAX_RETRIES) {
      await sleep(RETRY_DELAY_MS);
      return lookup(label, tld, attempt + 1);
    }
    return { ...base, status: 'unknown', detail: err.message };
  }
}

async function runPool(labels, tld) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < labels.length) {
      const label = labels[next];
      next += 1;
      results.push(await lookup(label, tld));
    }
  }
  const workers = Array.from({ length: Math.min(MAX_CONCURRENCY, labels.length) }, worker);
  await Promise.all(workers);
  return results;
}

function printTable(results) {
  const order = { available: 0, unknown: 1, taken: 2 };
  const sorted = [...results].sort(
    (a, b) => order[a.status] - order[b.status] || a.length - b.length || a.domain.localeCompare(b.domain),
  );
  for (const r of sorted) {
    const detail = r.detail ? `  (${r.detail})` : '';
    console.log(`${r.status.padEnd(10)} ${String(r.length).padStart(2)}  ${r.domain}${detail}`);
  }
  const count = (s) => results.filter((r) => r.status === s).length;
  console.log(`\nchecked ${results.length}: ${count('available')} available, ${count('taken')} taken, ${count('unknown')} unknown`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!/^[a-z]{2,24}$/.test(opts.tld)) {
    console.error(`Invalid TLD: "${opts.tld}"`);
    process.exit(2);
  }
  const rejected = opts.names.filter((n) => !normalize(n, opts.tld));
  const labels = [...new Set(opts.names.map((n) => normalize(n, opts.tld)).filter(Boolean))];
  if (rejected.length) console.error(`Skipped invalid names: ${rejected.join(', ')}`);
  if (!labels.length) {
    console.error('No valid names. Usage: node check_domains.js name1 name2 [--file list.txt] [--tld com] [--json]');
    process.exit(2);
  }
  const results = await runPool(labels, opts.tld);
  if (opts.json) console.log(JSON.stringify(results, null, 2));
  else printTable(results);
}

main().catch((err) => {
  console.error(`check_domains failed: ${err.message}`);
  process.exit(1);
});
