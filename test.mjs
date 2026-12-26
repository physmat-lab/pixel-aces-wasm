import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel, tonemapACES, auditColorPair } from './index.mjs';

const raw = fs.readFileSync(new URL('./pixel_aces_wasm.wasm', import.meta.url));
const mod = new WebAssembly.Module(raw);
assert.equal(WebAssembly.Module.imports(mod).length, 0, 'WASM must have zero imports');
const k = await loadKernel();
const t = await tonemapACES(1.0, 0.5, 0.2, 1.0);
assert.ok(t.r > 0.5 && t.r <= 1.0 && t.g > 0 && t.b >= 0);
const a = await auditColorPair([1, 1, 1], [0, 0, 0]);
assert.ok(a.abs_lc > 100 && a.wcag3_body_pass);
assert.ok(k.ggx_directional_loss(0.5, 0.5) > 0.2 && k.ggx_directional_loss(0.5, 0.5) < 0.4);
console.log('PASS: pixel_aces_wasm zero-import WASM32 tests verified');
