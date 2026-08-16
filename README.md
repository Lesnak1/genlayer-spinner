# ✨ GenLayer Portal Loading Spinner — Neural Prism & Consensus Orbit

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![GenLayer Community](https://img.shields.io/badge/GenLayer-Mission%20Submission-00f2fe.svg)](https://portal.genlayer.foundation)

An original, 60fps web-ready animated spinner suite engineered for the **GenLayer Portal**, combining the authentic **Neural Prism** geometry with the **Consensus Orbit** motion.

---

## 🎨 Design Philosophy & Brand Identity

The loading state on GenLayer represents more than waiting—it symbolizes the live heartbeat of decentralized AI consensus, neural validation, and trustless adjudication.

<div align="center">
  <img src="./genlayer_neural_prism_spinner.svg" width="160" height="160" alt="GenLayer Neural Prism Spinner" />
</div>

### Key Visual Elements:
1. **The Neural Prism Shards (Left & Right)**: Directly derived from official GenLayer brand geometry. The shards exhibit a subtle, fluid breathing motion with cyan-to-violet gradients, signifying non-deterministic AI computation.
2. **The Adjudication Core (Emerald Jewel)**: The center shard pulses with a bright emerald glow (`#00F5A0`), symbolizing verified consensus and finality.
3. **The Consensus Orbit Ring**: A smooth rotating orbital stroke encompassing the prism, mirroring validators reaching agreement under the Equivalence Principle.

---

## ⚡ Technical Features

- 🚀 **Zero Dependencies**: 100% pure vector SVG + CSS keyframes. Zero external JS libraries.
- 🌙 **Dark & Light Mode Ready**: High-contrast gradient stops tailored for `#0b0f17` dark themes and `#f1f5f9` light themes.
- 📐 **Pixel-Perfect Scaling**: Crisp rendering from micro-sizes (**16px buttons / inline status**) to hero sizes (**128px–256px page transitions**).
- 🏎️ **60fps GPU Accelerated**: Powered strictly by CSS `transform`, `opacity`, and `stroke-dashoffset`.

---

## 📦 Package Contents

| File | Description |
|---|---|
| [`genlayer_neural_prism_spinner.svg`](./genlayer_neural_prism_spinner.svg) | Standalone animated SVG file (drag-and-drop into any HTML / `<img>` tag) |
| [`GenLayerSpinner.tsx`](./GenLayerSpinner.tsx) | Production-ready React / Next.js / TypeScript component |
| [`index.html`](./index.html) | Interactive web showcase with theme toggles, speed sliders & size audits |

---

## 💻 Quick Integration

### 1. Standalone SVG (HTML / Markdown / Static Web)
```html
<img src="genlayer_neural_prism_spinner.svg" width="64" height="64" alt="Loading..." />
```

### 2. React / Next.js Component
```tsx
import { GenLayerSpinner } from './GenLayerSpinner';

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4">
      <GenLayerSpinner size={64} speed={1} />
      <p className="text-sm text-slate-400 font-medium">Reaching Neural Consensus...</p>
    </div>
  );
}
```

---

## 📄 License

MIT © [Lesnak1](https://github.com/Lesnak1) & GenLayer Community
