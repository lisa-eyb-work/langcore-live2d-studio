<div align="center">

<p>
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
<p align="center">
  <a href="https://x.com/YoloEster114/status/2130903344223048012"><img src="./docs/workshop/yoloester114.jpg" alt="唐奶蛙 · @YoloEster114" width="28.50%" /></a>
  <a href="https://x.com/zhu12588768/status/2130926710745079858"><img src="./docs/workshop/zhu12588768.jpg" alt="一张设定图 · @zhu12588768" width="14.29%" /></a>
  <a href="https://x.com/bei351009016/status/2130868098966380893"><img src="./docs/workshop/bei351009016.jpg" alt="本地 Qwen · @bei351009016" width="26.16%" /></a>
  <a href="https://www.bilibili.com/video/BV1GNCzzsEnb/"><img src="./docs/workshop/bv1gnczzsenb.jpg" alt="制作过程 · 叫她小仙女以冬" width="25.05%" /></a>
</p>
<p align="center">
  <a href="https://www.bilibili.com/video/BV19UCEzeEcp/"><img src="./docs/workshop/bv19ucezeecp.jpg" alt="直出大肥鱼 · 银河系第三旋臂交通委" width="15.72%" /></a>
  <a href="https://www.bilibili.com/video/BV1JECHzQEjp/"><img src="./docs/workshop/bv1jechzqejp.jpg" alt="双子座 · Viderkiher1124" width="25.36%" /></a>
  <a href="https://github.com/Molinzzj/langcore-live2d-studio"><img src="./docs/workshop/molinzzj-sunconure.jpg" alt="小太阳 2K · @Molinzzj" width="27.56%" /></a>
  <a href="https://www.bilibili.com/video/BV193CpzLEaZ/"><img src="./docs/workshop/bv193cpzleaz.jpg" alt="诗音 Sion · 刀鸽" width="25.36%" /></a>
</p>
<p align="center">
  <a href="https://www.bilibili.com/video/BV1z7CHzpEe9/"><img src="./docs/workshop/bv1z7chzpee9.jpg" alt="星月魔女 · 梦凛Estrella" width="34.85%" /></a>
  <a href="https://www.bilibili.com/video/BV1HMCJzDEyG/"><img src="./docs/workshop/bv1hmcjzdeyg.jpg" alt="大肥鱼 WebGL2 · 奶茶味的香草" width="34.85%" /></a>
  <a href="https://x.com/rascal8023/status/2131203467033403740"><img src="./docs/workshop/rascal8023.jpg" alt="清原星罗 360° · @rascal8023" width="24.29%" /></a>
</p>
<p align="center">
  <a href="https://x.com/yukidaruma05329/status/2131211812389757137"><img src="./docs/workshop/yukidaruma05329.jpg" alt="龙角修女（移动端） · @yukidaruma05329" width="22.80%" /></a>
  <a href="https://www.bilibili.com/video/BV1JJCWzfEQj/"><img src="./docs/workshop/bv1jjcwzfeqj.jpg" alt="手绘精修 OC · 一只星立" width="25.50%" /></a>
  <a href="https://github.com/cyxc1124/xiaocaomiao-live2d"><img src="./docs/workshop/xiaocaomiao.png" alt="小草喵 · @cyxc1124" width="23.79%" /></a>
  <a href="https://x.com/ChifungHui/status/2131584288466587936"><img src="./docs/workshop/chifunghui.png" alt="Zankou · @ChifungHui" width="21.92%" /></a>
</p>
<p align="center">
  <a href="https://www.bilibili.com/video/BV1FDyczPEhb/"><img src="./docs/workshop/bv1fdyczpehb.jpg" alt="吸血鬼小姐 Seria · 87 层 · YOUTH_TH" width="23.50%" /></a>
  <a href="https://www.bilibili.com/video/BV1ZdyczfET5/"><img src="./docs/workshop/bv1zdyczfet5.jpg" alt="斩魔大圣 · 艾尔・阿吉芙 · Kamishiroアリス" width="23.50%" /></a>
  <a href="https://www.bilibili.com/video/BV1n8ywziEYN/"><img src="./docs/workshop/bv1n8ywzieyn.jpg" alt="艾比希斯 · 三形态切换 · 冥花Lotus" width="23.50%" /></a>
  <a href="https://www.bilibili.com/video/BV1NZCxzrEx7/"><img src="./docs/workshop/bv1nzcxzrex7.jpg" alt="米基哈基米 · Gemini 网页版 · 狸猫戴礼帽" width="23.50%" /></a>
</p>
<p align="center">
  <a href="https://github.com/liuzi226308-ai/langcore-live2d-workshop-pack"><img src="./docs/workshop/liuzi226308-ai.jpg" alt="四角色精选包 · @liuzi226308-ai" width="39.20%" /></a>
  <a href="https://github.com/zhuiyingzi/saki-Live2d"><img src="./docs/workshop/saki-wireframe.jpg" alt="绫濑沙季 · 48 层拆件记录 · @zhuiyingzi" width="24.93%" /></a>
  <a href="https://t.bilibili.com/1280860815074787381"><img src="./docs/workshop/marisa1130-elysia.jpg" alt="爱莉希雅 · 42 层 · marisa1130" width="15.84%" /></a>
  <a href="https://x.com/SUTIESSSS/status/2131750677089300694"><img src="./docs/workshop/sutiessss-whale.jpg" alt="小鲸鱼 · 50 个部件 · @SUTIESSSS" width="14.03%" /></a>
</p>
<p align="center">
  <a href="https://www.bilibili.com/video/BV1RWyAz8ERs/"><img src="./docs/workshop/saki-beach.jpg" alt="绫濑沙季 · 盛夏海滩演示 · 小坠的小龙娘" width="30.10%" /></a>
  <a href="https://github.com/Kana2581/kisaki-uniform-live2d"><img src="./docs/workshop/kana2581-kisaki.jpg" alt="Kisaki · 制服（33 层） · @Kana2581" width="17.31%" /></a>
  <a href="https://github.com/zhangsan-feng/shuangxian-live2d"><img src="./docs/workshop/shuangxian.jpg" alt="霜弦 · 银发女剑士（59 层） · 流年 (@zhangsan-feng)" width="16.49%" /></a>
  <a href="https://www.bilibili.com/video/BV1mPCyz8EZ3/"><img src="./docs/workshop/bv1mpcyz8ez3.jpg" alt="四时小路 Live2D 测试 · Solar1SS" width="30.10%" /></a>
</p>
<p align="center">
  <a href="https://www.bilibili.com/video/BV1eaCyz3ECe/"><img src="./docs/workshop/bv1eacyz3ece.jpg" alt="伊登 · 闪亮登场 · 奶块余途" width="44.54%" /></a>
  <a href="https://x.com/qingshiyan/status/2132141546275561938"><img src="./docs/workshop/qingshiyan-x-embed.jpg" alt="仙知的 Live2D 模型演示 · 仙知 (@qingshiyan)" width="24.48%" /></a>
  <a href="https://x.com/Ruben_Victorey/status/2132115459122319647"><img src="./docs/workshop/ruben-geek-x-embed.jpg" alt="ギーク · 71 部件与手绘修复 · ゆずඊ (@Ruben_Victorey)" width="24.97%" /></a>
</p>
<p align="center">
  <a href="https://x.com/sis_feliscatus/status/2132070920554729762"><img src="./docs/workshop/neneko-studio-x-embed.jpg" alt="家猫ねねこ · 模型更新 · 家猫ねねこ (@sis_feliscatus)" width="31.95%" /></a>
  <a href="https://x.com/parumezan6/status/2131893469820150244"><img src="./docs/workshop/parumezan-iphone-x-embed.jpg" alt="43 部件 · iPhone 面捕 · パルメザン (@parumezan6)" width="27.89%" /></a>
  <a href="https://github.com/chenxiang256/ayanami-live2d-pkg"><img src="./docs/workshop/chenxiang256-ayanami.png" alt="凌波丽 · 粗花呢短外套（39 层） · @chenxiang256" width="22.31%" /></a>
  <a href="https://github.com/vivianhaydon/lily-live2d"><img src="./docs/workshop/vivianhaydon-lily.png" alt="莉莉 · 柯基调酒师（38 层） · @vivianhaydon" width="11.85%" /></a>
</p>
<p align="center">
  <a href="https://github.com/2217173240/nso-duo-live2d"><img src="./docs/workshop/2217173240-nso-duo.jpg" alt="超天酱 &amp; 糖糖 · 双形态（111 / 103 层） · @2217173240" width="22.07%" /></a>
  <a href="https://www.bilibili.com/video/BV1fWUFziEGz/"><img src="./docs/workshop/bv1fwufziegz.jpg" alt="星茶初梦 · 圣园未花 · -聖園ミカOfficial-" width="26.16%" /></a>
  <a href="https://www.bilibili.com/video/BV1VKUKzVE5Y/"><img src="./docs/workshop/bv1vkukzve5y.jpg" alt="相关演示 · Codex Live2D 端到端直出 · 异托思Sensrey" width="19.62%" /></a>
  <a href="https://www.bilibili.com/video/BV12oUPz8Eqv/"><img src="./docs/workshop/bv12oupz8eqv.jpg" alt="鲸鲸 · Q 版鲸鱼女仆（48 层） · Hidcote" width="26.16%" /></a>
</p>

<details>
<summary>作品与创作者 (38)</summary>

<ol>
  <li><a href="https://x.com/YoloEster114/status/2130903344223048012">唐奶蛙</a> · @YoloEster114</li>
  <li><a href="https://x.com/zhu12588768/status/2130926710745079858">一张设定图</a> · @zhu12588768</li>
  <li><a href="https://x.com/bei351009016/status/2130868098966380893">本地 Qwen</a> · @bei351009016</li>
  <li><a href="https://www.bilibili.com/video/BV1GNCzzsEnb/">制作过程</a> · 叫她小仙女以冬</li>
  <li><a href="https://www.bilibili.com/video/BV19UCEzeEcp/">直出大肥鱼</a> · 银河系第三旋臂交通委</li>
  <li><a href="https://www.bilibili.com/video/BV1JECHzQEjp/">双子座</a> · Viderkiher1124</li>
  <li><a href="https://github.com/Molinzzj/langcore-live2d-studio">小太阳 2K</a> · @Molinzzj</li>
  <li><a href="https://www.bilibili.com/video/BV193CpzLEaZ/">诗音 Sion</a> · 刀鸽</li>
  <li><a href="https://www.bilibili.com/video/BV1z7CHzpEe9/">星月魔女</a> · 梦凛Estrella</li>
  <li><a href="https://www.bilibili.com/video/BV1HMCJzDEyG/">大肥鱼 WebGL2</a> · 奶茶味的香草</li>
  <li><a href="https://x.com/rascal8023/status/2131203467033403740">清原星罗 360°</a> · @rascal8023</li>
  <li><a href="https://x.com/yukidaruma05329/status/2131211812389757137">龙角修女（移动端）</a> · @yukidaruma05329</li>
  <li><a href="https://www.bilibili.com/video/BV1JJCWzfEQj/">手绘精修 OC</a> · 一只星立</li>
  <li><a href="https://github.com/cyxc1124/xiaocaomiao-live2d">小草喵</a> · @cyxc1124</li>
  <li><a href="https://x.com/ChifungHui/status/2131584288466587936">Zankou</a> · @ChifungHui</li>
  <li><a href="https://www.bilibili.com/video/BV1FDyczPEhb/">吸血鬼小姐 Seria · 87 层</a> · YOUTH_TH</li>
  <li><a href="https://www.bilibili.com/video/BV1ZdyczfET5/">斩魔大圣 · 艾尔・阿吉芙</a> · Kamishiroアリス</li>
  <li><a href="https://www.bilibili.com/video/BV1n8ywziEYN/">艾比希斯 · 三形态切换</a> · 冥花Lotus</li>
  <li><a href="https://www.bilibili.com/video/BV1NZCxzrEx7/">米基哈基米 · Gemini 网页版</a> · 狸猫戴礼帽</li>
  <li><a href="https://github.com/liuzi226308-ai/langcore-live2d-workshop-pack">四角色精选包</a> · @liuzi226308-ai</li>
  <li><a href="https://github.com/zhuiyingzi/saki-Live2d">绫濑沙季 · 48 层拆件记录</a> · @zhuiyingzi</li>
  <li><a href="https://t.bilibili.com/1280860815074787381">爱莉希雅 · 42 层</a> · marisa1130</li>
  <li><a href="https://x.com/SUTIESSSS/status/2131750677089300694">小鲸鱼 · 50 个部件</a> · @SUTIESSSS</li>
  <li><a href="https://www.bilibili.com/video/BV1RWyAz8ERs/">绫濑沙季 · 盛夏海滩演示</a> · 小坠的小龙娘</li>
  <li><a href="https://github.com/Kana2581/kisaki-uniform-live2d">Kisaki · 制服（33 层）</a> · @Kana2581</li>
  <li><a href="https://github.com/zhangsan-feng/shuangxian-live2d">霜弦 · 银发女剑士（59 层）</a> · 流年 (@zhangsan-feng)</li>
  <li><a href="https://www.bilibili.com/video/BV1mPCyz8EZ3/">四时小路 Live2D 测试</a> · Solar1SS</li>
  <li><a href="https://www.bilibili.com/video/BV1eaCyz3ECe/">伊登 · 闪亮登场</a> · 奶块余途</li>
  <li><a href="https://x.com/qingshiyan/status/2132141546275561938">仙知的 Live2D 模型演示</a> · 仙知 (@qingshiyan)</li>
  <li><a href="https://x.com/Ruben_Victorey/status/2132115459122319647">ギーク · 71 部件与手绘修复</a> · ゆずඊ (@Ruben_Victorey)</li>
  <li><a href="https://x.com/sis_feliscatus/status/2132070920554729762">家猫ねねこ · 模型更新</a> · 家猫ねねこ (@sis_feliscatus)</li>
  <li><a href="https://x.com/parumezan6/status/2131893469820150244">43 部件 · iPhone 面捕</a> · パルメザン (@parumezan6)</li>
  <li><a href="https://github.com/chenxiang256/ayanami-live2d-pkg">凌波丽 · 粗花呢短外套（39 层）</a> · @chenxiang256</li>
  <li><a href="https://github.com/vivianhaydon/lily-live2d">莉莉 · 柯基调酒师（38 层）</a> · @vivianhaydon</li>
  <li><a href="https://github.com/2217173240/nso-duo-live2d">超天酱 &amp; 糖糖 · 双形态（111 / 103 层）</a> · @2217173240</li>
  <li><a href="https://www.bilibili.com/video/BV1fWUFziEGz/">星茶初梦 · 圣园未花</a> · -聖園ミカOfficial-</li>
  <li><a href="https://www.bilibili.com/video/BV1VKUKzVE5Y/">相关演示 · Codex Live2D 端到端直出</a> · 异托思Sensrey</li>
  <li><a href="https://www.bilibili.com/video/BV12oUPz8Eqv/">鲸鲸 · Q 版鲸鱼女仆（48 层）</a> · Hidcote</li>
</ol>
</details>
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
- **Desktop & Mobile Adaptive + 5 Languages**: Material Design 3 + Apple HIG frosted-glass UI with **简体中文 / 繁體中文 / English / 日本語 / 한국어**, light/dark themes, multi-touch pinch/pan/follow gestures, and non-blocking mobile bottom sheets.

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

```bash
npm install
npm run dev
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

## المشروع الأصلي · Upstream

هذا المستودع **نسخة معدّلة (fork)** من مشروع
[**Misakago/langcore-live2d-studio**](https://github.com/Misakago/langcore-live2d-studio)،
من تطوير [**@Misakago**](https://github.com/Misakago). المشروع الأصلي وكاتبه هما صاحب الفضل
في هذا العمل، وكل ما هنا مبني على شغلهم.

This repository is a **modified fork** of
[**Misakago/langcore-live2d-studio**](https://github.com/Misakago/langcore-live2d-studio),
written by [**@Misakago**](https://github.com/Misakago). The original project and its author
are credited first and above everything else here.

---

## الفريق · Team

هذه النسخة تُبنى وتُصان داخل **EYB Tech**.

- **أحمد عبدالله** — [@EYB-Tech](https://github.com/EYB-Tech) — المنتج والتشغيل والبث.
- **ليزا** — [@lisa-eyb-work](https://github.com/lisa-eyb-work) — التطوير والترجمة والاختبار.

الموقع: [eybtech.com](https://eybtech.com)

This fork is built and maintained at **EYB Tech**.

- **Ahmed Abdullah** — [@EYB-Tech](https://github.com/EYB-Tech) — product, operations and streaming.
- **Lisa** — [@lisa-eyb-work](https://github.com/lisa-eyb-work) — development, translation and testing.

Website: [eybtech.com](https://eybtech.com)

The EYB Tech name and logo are trademarks of EYB Tech and are not covered by this
project's AGPL-3.0 licence (see [`public/brand/README.md`](./public/brand/README.md)).
The upstream attribution and licence notices below stay exactly as they are; this
credit is in addition to them, never instead of them.

---

## About this fork

This repository is a **modified fork** of
[Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio),
maintained at [lisa-eyb-work/langcore-live2d-studio](https://github.com/lisa-eyb-work/langcore-live2d-studio).

- Upstream stays upstream: nothing here is pushed back to it, and no pull requests are opened against it.
- The AGPL-3.0 license and every copyright notice in `src/`, `scripts/`, `.agents/` and the configs are kept intact; the character art stays under CC BY-NC-ND 4.0 as described in the License section below.
- Changes on top of upstream are recorded in this fork's commit history. The first change is full Arabic support: an Arabic UI locale, right-to-left layout mirroring, and a self-hosted IBM Plex Sans Arabic font.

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
