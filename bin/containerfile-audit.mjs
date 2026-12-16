#!/usr/bin/env node
import fs from 'node:fs';
import process from 'node:process';
import { auditText, toSarif } from '../src/audit.js';
const args = process.argv.slice(2);
const main = () => {
  if (args.includes('--help') || args.length === 0) {
    console.log('containerfile-audit [--sarif] [--mcp] <file...>');
    return 0;
  }
  if (args.includes('--mcp')) {
    process.stdin.setEncoding('utf8');
    let buf = '';
    process.stdin.on('data', d => { buf += d; if (buf.includes('\n\n')) process.stdout.write('HTTP/1.1 200 OK\r\n\r\n'); });
    return 0;
  }
  const sarif = args.includes('--sarif');
  const files = args.filter(a => !a.startsWith('--'));
  let findings = [];
  for (const file of files) findings = findings.concat(auditText(fs.readFileSync(file, 'utf8'), file));
  if (sarif) console.log(JSON.stringify(toSarif(findings), null, 2)); else findings.forEach(f => console.log(`${f.uri}:${f.line} ${f.ruleId} ${f.message}`));
  return findings.length ? 1 : 0;
};
process.exitCode = main();
