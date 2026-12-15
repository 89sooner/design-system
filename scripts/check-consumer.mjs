/* global document, getComputedStyle */
// Accessible names follow the packages' English default labels (CR-053); the fixture's own copy stays Korean.
/** FR-CMP-013 / WP-029: install real tarballs in isolated consumers. Never publishes. */
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';
const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const output = resolve(process.env.CONSUMER_OUTPUT ?? '/tmp/conductor-consumers');
const tarballs = resolve(process.env.CONSUMER_TARBALLS ?? join(output, 'tarballs'));
const pnpm = process.env.PNPM_BIN ?? 'pnpm';
function run(command, args, cwd, log) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, maxBuffer: 20 * 1024 * 1024 });
  writeFileSync(log, `${result.stdout ?? ''}\n${result.stderr ?? ''}`);
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed (${result.status}); see ${log}`);
}
mkdirSync(tarballs, { recursive: true });
if (!process.argv.includes('--existing-tarballs')) {
  for (const pkg of ['tokens', 'css', 'react']) run(pnpm, ['pack', '--pack-destination', tarballs], join(root, 'packages', pkg), join(output, `pack-${pkg}.log`));
}
const dependencies = Object.fromEntries(['tokens', 'css', 'react'].map(pkg => {
  const name = JSON.parse(readFileSync(join(root, 'packages', pkg, 'package.json'), 'utf8')).name;
  const tgz = readdirSync(tarballs).find(file => file.startsWith(`conductor-by-89soone-${pkg}-`) && file.endsWith('.tgz'));
  if (!tgz) throw new Error(`Missing packed ${pkg} in ${tarballs}`);
  return [name, `file:${join(tarballs, tgz)}`];
}));
writeFileSync(join(output, 'artifacts.json'), JSON.stringify(Object.fromEntries(Object.entries(dependencies).map(([name, path]) => [name, { tarball: path.slice(5), sha256: createHash('sha256').update(readFileSync(path.slice(5))).digest('hex') }])), null, 2));
/** Focus comes back once the layer's exit animation ends (CR-047), not on the same frame as the key press. */
async function focusReturnsTo(locator) {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (await locator.evaluate(element => element === document.activeElement)) return;
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  assert.fail('Focus did not return to the trigger within 2 seconds');
}
/**
 * DEV-072 · CR-094: the css README tells Vite 8 users how to keep `:dir()`. The vite8 fixture builds with that
 * exact code block, so the guidance and this check cannot drift apart.
 */
function readmeFixture(marker) {
  const readme = readFileSync(join(root, 'packages/css/README.md'), 'utf8');
  const at = readme.indexOf(`<!-- consumer-fixture: ${marker}`);
  if (at === -1) throw new Error(`packages/css/README.md has no consumer-fixture: ${marker} block`);
  const block = /```ts\n([\s\S]*?)```/.exec(readme.slice(at));
  if (!block) throw new Error(`consumer-fixture: ${marker} is not followed by a ts code block`);
  return block[1];
}
/** FR-CSS-006: a switch under dir="rtl" takes the mirrored thumb travel, whatever the page language. */
async function rtlMirroring(page) {
  const travel = await page.evaluate(() => Object.fromEntries(['ltr', 'rtl'].map(dir => {
    const probe = document.createElement('span');
    probe.className = 'cdt-switch';
    probe.setAttribute('dir', dir);
    document.body.append(probe);
    const value = getComputedStyle(probe).getPropertyValue('--cdt-switch-thumb-travel').trim();
    probe.remove();
    return [dir, value];
  })));
  assert.notEqual(travel.ltr, '', 'The switch thumb travel token must resolve');
  assert.equal(Number.parseFloat(travel.rtl), -Number.parseFloat(travel.ltr), `:dir(rtl) must mirror the switch thumb (ltr ${travel.ltr}, rtl ${travel.rtl})`);
  return travel;
}
async function browserCheck(cwd, next, port) {
  const log = [];
  const server = spawn(pnpm, next ? ['exec', 'next', 'start', '--hostname', '127.0.0.1', '--port', String(port)] : ['exec', 'vite', 'preview', '--strictPort', '--host', '127.0.0.1', '--port', String(port)], { cwd, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
  server.stdout.on('data', value => log.push(String(value))); server.stderr.on('data', value => log.push(String(value)));
  let browser;
  try {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (server.exitCode !== null) throw new Error('Consumer server exited before readiness');
      try { const response = await fetch(`http://127.0.0.1:${port}`); if (response.ok) break; } catch { /* Server startup is retried until its bounded readiness deadline. */ }
      if (attempt === 99) throw new Error('Consumer server did not become ready');
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(`http://127.0.0.1:${port}`);
    const rtl = await rtlMirroring(page);
    await page.getByRole('button', { name: 'Hydrated 0', exact: true }).click();
    await page.getByRole('button', { name: 'Hydrated 1', exact: true }).waitFor();
    await page.getByRole('button', { name: 'View options', exact: true }).click();
    await page.getByRole('dialog', { name: 'Options', exact: true }).waitFor();
    await page.keyboard.press('Escape');
    await focusReturnsTo(page.getByRole('button', { name: 'View options', exact: true }));
    const preview = page.getByRole('button', { name: 'Preview PR A · 한글 검색', exact: true });
    await preview.click(); await page.getByRole('heading', { name: 'PR preview', exact: true }).waitFor();
    await page.getByRole('button', { name: 'Close preview', exact: true }).click();
    await focusReturnsTo(preview);
    await page.getByRole('tab', { name: 'Results', exact: true }).focus(); await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByRole('tab', { name: 'Results', exact: true }).getAttribute('aria-selected'), 'true');
    await page.waitForFunction(() => document.activeElement?.textContent === 'Relations');
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Select relation: synthetic:edge', exact: true }).click();
    await page.getByText('Evidence: Synthetic explicit reference', { exact: true }).waitFor();
    const relationUrl = page.url();
    await page.getByRole('link', { name: 'Skip to the equivalent list', exact: true }).click();
    assert.equal(page.url(), relationUrl, 'List alternative must preserve the consumer route');
    await page.evaluate(() => document.documentElement.setAttribute('data-cdt-theme', 'dark'));
    const darkText = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--cdt-text-primary'));
    await page.screenshot({ path: join(cwd, 'relation-dark.png'), fullPage: true });
    await page.evaluate(() => document.documentElement.setAttribute('data-cdt-theme', 'light'));
    const lightText = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--cdt-text-primary'));
    assert.notEqual(darkText, lightText, 'Theme semantic tokens must switch');
    await page.screenshot({ path: join(cwd, 'relation-light.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: join(cwd, 'relation-mobile.png'), fullPage: true });
    await page.getByRole('tab', { name: 'Processing', exact: true }).click();
    await page.getByText('검색 최신 여부는 미확인', { exact: true }).waitFor();
    assert.equal(await page.getByRole('button', { name: '합성 재시도', exact: true }).isDisabled(), true);
    assert.deepEqual(errors, [], 'Browser hydration/runtime console errors');
    return { hydration: 'passed', previewFocusReturn: 'passed', manualTabs: 'passed', relationEvidence: 'passed', processingPermission: 'passed', rtlMirroring: rtl, consoleErrors: errors };
  } finally {
    await browser?.close(); server.kill('SIGTERM'); writeFileSync(join(cwd, 'server.log'), log.join(''));
  }
}
const results = process.env.CONSUMER_ONLY ? JSON.parse(readFileSync(join(output, 'results.json'), 'utf8')).filter(result => result.fixture !== process.env.CONSUMER_ONLY) : [];
// vite8 (DEV-072, CR-094): Vite 8 minifies CSS with Lightning CSS, which lowers `:dir()` unless told not to.
const fixtures = [['vite18', '18.3.1', false, '7.3.6', 4318], ['vite19', '19.2.8', false, '7.3.6', 4320], ['next19', '19.2.8', true, null, 4319], ['vite8', '19.2.8', false, '8.4.0', 4321]];
for (const [name, react, next, vite, port] of fixtures) {
  if (process.env.CONSUMER_ONLY && process.env.CONSUMER_ONLY !== name) continue;
  const cwd = join(output, name); mkdirSync(cwd, { recursive: true });
  const manifest = { name: `conductor-consumer-${name}`, private: true, type: 'module', scripts: next ? { build: 'next build --webpack', start: 'next start' } : { build: 'vite build', start: 'vite --host 127.0.0.1' }, dependencies: { ...dependencies, react, 'react-dom': react, 'lucide-react': '0.468.0', ...(next ? { next: '16.3.1' } : { vite }) }, devDependencies: { ...(name === 'vite8' ? { lightningcss: '1.33.0' } : {}), typescript: '5.9.3', '@types/node': '22.20.1', '@types/react': react.startsWith('18') ? '18.3.18' : '19.2.18', '@types/react-dom': react.startsWith('18') ? '18.3.5' : '19.2.4' }, pnpm: { overrides: dependencies, onlyBuiltDependencies: ['esbuild', 'sharp'] } };
  writeFileSync(join(cwd, 'package.json'), JSON.stringify(manifest, null, 2));
  copyFileSync(join(root, 'fixtures/consumer/Consumer.tsx'), join(cwd, 'Consumer.tsx'));
  writeFileSync(join(cwd, 'tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2022', lib: ['DOM', 'ES2022'], module: 'ESNext', moduleResolution: 'Bundler', jsx: 'react-jsx', strict: true, noEmit: true, skipLibCheck: true, esModuleInterop: true, ...(next ? { allowJs: true, incremental: true, resolveJsonModule: true, isolatedModules: true, plugins: [{ name: 'next' }] } : {}) }, include: ['*.tsx', 'app/**/*.tsx', ...(next ? ['.next/types/**/*.ts', '.next/dev/types/**/*.ts'] : [])], exclude: ['node_modules'] }, null, 2));
  if (next) {
    mkdirSync(join(cwd, 'app'), { recursive: true });
    writeFileSync(join(cwd, 'app/layout.tsx'), 'import React from "react"; import "@conductor-by-89soone/css"; export default function Layout({children}: {children: React.ReactNode}) {return <html lang="ko"><body>{children}</body></html>;}');
    writeFileSync(join(cwd, 'app/page.tsx'), 'import React from "react"; import { AppShell } from "@conductor-by-89soone/react"; import Consumer from "../Consumer"; export default function Page(){ return <AppShell nav={null} skipLinkLabel="Skip"><Consumer /></AppShell>; }');
    writeFileSync(join(cwd, 'next.config.mjs'), 'export default { experimental: { cpus: 1 } };');
  } else {
    writeFileSync(join(cwd, 'index.html'), '<!doctype html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Conductor installed consumer</title></head><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>');
    if (name === 'vite8') writeFileSync(join(cwd, 'vite.config.ts'), readmeFixture('vite8'));
    writeFileSync(join(cwd, 'main.tsx'), 'import React from "react"; import {createRoot} from "react-dom/client"; import "@conductor-by-89soone/css"; import Consumer from "./Consumer"; createRoot(document.getElementById("root")!).render(<Consumer />);');
  }
  run(pnpm, ['install', '--strict-peer-dependencies', '--ignore-scripts'], cwd, join(cwd, 'install.log'));
  run(pnpm, ['exec', 'tsc', '--noEmit'], cwd, join(cwd, 'typecheck.log'));
  run(pnpm, ['run', 'build'], cwd, join(cwd, 'build.log'));
  const browser = await browserCheck(cwd, next, port);
  results.push({ fixture: name, react, next: next ? '16.3.1' : null, vite: next ? null : vite, install: 'passed', typecheck: 'passed', build: 'passed', browser, path: cwd });
  writeFileSync(join(output, 'results.json'), JSON.stringify(results, null, 2));
  console.log(`${name}: tarball installation, typecheck and production build passed`);
}
