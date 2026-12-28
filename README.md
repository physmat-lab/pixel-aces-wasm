<div align="center">

[![Zero-Import WASM](https://img.shields.io/badge/Zero--Import-7.4_KB_WASM32-0E0E0E?style=for-the-badge&logo=webassembly&logoColor=5EEAD4)](https://physmatlab.com/tools.html) [![License: MIT](https://img.shields.io/badge/License-MIT-0E0E0E?style=for-the-badge&logoColor=FAFAFA)](./LICENSE)

</div>

# PixelACES WASM32 — ACES Filmic Tonemap, OKLab, WCAG 3.0 APCA & 0 KB GGX Optics

> Replace 4 bloated color & shader libraries with one 7 KB zero-import WASM32 kernel: Stephen Hill ACES RRT+ODT, Björn Ottosson OKLab, WCAG 3.0 APCA Lc, Dielectric Fresnel & 99.65% white-furnace GGX.

- **Binary Footprint**: `7441 bytes` · **Zero WASM Imports** (`imports === 0`) · **Zero npm Dependencies**
- **SHA-256**: `461770b039f1a95641985b5ecdaa8a145c2b0f79a52ba7de179c75e477575593`
- **Live Zero-Upload Browser Sandbox**: https://physmatlab.com/tools.html
- **Remote MCP & x402 Edge Gateway**: `https://api.physmatlab.com/mcp` (tool: `audit_color_aces_apca`)
- **License**: MIT Open-Core Edition (`RED_OCEAN_CRUSHER`)

## Quick Start (Node.js / Browser / Cloudflare Workers)

```bash
git clone https://github.com/physmat-lab/pixel-aces-wasm.git
cd pixel-aces-wasm
node test.mjs
node cli.mjs
```

## Verified Benchmarks

| Metric | Measured Result |
|---|---|
| WASM Size & Imports | 7.4 KB · 0 Imports |
| GGX White-Furnace Accuracy | 99.65% (0 KB LUT) |
| Native GPU ACES Pro Backend | 0.669 ms @ 1080p (1,495 FPS) |

## Open-Core vs Commercial Pro

| Tier | Scope | Access |
|---|---|---|
| **Free MIT Open-Core** | MIT open-source browser, Node & CLI kernel for single-color/1K ACES tone grading, OKLab transforms & APCA contrast checks. | This Repo & [Browser Sandbox](https://physmatlab.com/tools.html) |
| **Commercial Pro / Enterprise** | Seamless upgrade to True 4K 5-channel PBR+SSS exports ($19 / $49mo) and the 5-Engine 0 KB LUT 4D Analytic SSS Studio Pack ($199 Perpetual, 139 MB instant ZIP). | [PhysMat Lab Pricing](https://physmatlab.com/pricing.html) · [Enterprise](https://physmatlab.com/enterprise.html) |

---

### Part of the PhysMat Lab Open-Core Ecosystem

- **Interactive Web Sandbox**: [Run Live in Zero-Upload WASM32 Browser Lab](https://physmatlab.com/tools.html)
- **Zero-Login 17-Tool MCP**: `https://api.physmatlab.com/mcp` ([Setup Guide](https://physmatlab.com/mcp.html))
- **Engineering Benchmarks & Journal**: [physmatlab.com/blog.html](https://physmatlab.com/blog.html)
- **Support & Commercial Licensing**: `hello@physmatlab.com` · `licensing@physmatlab.com`
