import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));

test('uses only the official argument-free command on the addressed session', () => {
  assert.match(source, /ctx\.remote\.commands\.execute\(sessionId, '\/compact', \[\]\)/);
  assert.doesNotMatch(source, /compactNow|compactRegion|inputActions\.|document\.body|MutationObserver/);
  assert.match(source, /disposed \|\| state.busy/);
  assert.match(source, /conversation\.composer\.dock/);
  assert.doesNotMatch(source, /conversation\.context\.actions/);
  assert.match(source, /contextPressure/);
});
test('matches native menu geometry, material, chart colors, and anchor positioning', () => {
  for (const marker of ['width:min(264px', 'padding:12px;border:0', '--dsw-specific-menu',
    '--dsw-elevation-prominent', '--dsw-radius-lg', '--dsw-alias-chart-system',
    '--dsw-alias-chart-tools', '--dsw-alias-chart-messages', 'positionAnchor: anchorName']) assert.ok(source.includes(marker), marker);
  assert.match(source, /projectedTokens \?\? pressure\?\.pressureTokens/);
  assert.match(source, /:has\(\.dsh-mcb-root\)/);
});
test('keeps the headline percentage suffix singular and restores keyboard focus', () => {
  assert.ok(source.includes("aria: '上下文已用 {percent}'"));
  assert.ok(source.includes("aria: '{percent} of context used'"));
  assert.match(source, /e\.key !== 'Escape'/);
  assert.match(source, /trigger\.current\?\.focus/);
  assert.match(source, /aria-disabled/);
  assert.match(source, /'aria-live': 'polite'/);
  assert.match(source, /dsh-mcb-live/);
  assert.match(source, /operation\.busy && h\('span', \{ className: 'dsh-mcb-busy'/);
});
test('renders no command result text in the popover', () => {
  assert.doesNotMatch(source, /notice/);
  assert.doesNotMatch(source, /result\.(text|kind)/);
  assert.doesNotMatch(source, /dsh-mcb-error/);
  assert.match(source, /reason && !operation\.busy/);
  assert.match(source, /publish\(\{ busy: false \}\)/);
});
test('does not import private DSH Client packages or install another React', () => {
  assert.deepEqual([...source.matchAll(/require\('([^']+)'\)/g)].map(m => m[1]), ['react']);
  assert.equal(manifest.dependencies, undefined);
});
test('package resources are present and localized', () => {
  for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md']) {
    assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), file);
  }
  for (const locale of ['en', 'zh']) {
    const data = JSON.parse(readFileSync(new URL(`../locale/${locale}.json`, import.meta.url)));
    assert.ok(data.meta.title && data.meta.description);
  }
  assert.equal(manifest.dsh.client.platform, 'web');
  assert.equal(manifest.engines.dsh, '^0.3.0-rc.3');
});
test('cleans up plugin-owned operations and respects both themes', () => {
  assert.match(source, /operation\.dispose\(\)/);
  assert.match(source, /listeners\.clear\(\)/);
  assert.match(source, /prefers-reduced-motion/);
  assert.doesNotMatch(source, /#[0-9a-fA-F]{3,8}\b|rgba?\(/);
});
