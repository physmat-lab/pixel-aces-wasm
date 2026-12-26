// Zero-Dependency Universal ESM Loader (Node.js · Browser · Cloudflare Workers)
// License: MIT (Open-Core Edition) | Pro Batch MCP & Commercial Packs: https://physmatlab.com/tools.html

let _cached = null;

export async function loadKernel(wasmUrlOrBytes = null) {
  if (_cached && !wasmUrlOrBytes) return _cached;
  let bytes;
  if (wasmUrlOrBytes instanceof Uint8Array || wasmUrlOrBytes instanceof ArrayBuffer) {
    bytes = wasmUrlOrBytes;
  } else if (typeof wasmUrlOrBytes === 'string' && typeof fetch === 'function') {
    const res = await fetch(wasmUrlOrBytes);
    if (!res.ok) throw new Error('WASM fetch failed: ' + res.status);
    bytes = await res.arrayBuffer();
  } else if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    const fs = await import('node:fs');
    const url = new URL('./pixel_aces_wasm.wasm', import.meta.url);
    bytes = fs.readFileSync(url);
  } else {
    const res = await fetch(new URL('./pixel_aces_wasm.wasm', import.meta.url));
    bytes = await res.arrayBuffer();
  }
  const mod = new WebAssembly.Module(bytes);
  const inst = new WebAssembly.Instance(mod, {});
  if (!wasmUrlOrBytes) _cached = inst.exports;
  return inst.exports;
}

export async function tonemapACES(r, g, b, exposure = 1.0) {
  const k = await loadKernel();
  return {
    r: k.aces_fitted_r(r, g, b, exposure),
    g: k.aces_fitted_g(r, g, b, exposure),
    b: k.aces_fitted_b(r, g, b, exposure),
  };
}

export async function auditColorPair(fgSrgb, bgSrgb) {
  const k = await loadKernel();
  const fl = fgSrgb.map((c) => k.srgb_to_linear(c));
  const bl = bgSrgb.map((c) => k.srgb_to_linear(c));
  const lc = k.apca_contrast_lc(fl[0], fl[1], fl[2], bl[0], bl[1], bl[2]);
  return {
    apca_lc: Math.round(lc * 100) / 100,
    abs_lc: Math.round(Math.abs(lc) * 100) / 100,
    wcag3_body_pass: Math.abs(lc) >= 60,
    harmony_score: Math.round(k.aesthetic_harmony_score(fl[0], fl[1], fl[2], bl[0], bl[1], bl[2]) * 10) / 10,
    fg_oklab: { L: k.oklab_l(fl[0], fl[1], fl[2]), a: k.oklab_a(fl[0], fl[1], fl[2]), b: k.oklab_b(fl[0], fl[1], fl[2]) },
    bg_oklab: { L: k.oklab_l(bl[0], bl[1], bl[2]), a: k.oklab_a(bl[0], bl[1], bl[2]), b: k.oklab_b(bl[0], bl[1], bl[2]) },
  };
}
