import test from 'node:test';
import assert from 'node:assert/strict';
import { auditText, rules, toSarif } from '../src/audit.js';

test('rules exist', () => assert.equal(rules.length, 22));
test('audit detects issues', () => assert.equal(auditText('FROM alpine:latest\nCMD echo hi').length, 3));
test('sarif format', () => assert.equal(toSarif([]).version, '2.1.0'));
