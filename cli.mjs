#!/usr/bin/env node
import { loadKernel, tonemapACES, auditColorPair } from './index.mjs';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('pixel-aces-wasm (MIT Open-Core WASM32) — https://physmatlab.com/tools.html');
  console.log('Usage: pixel-aces-wasm [--demo | --bench]');
  process.exit(0);
}

const k = await loadKernel();
const ldr = await tonemapACES(2.4, 1.1, 0.35, 1.0);
const pair = await auditColorPair([0.96, 0.96, 0.97], [0.04, 0.05, 0.07]);
const ggx = k.ggx_directional_loss(0.5, 0.45);
console.log(JSON.stringify({ ok: true, aces_ldr: ldr, contrast_audit: pair, ggx_loss: ggx }, null, 2));
