<div align="center">

<p>
  <a href="./README.md">العربية</a> ·
  <strong>English</strong> ·
  <a href="./docs/README.zh-CN.md">简体中文</a> ·
  <a href="./docs/README.ja.md">日本語</a> ·
  <a href="./docs/README.ko.md">한국어</a>
</p>

# EYB Live2D Studio

<p>
  <a href="https://deepmind.google/models/nano-banana/nano-banana-3/">
    <img src="./docs/nano-banana.svg" alt="Nano Banana 3" width="64" height="64" />
  </a>
</p>

**1 Character Sheet → 47-Part Live2D Rig with Nano Banana 3 🍌 · Zero-SDK WebGL2 · Local ARKit 52 Face Tracking**

<p>
  <a href="https://langcore-live2d-studio.togetherconsider.workers.dev"><img src="https://img.shields.io/badge/Live%20Demo-Try%20Now-2557D6?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live Demo" /></a>
  <a href="https://github.com/Misakago/langcore-live2d-studio/stargazers"><img src="https://img.shields.io/github/stars/Misakago/langcore-live2d-studio?style=for-the-badge&color=f59e0b" alt="GitHub Stars" /></a>
  <a href="https://github.com/Misakago/langcore-live2d-studio/subscription"><img src="https://img.shields.io/github/watchers/Misakago/langcore-live2d-studio?style=for-the-badge&color=64748b" alt="Watch" /></a>
  <a href="https://github.com/Misakago/langcore-live2d-studio/issues"><img src="https://img.shields.io/github/issues/Misakago/langcore-live2d-studio?style=for-the-badge" alt="Issues" /></a>
  <a href="https://github.com/Misakago/langcore-live2d-studio/discussions/49"><img src="https://img.shields.io/badge/Workshop-Community%20remakes-ea580c?style=for-the-badge" alt="Community Workshop" /></a>
  <a href="https://github.com/Misakago/langcore-live2d-studio/discussions"><img src="https://img.shields.io/badge/Discussions-Join-6366f1?style=for-the-badge&logo=github&logoColor=white" alt="Discussions" /></a>
  <a href="./.github/CONTRIBUTING.md"><img src="https://img.shields.io/badge/Contributing-Issue%20then%20PR-0e8a16?style=for-the-badge" alt="Contributing" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/Code-AGPL--3.0-10b981?style=for-the-badge" alt="AGPL-3.0 License" /></a>
  <a href="./docs/ASSETS_LICENSE.md"><img src="https://img.shields.io/badge/Assets-CC%20BY--NC--ND%204.0-f59e0b?style=for-the-badge" alt="Assets CC BY-NC-ND 4.0" /></a>
  <a href="./.agents/skills/nb3-live2d-studio/SKILL.md"><img src="https://img.shields.io/badge/Agent%20Skill-Included-7c3aed?style=for-the-badge" alt="Agent Skill" /></a>
  <a href="https://www.bilibili.com/video/BV1vgCez2Ekv/"><img src="https://img.shields.io/badge/Bilibili-Demo-00A1D6?style=for-the-badge&logo=bilibili&logoColor=white" alt="Bilibili Demo" /></a>
  <a href="https://x.com/misakagogogo/status/2130546112713179347"><img src="https://img.shields.io/badge/X-Showcase-111827?style=for-the-badge&logo=x&logoColor=white" alt="X Showcase" /></a>
  <a href="https://qm.qq.com/q/y1q9qcWsQa"><img src="https://img.shields.io/badge/QQ%E7%BE%A4-1137322972-12B7F5?style=for-the-badge" alt="QQ group 1137322972" /></a>
  <a href="https://discord.gg/8xuhXXWG8"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord" /></a>
</p>

<p>
  <a href="https://langcore-live2d-studio.togetherconsider.workers.dev">
    <img src="./docs/demo-preview.gif" alt="LangCore Live2D Studio demo — Physics3 and ARKit 52 tracking" width="100%" />
  </a>
</p>

</div>

A zero-SDK, browser-native WebGL2 Live2D Studio featuring **LangCore (语核酱)** — decomposed from a single character sheet into **47 pixel-aligned RGBA layers** with **Nano Banana 3**, driven by custom 4×4 Cubic Bézier FFD, WebGL2 Hardware Stencil masking, Physics3 coupled pendulums, and 100% local MediaPipe ARKit 52 face tracking.

> **This is the English README.** The primary README of this repository is written in Arabic: [README.md](./README.md). Both files carry the same list of what this fork adds.

- **Live Demo (Desktop & Mobile)**: https://langcore-live2d-studio.togetherconsider.workers.dev
- **Demo on Bilibili**: https://www.bilibili.com/video/BV1vgCez2Ekv/
- **Showcase on X (Twitter)**: https://x.com/misakagogogo/status/2130546112713179347
- **QQ group**: Join [langcore-live2d-studio交流群](https://qm.qq.com/q/y1q9qcWsQa) (1137322972).
- **Discord**: https://discord.gg/8xuhXXWG8
- **Official WeChat Feature (语核科技公众号专访)**: [48h 内全网数百万次围观，GitHub拿下 2k+ Stars！做出语核酱的大佬，竟然是我的同事？](https://mp.weixin.qq.com/s/B-A4C9KAOdot0ZRJD1IBAA)
- **Technical walkthrough by zwil Pan**: https://x.com/myzwilpan/status/2130981360412291566
- **About LangCore / Noumi**: Inspired by the mascot of **LangCore Tech (语核科技)** — visit [langcore.cn](https://langcore.cn/?s=misaka&utm_source=github&utm_medium=readme) (China) or [noumi.ai](https://noumi.ai/?s=misaka&utm_source=github&utm_medium=readme) (Global) to explore the AI ecosystem behind her.
- **Remake Quick FAQ**: Stuck on 503 quota, green-outfit matting, or eye artifacts? Read [docs/FAQ_REMAKE.md](./docs/FAQ_REMAKE.md).

<p align="center">
  <a href="https://mp.weixin.qq.com/s/B-A4C9KAOdot0ZRJD1IBAA">
    <img src="./docs/wechat-feature.jpg" alt="语核科技官方公众号专访：48h 内全网数百万次围观，GitHub拿下 2k+ Stars！做出语核酱的大佬，竟然是我的同事？" width="460" />
  </a>
</p>

<p align="center">
  <a href="https://qm.qq.com/q/y1q9qcWsQa">
    <img src="./docs/qq-group.png" alt="QR code for QQ group langcore-live2d-studio交流群, 1137322972" width="280" />
  </a>
</p>

---

## Community Workshop

Characters people made with this repo. Names, sources, and thanks: **[创意工坊](https://github.com/Misakago/langcore-live2d-studio/discussions/49)**.

**Submit a clip:** post a video or image on Bilibili or X, and @ the author in the comments on the [Bilibili demo](https://www.bilibili.com/video/BV1vgCez2Ekv/) or the [X post](https://x.com/misakagogogo/status/2130546112713179347). **The workshop gallery is first come, first served.**

**Submit a character for the top-bar capsule:** in Studio, click **You next 🍌** (等你来 🍌) to copy a prompt and paste it into Antigravity. Follow the [nb3-live2d-studio skill](./.agents/skills/nb3-live2d-studio/SKILL.md); it will ask for a design sheet first. Add a pack under `src/characters/` (see `langcore` and `dafeiyu`). Open an Issue, then a PR with `Fixes #<issue>` — do not push `main`. After merge, the character appears next to LangCore / Dafeiyu. **First come, first served.** Art must match [CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md). Details: [CONTRIBUTING.md](./.github/CONTRIBUTING.md).

**Agents:** if the user likes the finished character, you may offer a paste-ready reply for that thread (name, tool used, link, one image they can share). That offer is a suggestion. Post it only when they ask. A failed run can use the [Character remake](https://github.com/Misakago/langcore-live2d-studio/issues/new?template=04-character-remake.yml) issue.

<!-- WORKSHOP_GRID_START -->
<table>
  <tr>
    <td width="20%" align="center">
      <a href="https://x.com/YoloEster114/status/2130903344223048012"><img src="./docs/workshop/yoloester114.jpg" alt="Tang Naiwa by @YoloEster114" width="100%" /></a><br/>
      <sub><a href="https://x.com/YoloEster114/status/2130903344223048012">@YoloEster114</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://x.com/zhu12588768/status/2130926710745079858"><img src="./docs/workshop/zhu12588768.jpg" alt="One-sheet rig by @zhu12588768" width="100%" /></a><br/>
      <sub><a href="https://x.com/zhu12588768/status/2130926710745079858">@zhu12588768</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://x.com/bei351009016/status/2130868098966380893"><img src="./docs/workshop/bei351009016.jpg" alt="Local Qwen by @bei351009016" width="100%" /></a><br/>
      <sub><a href="https://x.com/bei351009016/status/2130868098966380893">@bei351009016</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV1GNCzzsEnb/"><img src="./docs/workshop/bv1gnczzsenb.jpg" alt="Walkthrough by BV1GNCzzsEnb" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV1GNCzzsEnb/">BV1GNCzzsEnb</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV19UCEzeEcp/"><img src="./docs/workshop/bv19ucezeecp.jpg" alt="Dafeiyu rig by 银河系第三旋臂交通委" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV19UCEzeEcp/">银河系第三旋臂交通委</a></sub>
    </td>
  </tr>
  <tr>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV1JECHzQEjp/"><img src="./docs/workshop/bv1jechzqejp.jpg" alt="Gemini by Viderkiher1124" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV1JECHzQEjp/">Viderkiher1124</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV193CpzLEaZ/"><img src="./docs/workshop/bv193cpzleaz.jpg" alt="Sion (42-part) by 刀鸽" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV193CpzLEaZ/">刀鸽</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV1z7CHzpEe9/"><img src="./docs/workshop/bv1z7chzpee9.jpg" alt="Starlight Witch by 梦凛Estrella" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV1z7CHzpEe9/">梦凛Estrella</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV1HMCJzDEyG/"><img src="./docs/workshop/bv1hmcjzdeyg.jpg" alt="Dafeiyu WebGL2 by 奶茶味的香草" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV1HMCJzDEyG/">奶茶味的香草</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://github.com/Molinzzj/langcore-live2d-studio"><img src="./docs/workshop/molinzzj-sunconure.jpg" alt="Sun Conure 2K by @Molinzzj" width="100%" /></a><br/>
      <sub><a href="https://github.com/Molinzzj/langcore-live2d-studio">@Molinzzj</a></sub>
    </td>
  </tr>
  <tr>
    <td width="20%" align="center">
      <a href="https://x.com/rascal8023/status/2131203467033403740"><img src="./docs/workshop/rascal8023.jpg" alt="Seira 360° Rig by @rascal8023" width="100%" /></a><br/>
      <sub><a href="https://x.com/rascal8023/status/2131203467033403740">@rascal8023</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://x.com/yukidaruma05329/status/2131211812389757137"><img src="./docs/workshop/yukidaruma05329.jpg" alt="Dragon Horn Mobile by @yukidaruma05329" width="100%" /></a><br/>
      <sub><a href="https://x.com/yukidaruma05329/status/2131211812389757137">@yukidaruma05329</a></sub>
    </td>
    <td width="20%" align="center">
      <a href="https://www.bilibili.com/video/BV1JJCWzfEQj/"><img src="./docs/workshop/bv1jjcwzfeqj.jpg" alt="Hand-Retouched OC by 一只星立" width="100%" /></a><br/>
      <sub><a href="https://www.bilibili.com/video/BV1JJCWzfEQj/">一只星立</a></sub>
    </td>
  </tr>
</table>
<!-- WORKSHOP_GRID_END -->

---

## Decentralized GitHub Packages & Plugins (`?pkg=owner/repo`)

Host and share **full Live2D characters**, **custom accessories**, **declarative expression/motion/theme packs**, and **sandboxed iframe widgets** directly from any public GitHub repository — **100% client-side, zero PR or redeploy required**:

- **Official 3-in-1 Template Repository**: **[Misakago/langcore-live2d-package-template](https://github.com/Misakago/langcore-live2d-package-template)** *(click **Use this template** to create your own pack)*
- **Live 1-Click Demo**: https://langcore-live2d-studio.togetherconsider.workers.dev/?pkg=Misakago/langcore-live2d-package-template

What the official template includes out of the box (`langcore.json`, schema v1):
1. **Full Live2D Character (`characters/`)** — 47-layer remote rig loaded via jsDelivr / GitHub Raw, selectable as main character or guest actor on the multi-character stage.
2. **Custom Accessory (`assets/octocat-headband.png`)** — transparent RGBA GitHub Octocat headband anchored to `head` (also supports legacy `?accessories=owner/repo`).
3. **Declarative Plugin (`plugins/cyber-vibes/`)** — zero-code custom expressions, looping `AgentKeyframe` sway motion, and stage gradient themes.
4. **Sandboxed Widget Plugin (`plugins/pomodoro-buddy/`)** — interactive Pomodoro timer running inside `<iframe sandbox="allow-scripts">` with strict CSP (`default-src 'none'`), explicit user permission consent, and a rate-limited `postMessage` RPC bridge.

> **Third-Party Content Notice**: Third-party GitHub repositories are hosted and maintained by their respective authors. EYB Live2D Studio is not responsible for third-party characters, accessories, or plugins. Sandboxed script plugins never auto-run from URLs and require explicit user approval.

---

## Technical walkthrough

Thanks to **[zwil Pan (@myzwilpan)](https://x.com/myzwilpan)** for this walkthrough of the 47-layer rig and the zero-SDK WebGL2 engine. The film and the write-up are theirs. Source: **[我用 Nano Banana 3 拆的 47 层素材和 WebGL2 复刻了 Live2D 流程视频（附实测教程）](https://x.com/myzwilpan/status/2130981360412291566)**.

The 21-second piece (1080×1440, procedural sound, Chinese voice, real lip sync) is built on the open 47-layer parts. Perception maps, semantic colors, the layer explode, draw order, and the hair flick are computed from the real pixels and this engine. No editor.

The post walks through seven steps:

1. How Nano Banana 3 splits one sheet into 47 layers
2. Perception maps recomputed from the local pixels
3. A draw-order graph from real overlap
4. Zero-copy WebGL2 alignment
5. Audio and 30 fps lip sync
6. Capture and visual QA pitfalls
7. How to reproduce it, and the license

https://github.com/user-attachments/assets/b52fdd87-d044-4dc9-a3d8-21dd8c1dcb71

[Source on X](https://x.com/myzwilpan/status/2130981360412291566)

---

## Studio Preview (Desktop & Mobile)

<table>
  <tr>
    <td width="72%" align="center">
      <img src="./docs/studio-desktop.png" alt="Desktop Live2D Studio" width="100%" /><br/>
      <sub><strong>Desktop Studio</strong> — 47-part inspector, zoom lightbox, Physics3 & local ARKit 52</sub>
    </td>
    <td width="28%" align="center">
      <img src="./docs/studio-mobile.png" alt="Mobile Live2D Studio" width="100%" /><br/>
      <sub><strong>Mobile Studio</strong> — Multi-touch gestures & non-blocking sheets</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="./docs/desktop-pet-preview.png" alt="Transparent Desktop Pet Mode" width="100%" /><br/>
      <sub><strong>Desktop Pet Mode</strong> — Frameless transparent overlay with pixel click-through, Ctrl+Click lock, proportional resize & background-safe face tracking</sub>
    </td>
  </tr>
</table>

---

## Highlights

- **47-Part Nano Banana 3 Rig**: 7-layer jelly eyes per eye (stencil-clipped sclera, iris, dual highlights, starry overlay, upper/lower lashes, crease, happy closed lid), 6-layer AIUEO + VBridger mouth, earless face base + negative-parallax ears + high-parallax nose, layered hair, jacket, pleated skirt, straps, ribbons, and glowing cybernetic cat ears.
- **Zero-SDK WebGL2 2.5D Engine** (`src/engine/`): No closed-source Cubism SDK dependency. Features 4×4 Cubic Bézier surface FFD, 1D Bézier path deformation, unified `Body → Neck → Head` forward kinematics (zero head-neck detachment), and authentic anime rendering passes (**translucent brows & lashes over bangs** + dynamic bangs forehead cast shadow).
- **Physics3 Coupled Multi-Pendulums** (`src/engine/physics.ts`): 10 coupled spring-pendulum chains for bangs, 3-step side/back hair, bouncy ahoge, cat ears, 2D eye-jelly highlights, outer eyelash micro-wiggle, pleated skirt, and dangling ribbons.
- **100% Local Privacy Face Tracking** (`src/engine/faceTracker.ts`): Bundled MediaPipe Face Landmarker (ARKit 52) + per-channel One-Euro adaptive filter + microphone lip-sync + **Privacy Mode** (enabled by default; renders dark facial landmarks only, hiding raw webcam video).
- **Interactive Layer Zoom Lightbox**: Click any of the 47 layers to inspect transparent RGBA details at `50%–500%` zoom with light/dark checkerboard toggle and single-layer PNG download.
- **Transparent Desktop Pet Mode** (local dev): Click **Desktop Pet** in the toolbar during `npm run dev` to pop out the active Live2D character (including custom imported characters) into a frameless, always-on-top transparent Windows overlay with pixel-accurate click-through (`Ctrl + Left Click` toggle), 120Hz dragging & proportional wheel/corner resizing, right-click & system tray menu, and background-safe face tracking & lip-sync.
- **Desktop & Mobile Adaptive + 6 Languages**: Material Design 3 + Apple HIG frosted-glass UI with **简体中文 / 繁體中文 / English / 日本語 / 한국어 / العربية** (Arabic with a full right-to-left shell), light/dark themes, multi-touch pinch/pan/follow gestures, and non-blocking mobile bottom sheets.

---

## Reusable Agent Skill (`nb3-live2d-studio`)

This repository ships a complete, production-tested **Agent Skill** at [`.agents/skills/nb3-live2d-studio/SKILL.md`](./.agents/skills/nb3-live2d-studio/SKILL.md) so AI coding agents (Antigravity, Claude Code, Cursor, etc.) can replicate this exact end-to-end Live2D workflow for **any new character**:

- **Entrypoint**: [`.agents/skills/nb3-live2d-studio/SKILL.md`](./.agents/skills/nb3-live2d-studio/SKILL.md) — 6-phase orchestrator. After the user likes the result, you may suggest a reply for [创意工坊](https://github.com/Misakago/langcore-live2d-studio/discussions/49).
- **Reference Guides**:
  - [`nb3-part-decomposition.md`](./.agents/skills/nb3-live2d-studio/references/nb3-part-decomposition.md) — 47-part PSD layering hierarchy, Nano Banana 3 prompt playbook & pixel-aligned `pngjs` extraction.
  - [`webgl2-rig-physics-anime.md`](./.agents/skills/nb3-live2d-studio/references/webgl2-rig-physics-anime.md) — Zero-SDK WebGL2 Bézier FFD, Hardware Stencil masking, `Body → Neck → Head` FK (zero neck detachment), eye anti-shear, and anime translucent brows/lashes.
  - [`studio-ui-tracking-mobile.md`](./.agents/skills/nb3-live2d-studio/references/studio-ui-tracking-mobile.md) — MD3 + Apple HIG desktop & mobile Studio UI, local MediaPipe ARKit 52 + One-Euro filter, Privacy Mode, and multi-touch gestures.
  - [`packaging-qa-cloudflare.md`](./.agents/skills/nb3-live2d-studio/references/packaging-qa-cloudflare.md) — Zero-CDN static bundling, Playwright WebGL visual QA, demo recording, and Cloudflare Workers Static Assets deployment.

**How to use in your own project**: copy `.agents/skills/nb3-live2d-studio/` into your workspace `.agents/skills/` directory (or global `~/.gemini/config/skills/`), give your agent a character reference sheet, and ask it to follow `nb3-live2d-studio`.

---

## Quick Start

Node.js 22 is the version CI uses (`.github/workflows/`), and a browser with WebGL2 is the only other requirement. Camera and microphone access are optional and always asked for.

```bash
npm install
npm run dev        # http://localhost:5173
```

Build a 100% self-contained static bundle (`base: './'`, zero external CDN dependencies):

```bash
npm run build
```

Run the built studio from a plain Node server, with the desktop-pet, agent-driver, presence and iPhone face-tracking bridges all live and no dev tooling in the loop:

```bash
npm run start          # serves dist/ on http://127.0.0.1:4173
npm run start:build    # build first, then serve
```

The server keeps every local bridge behind a per-run session token (`LANG_CORE_TOKEN`), sends WebSocket heartbeats and reaps dead sockets, and the page reconnects on its own if the connection drops. See [`docs/PRODUCTION-SERVER-AR.md`](docs/PRODUCTION-SERVER-AR.md) for ports, LAN access and troubleshooting.

Deploy directly to Cloudflare Workers Static Assets:

```bash
npm run deploy
```

Production deploys also run from GitHub Actions on a published **Release** (workflow: `.github/workflows/deploy.yml`). Set repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts Edit) and `CLOUDFLARE_ACCOUNT_ID`, then `gh release create`. Manual runs: **Actions → Deploy Cloudflare Workers → Run workflow**.

Run the tests (`node --test tests/*.test.mjs`):

```bash
npm test
```

---

## Project Structure

```text
.
├── .agents/skills/nb3-live2d-studio/  # Reusable end-to-end Agent Skill & references
├── config/                            # Vite, Wrangler, env example
├── public/model/                      # 47-part LangCore RGBA textures & rig.json
├── scripts/process_rig.mjs            # Pixel-aligned RGBA extraction
└── src/engine/                        # WebGL2, Bézier FFD, Physics3, face tracker
```

---

## Core Contributors & Ecosystem

Huge thanks to the community contributors shipping features, fixes, and docs to this repo:

- **Desktop Pet & Document PiP Mini Stage**: [@78percent](https://github.com/78percent) (#37, #58)
- **Native RGBA Layer Pipeline & Bust Physics**: [@r-earth-or](https://github.com/r-earth-or) (#57, #65)
- **Gyroscope & Gravity Sensor Tracking**: [@monologue1555](https://github.com/monologue1555) (#67)
- **Region Feedback for AI & Cursor-Anchored Zoom**: [@BEIzzI-awa](https://github.com/BEIzzI-awa) (#74)
- **Independent Pupil Layers**: [@5tarry67](https://github.com/5tarry67) (#75)
- **Dafeiyu 55-Part Pack & License Alignment**: [@2217173240](https://github.com/2217173240) (#28, #29, #30, #52)
- **Windows Pack Check Fix & Sun Conure 2K Showcase**: [@Molinzzj](https://github.com/Molinzzj) (#62)
- **Korean Contributing Guide**: [@HankGrimm](https://github.com/HankGrimm) (#76)

---

## Links & Support

- **LangCore Tech (语核科技官网)**: https://langcore.cn/?s=misaka&utm_source=github&utm_medium=readme
- **Official WeChat Feature (语核科技公众号专访)**: https://mp.weixin.qq.com/s/B-A4C9KAOdot0ZRJD1IBAA
- **Noumi (Global)**: https://noumi.ai/?s=misaka&utm_source=github&utm_medium=readme
- **Live Studio**: https://langcore-live2d-studio.togetherconsider.workers.dev
- **Discussions**: https://github.com/Misakago/langcore-live2d-studio/discussions
- **Issues** (bugs / remakes — required before a PR): https://github.com/Misakago/langcore-live2d-studio/issues
- **Bilibili**: https://www.bilibili.com/video/BV1vgCez2Ekv/
- **X (Twitter)**: https://x.com/misakagogogo/status/2130546112713179347
- **QQ group** [langcore-live2d-studio交流群](https://qm.qq.com/q/y1q9qcWsQa) (1137322972)
- **Discord**: https://discord.gg/8xuhXXWG8

---

## Upstream

This repository is a **modified fork** of
[Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio),
written by [@Misakago](https://github.com/Misakago) and maintained at
[lisa-eyb-work/langcore-live2d-studio](https://github.com/lisa-eyb-work/langcore-live2d-studio).

The original project and its author are credited first and above everything else here.

- Upstream stays upstream: nothing here is pushed back to it, and no pull requests are opened against it.
- The AGPL-3.0 license and every copyright notice in `src/`, `scripts/`, `.agents/` and the configs are kept intact; the character art stays under CC BY-NC-ND 4.0 as described in the License section below.
- Changes on top of upstream are recorded in this fork's commit history and listed below.

---

## Team

This fork is built and maintained at **EYB Tech**.

- **Ahmed Abdullah** — [@EYB-Tech](https://github.com/EYB-Tech) — product, operations and streaming.
- **Lisa** — [@lisa-eyb-work](https://github.com/lisa-eyb-work) — development, translation and testing.

Website: [eybtech.com](https://eybtech.com)

The EYB Tech name and logo are trademarks of EYB Tech and are not covered by this
project's AGPL-3.0 licence (see [`public/brand/README.md`](./public/brand/README.md)).
The upstream attribution and licence notices stay exactly as they are; this credit is
in addition to them, never instead of them.

---

## What this fork adds

Everything below is on top of upstream. Each line names the commit that carries it.

| Added | Where | Commits |
| --- | --- | --- |
| Full Arabic locale with a right-to-left shell | `src/i18n/`, `src/index.css` | `a51ec19`, `4627588` |
| Live microphone lip sync and Arabic visemes | `src/engine/micLevel.ts`, `src/engine/arabicViseme.ts` | `07dfc87`, `ef6a689` |
| Transparent stream mode for OBS and camera-only apps | `src/stage/streamMode.ts` | `64d06d4`, `9538167` |
| EYB Tech identity and app icons | `src/brand.ts`, `public/brand/`, `index.html` | `4d5fee4`, `687d474` |
| Persisted character choice, per-character state, real thumbnails | `src/state/scopedStorage.ts` | `d8b684d` |
| Standalone production server running every local bridge | `server/productionServer.ts` | `1780e1c`, `371b7f4` |
| Arabic docs: roadmap, OBS, production server | `docs/` | `ffe325b`, `a63c28a`, `1780e1c` |

### 1. Arabic as a first-class language

- The `ar` locale is wired into the same `Locale` registry as the other five (`src/i18n/translations.tsx`), so the studio now ships six: 简体中文, 繁體中文, English, 日本語, 한국어, العربية.
- Full Arabic copy for every user-facing string: the studio and its panels, packages, the stage, accessories, Cubism export, the speech panel, pet mode and the workshop shelf.
- The shell mirrors using logical direction properties (`ms/me/ps/pe/start/end`) rather than left/right: top bar, inspector, tracking dock, dialogs and mobile chrome.
- The stage, sliders and numeric readouts stay LTR; text fields follow the script you type.
- **IBM Plex Sans Arabic** is self-hosted (OFL) in three weights with a system Arabic fallback, so no font is requested from an external service.

### 2. Live microphone and Arabic visemes

The rig's own viseme set is Japanese (AIUEO) and does not describe Arabic: fatha, kasra and damma have close approximations, but م, ب (lip closure), ش, ل and ق have nothing on that path, so the mouth moved with no relation to the speech.

- **Live microphone**: opens the input device you choose with a raw signal (no AGC, no noise suppression) and analyses it locally. Nothing is uploaded. The device choice is persisted and restored, with refresh and a graceful fallback when the saved device is unplugged.
- A **level meter** read straight from the analyser without a React re-render per frame, and **mute** that closes the mouth immediately while keeping the stream open.
- Release is faster than attack, so the mouth never sticks open between phrases.
- **Arabic viseme layer** (`src/engine/arabicViseme.ts`) built only from the five mouth parameters the rig actually exposes (`ParamMouthOpenY`, `Form`, `Funnel`, `Pucker`, `X`): eight visemes, a spectral classifier reading formants, sibilance and zero-crossing rate, envelope-based closure detection for م/ب, and a per-speaker calibration curve.
- In Arabic mode the **microphone owns the mouth**; camera tracking keeps head pose, brows and eyes, and physics stays secondary. With the mic closed, the mouth falls back to AIUEO or to manual control.
- A **mouth language** setting (auto / Arabic / AIUEO) is persisted per user, plus **voice calibration**: speak for a few seconds and the gate and gain are fitted to your own voice and microphone.

What this rig cannot draw, said plainly: **ف** (lip against teeth) and **ل** (raised tongue) have no layers, so they are approximated with a small opening and a mid opening with a slight smile. The real fix is extra mouth layers in the rig itself, which is art work rather than code.

### 3. Stream mode (OBS and camera-only apps)

One URL gives OBS, or any app that captures a browser window, a transparent stage at a fixed size with no chrome at all:

| Layout | URL | Size |
| --- | --- | --- |
| Vertical (TikTok / Reels / Shorts) | `?stream=1&layout=vertical&fps=60` | 1080×1920 |
| Horizontal (Twitch / YouTube) | `?stream=1&layout=horizontal&fps=60` | 1920×1080 |

- A real transparent background (alpha), not chroma green.
- No toolbar, no panels, no dialogs, no credit line and no EYB Tech logo.
- A stage that keeps its size regardless of the window, and a frame cap (`fps=24|30|48|60`, default 60) so the capture source stays steady.
- A **Stream mode** dialog in the top bar with both links ready to copy; `&char=<id>` selects the character and `&mode=demo` or `cursor` sets the motion source.
- A full Arabic walkthrough in [`docs/OBS-AR.md`](./docs/OBS-AR.md): browser source, sizes, transparency and OBS Virtual Camera.

### 4. Brand and app icons

- The **EYB Tech** horizontal lockup replaces the text wordmark in the header (black on the light header, white on the dark one) and links to [eybtech.com](https://eybtech.com).
- An in-app credit line in the about popup and the inspector footer; never on the stage and absent from stream mode.
- App name, tab title, Mini Stage window, PiP title and page metadata all come from `src/brand.ts` (`APP_NAME = 'EYB Live2D Studio'`), with `index.html` and `manifest.webmanifest` updated to match.
- The auto-opening promo bubble that used to sit under the wordmark is gone, along with its strings in all six locales.

### 5. Characters

- The selected character is persisted in `localStorage` and kept in sync with `?char=` in the URL (the URL wins on load, `history.replaceState` on switch).
- Worn accessories and the stage cast are namespaced per character (`live2d-studio-worn-accessories:<id>`, `live2d-studio-cast:<id>`), so switching character no longer swaps someone else's outfit.
- A real thumbnail per character in the switcher, taken from the pack's avatar candidates, hidden quietly if it fails to load.

### 6. Production server

Until this change the local bridges existed only inside the Vite dev server, so a production build could not run a stream without dev tooling.

- `server/productionServer.ts` serves `dist/` (SPA fallback, cache headers, traversal guard) and runs all four bridges from a plain Node process: the desktop pet, the agent driver, the presence counter and the iPhone face-tracking bridge.
- Every bridge sits behind a per-run session token delivered as an `HttpOnly`, `SameSite=Strict` cookie, with loopback, `Host` and same-origin checks.
- A heartbeat every 25 seconds, dead sockets reaped past 70 seconds, and automatic reconnection in the UI with a stepped backoff.
- The server injects `window.__LANG_CORE_BRIDGE__` into the page, so the studio connects to the agent driver in production too.
- Details, environment variables and troubleshooting: [`docs/PRODUCTION-SERVER-AR.md`](./docs/PRODUCTION-SERVER-AR.md).

### 7. Soltan character assets licence

The assets of Ahmed's own character, **Soltan**, live under `public/characters/soltan/**` and are licensed separately from the code: **CC BY-NC-ND 4.0**, in [`public/characters/soltan/LICENSE.md`](./public/characters/soltan/LICENSE.md). Anyone may share them with attribution; they may not be used commercially, and modified versions may not be distributed.

That is a licence, not a technical protection: the files are open images anyone can download, and it does not stop someone from drawing a similar character. It changes neither the AGPL-3.0 code licence nor the licence of the built-in LangCore assets.

### Fixes

| Problem | Fix | Commit |
| --- | --- | --- |
| Stream mode labelled each layout with the other one's size in the Arabic UI: 1080×1920 displayed as 1920×1080, because the bidi algorithm reordered the digits around the multiplication sign in an RTL paragraph. | The label and the size are separate elements, the size is isolated LTR, and both rows come from one `streamLayouts()` source with a test pinning each layout to its own size. | `9538167` |
| Arabic inspector tabs did not fit, and keycaps plus the AIUEO row flipped. | Tab sizing fixed in CSS, keycaps and the AIUEO row kept LTR. | `4627588` |
| App icons were built from the site's clipped files: square canvases with the wide tile cropped at the right edge, and a 0-byte `favicon.ico`. | Every icon rebuilt from the horizontal lockup: the tile cropped at full resolution and centred on a square canvas — favicon 32, PWA 192 and 512, apple-touch flattened on white. | `687d474` |
| The local bridges existed only in the dev server. | A standalone production server, with 12 unit tests and an end-to-end smoke test that starts the real server on a free port. | `1780e1c`, `371b7f4` |

### Status

| Stage | State |
| --- | --- |
| Arabic and RTL | ✅ done |
| Microphone and Arabic visemes | ✅ done |
| Stream mode (OBS) | ✅ done |
| Production server | ✅ done |
| Chat brain (Twitch and YouTube chat, returning-viewer memory, subscription and donation replies) | ⏳ not built yet |
| Text-to-speech and speech-to-text | ⛔ out of scope for now: the voice is a real microphone |

The Arabic README ([`README.md`](./README.md)) is the primary one and carries the same list in Arabic.

---

## Contributing

**Issue first, then PR.** CI rejects pull requests that do not say `Fixes #N` (or `Closes` / `Resolves`) pointing at an Issue in this repo. See [CONTRIBUTING.md](./.github/CONTRIBUTING.md).

---

## License

This project uses a **Code + Assets Dual-Scope License**:

- **Source Code (`src/`, `scripts/`, `.agents/`, configs)**: Licensed under **[GNU AGPL-3.0](./LICENSE)**. Deploying a modified version as a hosted SaaS requires open-sourcing your modifications; for closed-source commercial or proprietary SaaS licensing, please contact the maintainers.
- **Character Artwork & Model Assets (`public/model/`, `docs/*.png|jpg|gif`, future `presets/`)**: Licensed separately under **[CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md)** (non-commercial learning & showcase only; commercial use requires written permission).
- **Third-Party MediaPipe Assets (`public/mediapipe/`)**: Apache-2.0.

---

## Studio UI — this is not coincidence

The Studio information architecture, interaction, and copy in this repo are LangCore originals, not a generic Live2D template. Canonical UI: [live demo](https://langcore-live2d-studio.togetherconsider.workers.dev). English source string: `Double-click slider to reset` (`src/i18n/translations.tsx`).

<table>
<tr>
<th>This project</th>
<th><a href="https://github.com/lobehub/lobehub-live2d-studio">LobeHub</a></th>
</tr>
<tr>
<td><img src="./docs/studio-desktop.png" alt="LangCore Live2D Studio original UI" /></td>
<td><img src="./docs/compare-studio-lobehub.jpg" alt="lobehub/lobehub-live2d-studio reproducing the Studio chrome" /></td>
</tr>
<tr>
<th>PixTV (commercial)</th>
<th>Mixel (commercial)</th>
</tr>
<tr>
<td><img src="./docs/compare-studio-pixtv.jpg" alt="PixTV AI Live 2D commercial clone of the Studio chrome" /></td>
<td><img src="./docs/compare-studio-mixel.jpg" alt="Mixel Live2D Studio commercial clone of the Studio chrome" /></td>
</tr>
</table>

[lobehub/lobehub-live2d-studio](https://github.com/lobehub/lobehub-live2d-studio) ([live2d.lobehub.com](https://live2d.lobehub.com/)) is the dark three-pane clone: 表情 / 动作 chips, 参数 / 图层 / 物理, **「双击滑块可重置」**, 60 FPS HUD. Their README / `NOTICE.md` still says this project “has no license file, so **no code or assets were copied**.” That is wrong — code is [AGPL-3.0](./LICENSE), assets are [CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md). Please drop that line ([issue #1](https://github.com/lobehub/lobehub-live2d-studio/issues/1)).

[PixTV — AI Live 2D](https://www.pixtv.ai/ai-live-2d) sells this as a hosted product (**Pricing**). Same three-pane Studio: expression chips, viewport chrome, Parameters / Layers / Physics, Head / Eyes / Brows sliders, and **「Double-click a slider to reset it」**. Defaults copied too: smoothing **0.35**, head gain **1.15**, expression gain **1.15**.

[Mixel Live2D Studio](https://mixel.games/tools/live2d) is also commercial (**Mixel Credits / Sign in for AI Credits**). Same director bar this repo shipped as Follow / Demo / Track / Manual: **Auto Show · Cursor · Face Track · Manual**, plus **60 FPS / layer-count** HUD and expression chips. Stamping **Open Core MIT** on a paywalled Studio does not make it original.

This notice is about **UI / UX / copy**, not a court finding that they pasted `src/`. If they **did** run this codebase as a network service, [AGPL-3.0](./LICENSE) still requires corresponding source. Character art is [CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md) and is **not** licensed for commercial SaaS.

Write your own studio. Do not ship this one with the labels sanded off.

---

## Star History

<a href="https://www.star-history.com/?type=date&amp;repos=Misakago%2Flangcore-live2d-studio">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://langcore-live2d-studio.togetherconsider.workers.dev/api/star-history?theme=dark" />
    <img alt="GitHub Star History for LangCore Live2D Studio" src="https://langcore-live2d-studio.togetherconsider.workers.dev/api/star-history?theme=light" />
  </picture>
</a>
