<div align="center">

<p>
  <strong>العربية</strong> ·
  <a href="./README.en.md">English</a> ·
  <a href="./docs/README.zh-CN.md">简体中文</a> ·
  <a href="./docs/README.ja.md">日本語</a> ·
  <a href="./docs/README.ko.md">한국어</a>
</p>

# EYB Live2D Studio

**شيت شخصية واحد ← هيكل Live2D من 47 طبقة بـ Nano Banana 3 🍌 · WebGL2 بلا SDK · تتبّع وجه ARKit 52 محلي بالكامل**

<p>
  <a href="https://langcore-live2d-studio.togetherconsider.workers.dev"><img src="https://img.shields.io/badge/Live%20Demo-Try%20Now-2557D6?style=for-the-badge&logo=cloudflare&logoColor=white" alt="نسخة تجريبية حيّة" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/Code-AGPL--3.0-10b981?style=for-the-badge" alt="الكود: AGPL-3.0" /></a>
  <a href="./docs/ASSETS_LICENSE.md"><img src="https://img.shields.io/badge/Assets-CC%20BY--NC--ND%204.0-f59e0b?style=for-the-badge" alt="الأصول: CC BY-NC-ND 4.0" /></a>
  <a href="./.agents/skills/nb3-live2d-studio/SKILL.md"><img src="https://img.shields.io/badge/Agent%20Skill-Included-7c3aed?style=for-the-badge" alt="مهارة وكيل جاهزة" /></a>
</p>

<p>
  <img src="./docs/demo-preview.gif" alt="EYB Live2D Studio — فيزياء وتتبّع وجه ARKit 52" width="100%" />
</p>

</div>

<div dir="rtl">

## باختصار

استوديو Live2D يعمل في المتصفح بلا SDK مغلق: شيت شخصية واحدة يُقسَّم إلى **47 طبقة RGBA** بأداة Nano Banana 3، ثم تُحرَّك هذه الطبقات بمحرك **WebGL2** مكتوب كاملًا داخل هذا المستودع (`src/engine/`)، مع فيزياء للشعر والملابس، وتتبّع وجه **محلي بالكامل** عبر MediaPipe Face Landmarker (ARKit 52) لا يرسل صورة واحدة خارج الجهاز.

هذا المستودع **نسخة معدّلة (fork)** من [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)، تُبنى وتُصان داخل **EYB Tech**. الملف الذي تقرأه الآن هو النسخة العربية والأساسية، والنسخة الإنجليزية محفوظة كما هي في [`README.en.md`](./README.en.md).

المشروع الأصلي وكاتبه [**@Misakago**](https://github.com/Misakago) هما صاحب الفضل في المحرك والأصول، وكل ما هنا مبني على شغله. لا شيء في هذه النسخة يُدفع إلى المستودع الأصلي ولا يُفتح عليه طلب دمج.

---

## ما أضفناه فوق المشروع الأصلي

| ما أضفناه | أين في الكود | الكوميت |
| --- | --- | --- |
| العربية كلغة كاملة وواجهة من اليمين إلى اليسار | `src/i18n/`, `src/index.css` | `a51ec19`، `4627588` |
| ميكروفون مباشر وفيزيمات عربية تحرّك الفم من الصوت | `src/engine/micLevel.ts`, `src/engine/arabicViseme.ts` | `07dfc87`، `ef6a689` |
| وضع بث شفاف لـ OBS والتطبيقات التي تقبل كاميرا | `src/stage/streamMode.ts` | `64d06d4`، `9538167` |
| هوية EYB Tech وأيقونات التطبيق | `src/brand.ts`, `public/brand/`, `index.html` | `4d5fee4`، `687d474` |
| حفظ الشخصية المختارة وحالة كل شخصية وصورها المصغّرة | `src/state/scopedStorage.ts` | `d8b684d` |
| سيرفر إنتاج مستقل يشغّل كل الجسور المحلية | `server/productionServer.ts` | `1780e1c`، `371b7f4` |
| أدلة عربية: خطة التطوير، OBS، سيرفر الإنتاج | `docs/` | `ffe325b`، `a63c28a`، `1780e1c` |

### ١. العربية كلغة أولى

- اللغة `ar` دخلت في نظام اللغات نفسه (سجل `Locale` في `src/i18n/translations.tsx`)، فأصبحت اللغات ستًا: 简体中文، 繁體中文، English، 日本語، 한국어، العربية.
- ترجمة عربية كاملة لكل نص يراه المستخدم: الاستوديو ولوحاته، الحزم، المسرح، الإكسسوارات، تصدير Cubism، لوحة الكلام، وضع الرفيق العائم، ومكتبة الورشة.
- الواجهة تنعكس بالكامل: الشريط العلوي، المفتش، لوحة التتبّع، النوافذ، وشريط الجوال، بخصائص الاتجاه المنطقية (`ms/me/ps/pe/start/end`) لا بخصائص يمين/يسار.
- المسرح والمنزلقات والأرقام تبقى LTR، وحقول الكتابة تتبع نص ما تكتبه.
- خط **IBM Plex Sans Arabic** مستضاف داخل المستودع (رخصة OFL) بثلاثة أوزان، مع بديل نظام عربي، فلا طلب لخط من خدمة خارجية.

### ٢. الميكروفون المباشر والفيزيمات العربية

مجموعة الفيزيمات الأصلية في الهيكل يابانية (AIUEO)، وهي لا تصف العربية: الفتحة والكسرة والضمة لها ما يقاربها، لكن الميم والباء (إغلاق الشفتين) والشين واللام والقاف لا يقابلها شيء، فيبدو الفم كأنه يتحرك بلا علاقة بالكلام.

ما أضفناه:

- **ميكروفون مباشر** يفتح الجهاز الذي تختاره بإشارة خام (بلا AGC ولا كتم ضوضاء) ويحلّلها محليًا؛ لا يُرفع صوت إلى أي مكان. اختيار الجهاز يُحفظ ويُستعاد، مع تحديث القائمة وتراجع سليم إذا فُصل الجهاز المحفوظ.
- **مقياس مستوى** يُقرأ من المحلّل مباشرة بلا إعادة رسم لكل إطار، و**كتم** يغلق الفم فورًا مع إبقاء الاتصال مفتوحًا.
- سرعة إغلاق أسرع من الفتح، فلا يبقى الفم مفتوحًا بين الجُمل.
- **طبقة فيزيمات عربية** (`src/engine/arabicViseme.ts`) مبنية على معاملات الفم الخمسة التي يعرضها الهيكل فعلًا: `ParamMouthOpenY` و`Form` و`Funnel` و`Pucker` و`X`. فيها ثمانية فيزيمات (فتحة، كسرة، ضمة، ق/ع/خ/غ، لام، صفيريات، م/ب، سكون)، ومصنّف طيفي يقرأ الفورمانت والصفير ونسبة عبور الصفر، وكشف إغلاق الشفتين من هبوط الغلاف الصوتي بعد صوت مجهور، ومنحنى معايرة لكل متحدث.
- في الوضع العربي **الميكروفون يملك الفم** بالكامل، وتتبّع الكاميرا يبقى على الرأس والحواجب والعينين، والفيزياء تُضيف الحركة الثانوية فوقهما. وإذا أُغلق الميكروفون عاد الفم إلى مسار AIUEO أو إلى الوضع اليدوي.
- إعداد **«لغة الفم»** بثلاث قيم (تلقائي / عربي / AIUEO) يُحفظ لكل مستخدم، و**معايرة صوت** تتكلم فيها ثوانٍ فيضبط النظام عتبة الفتح والتضخيم على صوتك وميكروفونك.

ما لا يستطيعه هذا الهيكل، ونقوله صراحة: **ف** (التقاء الشفة بالأسنان) و**ل** (ارتفاع اللسان) لا تُرسم لهما طبقات في الهيكل، فتُقاربان بفتح صغير وبفتح متوسط مع ابتسامة خفيفة. الحل النهائي طبقات فم إضافية في الهيكل نفسه، وهو عمل رسم لا برمجة.

### ٣. وضع البث (OBS والتطبيقات التي تقبل كاميرا فقط)

رابط واحد يعطي OBS أو أي برنامج يسجّل نافذة متصفح مسرحًا شفافًا بلا أي عنصر تحكم وبمقاس ثابت:

| التخطيط | الرابط | المقاس |
| --- | --- | --- |
| عمودي (TikTok / Reels / Shorts) | `?stream=1&layout=vertical&fps=60` | 1080×1920 |
| أفقي (Twitch / YouTube) | `?stream=1&layout=horizontal&fps=60` | 1920×1080 |

- خلفية شفافة حقيقية (alpha) لا كروما خضراء.
- لا شريط أدوات ولا لوحات ولا نوافذ منبثقة ولا سطر حقوق ولا شعار EYB Tech.
- مسرح بمقاس ثابت لا يتغيّر مع حجم النافذة، وحد أعلى للإطارات (`fps=24|30|48|60`، والافتراضي 60) ليبقى المصدر مستقرًا في التسجيل.
- نافذة **«وضع البث»** في الشريط العلوي فيها الرابطان جاهزين للنسخ، ويمكن إضافة `&char=<id>` لاختيار الشخصية و`&mode=demo` أو `cursor` لطريقة الحركة.
- دليل عربي كامل خطوة بخطوة في [`docs/OBS-AR.md`](./docs/OBS-AR.md): مصدر Browser، المقاسات، الشفافية، وطريقة OBS Virtual Camera للتطبيقات التي تقبل كاميرا فقط.

### ٤. الهوية والعلامة

- شعار **EYB Tech** الأفقي في الشريط العلوي بدل رابط النص القديم، ونسخة سوداء على الترويسة الفاتحة وبيضاء على الداكنة، ويشير إلى [eybtech.com](https://eybtech.com).
- سطر حقوق داخل التطبيق (في نافذة «عن» وتذييل المفتش) لا يظهر على المسرح ولا في وضع البث إطلاقًا.
- اسم التطبيق واسم التبويب ونافذة المسرح المصغّر وصورة المشاركة (PiP) تأتي كلها من مكان واحد: `src/brand.ts` (`APP_NAME = 'EYB Live2D Studio'`)، مع تحديث `index.html` و`manifest.webmanifest`.
- أُزيلت فقاعة الدعاية التي كانت تُفتح تلقائيًا تحت الشعار، مع نصوصها في اللغات الست.

### ٥. الشخصيات

- الشخصية المختارة تُحفظ في `localStorage` وتبقى متزامنة مع `?char=` في الرابط (الرابط يفوز عند التحميل، و`history.replaceState` عند التبديل).
- الإكسسوارات الملبوسة ومجموعة المسرح صارت لكل شخصية على حدة (`live2d-studio-worn-accessories:<id>` و`live2d-studio-cast:<id>`)، فلا تتبدّل ملابس شخصية عند تبديل أخرى.
- صورة مصغّرة حقيقية لكل شخصية في قائمة التبديل، مأخوذة من صور الحزمة، وتُخفى بهدوء إذا فشل تحميلها.

### ٦. سيرفر الإنتاج

قبل هذا التغيير كانت الجسور المحلية موجودة داخل سيرفر Vite للتطوير فقط، فلم تكن نسخة مبنية تستطيع تشغيل بث بلا أدوات تطوير.

- `server/productionServer.ts` يخدم `dist/` (مع رجوع SPA وترويسات تخزين وحماية من الخروج عن المجلد) ويشغّل الجسور الأربعة من عملية Node عادية: الرفيق العائم، قائد الوكيل، عدّاد الحضور، وتتبّع الوجه من الآيفون.
- كل جسر محمي برمز جلسة يُولَّد كل تشغيل، يُسلَّم في كوكي `HttpOnly` و`SameSite=Strict`، مع فحص العنوان المحلي وترويسة `Host` والأصل نفسه.
- نبضة كل ٢٥ ثانية، وقطع أي اتصال صامت أكثر من ٧٠ ثانية، وإعادة اتصال تلقائية في الواجهة بتراجع تدريجي.
- السيرفر يحقن `window.__LANG_CORE_BRIDGE__` في الصفحة، فتعرف الواجهة أن عليها الاتصال بقائد الوكيل في الإنتاج أيضًا.
- التفاصيل والمتغيّرات والأخطاء الشائعة في [`docs/PRODUCTION-SERVER-AR.md`](./docs/PRODUCTION-SERVER-AR.md).

### الإصلاحات

| المشكلة | الإصلاح | الكوميت |
| --- | --- | --- |
| مقاسات التخطيط في نافذة وضع البث كانت تنعكس في الواجهة العربية: 1080×1920 تُعرض 1920×1080، لأن خوارزمية الاتجاه تعيد ترتيب الأرقام حول علامة الضرب. | التسمية والمقاس صارا عنصرين منفصلين، والمقاس معزول LTR، والسطران يُبنيان من مصدر واحد `streamLayouts()` مع اختبار يثبّت مقاس كل تخطيط. | `9538167` |
| تبويبات المفتش لا تتسع بالعربية، وصف المفاتيح وسطر AIUEO ينعكسان. | توسيع التبويبات في CSS، وإبقاء المفاتيح وسطر AIUEO في اتجاه LTR. | `4627588` |
| أيقونات التطبيق كانت مبنية من ملفات الموقع المقصوصة: لوحات مربعة قُصّت منها الحافة اليمنى للشعار، و`favicon.ico` بحجم صفر بايت. | أُعيد بناء كل الأيقونات من الشعار الأفقي: قصّ المربع بدقة كاملة ثم توسيطه على لوحة مربعة — favicon 32، PWA 192 و512، وأيقونة Apple على خلفية بيضاء. | `687d474` |
| الجسور المحلية موجودة في سيرفر التطوير فقط. | سيرفر إنتاج مستقل، و12 اختبارًا وحديًا واختبار شامل يشغّل السيرفر الحقيقي على منفذ حر. | `1780e1c`، `371b7f4` |

### الحالة

| المرحلة | الحالة |
| --- | --- |
| العربية واتجاه RTL | ✅ تم |
| الميكروفون والفيزيمات العربية | ✅ تم |
| وضع البث (OBS) | ✅ تم |
| سيرفر التشغيل للإنتاج | ✅ تم |
| عقل الشات (قراءة شات Twitch وYouTube، ذاكرة المتابعين، ردود على الاشتراكات والتبرعات) | ⏳ لم يُبنَ بعد |
| توليد الكلام (TTS) وتحويل الكلام إلى نص (ASR) | ⛔ خارج النطاق حاليًا: الصوت صوت حقيقي من الميكروفون |

</div>

---

<div dir="rtl">

## طريقة التشغيل

### ما تحتاجه

- **Node.js 22** — نفس النسخة التي يستخدمها CI في `.github/workflows/`.
- npm.
- متصفح حديث يدعم WebGL2. الكاميرا والميكروفون اختياريان، ويُطلبان بإذنك.

### التشغيل للتطوير

</div>

```bash
npm install
npm run dev        # http://localhost:5173
```

<div dir="rtl">

سيرفر التطوير هو المكان الوحيد الذي تعمل فيه الجسور المحلية أثناء التطوير: الرفيق العائم، قائد الوكيل، عدّاد الحضور، وتتبّع الوجه من الآيفون.

### بناء نسخة ثابتة

</div>

```bash
npm run build      # tsc --noEmit ثم vite build إلى dist/
```

<div dir="rtl">

الحزمة الناتجة مستقلة تمامًا (`base: './'`) بلا أي اعتماد على CDN خارجي.

### تشغيل نسخة الإنتاج

</div>

```bash
npm run start        # يخدم dist/ على http://127.0.0.1:4173
npm run start:build  # يبني ثم يشغّل في خطوة واحدة
```

<div dir="rtl">

| المتغيّر | الافتراضي | المعنى |
| --- | --- | --- |
| `PORT` | `4173` | منفذ السيرفر |
| `HOST` | `127.0.0.1` | العنوان الذي يستمع عليه؛ لا تغيّره إلى `0.0.0.0` إلا إذا أردت الوصول من جهاز آخر |
| `LANG_CORE_TOKEN` | يُولَّد عشوائيًا كل تشغيل | رمز الجلسة الذي يحمي الجسور؛ ثبّته إذا احتاج سكربت خارجي أن يعرفه مسبقًا |
| `LANG_CORE_ALLOW_LAN` | غير مفعّل | `1` يسمح بالوصول من الشبكة المحلية، مثلًا OBS على جهاز ثانٍ |
| `LANG_CORE_DIST` | `dist/` | مجلد الحزمة المبنية الذي يُخدم |

### النشر على Cloudflare Workers

</div>

```bash
npm run deploy
```

<div dir="rtl">

النشر التلقائي يعمل من GitHub Actions عند إصدار **Release** (`.github/workflows/deploy.yml`). أضف السرّين `CLOUDFLARE_API_TOKEN` و`CLOUDFLARE_ACCOUNT_ID` في إعدادات المستودع، ثم أنشئ إصدارًا. وللنشر اليدوي: **Actions ← Deploy Cloudflare Workers ← Run workflow**.

### الاختبارات

</div>

```bash
npm test           # node --test tests/*.test.mjs
```

<div dir="rtl">

الاختبارات تغطي المنطق النقي: تصنيف الفيزيمات والمعايرة، مقياس الميكروفون، معاملات وضع البث، التخزين المرتبط بالشخصية، جسور الرفيق، وسيرفر الإنتاج (وحديًا وشاملًا).

</div>

<div dir="ltr">

## How to run (English)

The same steps, in English, for anyone reading this repo in English:

1. **Requirements**: Node.js 22, npm, a browser with WebGL2. Camera and microphone are optional and always asked for.
2. **Development**: `npm install` then `npm run dev` → http://localhost:5173. The Vite dev server is the only place the local bridges (desktop pet, agent driver, presence counter, iPhone face tracking) run during development.
3. **Static build**: `npm run build` (`tsc --noEmit` then `vite build` into `dist/`). The bundle is self-contained, `base: './'`, no external CDN.
4. **Production server**: `npm run start` serves `dist/` on http://127.0.0.1:4173 and runs all four bridges from a plain Node process; `npm run start:build` builds first. Environment: `PORT` (4173), `HOST` (127.0.0.1), `LANG_CORE_TOKEN` (random per run), `LANG_CORE_ALLOW_LAN` (off), `LANG_CORE_DIST` (`dist/`). See [`docs/PRODUCTION-SERVER-AR.md`](./docs/PRODUCTION-SERVER-AR.md) for the security model and troubleshooting.
5. **Deploy**: `npm run deploy` (Cloudflare Workers Static Assets). Production deploys also run from GitHub Actions on a published Release, with the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.
6. **Tests**: `npm test` (`node --test tests/*.test.mjs`).
7. **Stream mode**: open the studio and copy a link from the **Stream mode** dialog, or build one yourself: `?stream=1&layout=vertical&fps=60` (1080×1920) or `?stream=1&layout=horizontal&fps=60` (1920×1080). In OBS add a **Browser** source, paste the link, set Width/Height to the layout size exactly, and turn off "Shutdown source when not visible". Full walkthrough (Arabic): [`docs/OBS-AR.md`](./docs/OBS-AR.md).

</div>

---

<div dir="rtl">

## بنية المشروع

</div>

```text
.
├── .agents/skills/nb3-live2d-studio/  # مهارة وكيل جاهزة لبناء شخصية كاملة من شيت واحد
├── config/                            # إعدادات Vite وWrangler
├── docs/                              # الأدلة: عربية وإنجليزية وترجمات
├── public/model/                      # 47 طبقة RGBA للشخصية وملف الهيكل rig.json
├── scripts/                           # استخراج الطبقات، فحص الحزم، مزامنة الورشة
├── server/                            # سيرفر الإنتاج والجسور المحلية
├── src/brand.ts                       # اسم التطبيق وعنوان الموقع في مكان واحد
├── src/characters/                    # حزم الشخصيات (langcore، dafeiyu)
├── src/engine/                        # WebGL2 والفيزياء وتتبّع الوجه والميكروفون والفيزيمات
├── src/i18n/                          # ست لغات، ومنها العربية
├── src/stage/                         # المسرح ووضع البث
└── tests/                             # اختبارات node:test
```

<div dir="rtl">

## الشخصيات وإضافة شخصية جديدة

حزم الشخصيات في `src/characters/`: حزمة `langcore` الأصلية وحزمة `dafeiyu`. لإضافة شخصية، أنشئ مجلدًا جديدًا داخل `src/characters/` وسجّله في السجل، مع أصولك أنت — لا تخلط أصولًا جديدة بأصول المستودع الأصلي.

لبناء شخصية من شيت واحد، المستودع يضم مهارة وكيل جاهزة ومجرّبة في [`.agents/skills/nb3-live2d-studio/SKILL.md`](./.agents/skills/nb3-live2d-studio/SKILL.md): انسخ المجلد إلى مساحة عملك، وأعطِ الوكيل شيت الشخصية، واطلب منه اتباع `nb3-live2d-studio`. المهارة تشرح تقسيم الشيت إلى 47 طبقة، ومحرك WebGL2، وفيزياء الهيكل، وواجهة الاستوديو وتتبّع الوجه، ثم التغليف والفحص البصري والنشر.

### ترخيص شخصية سلطان

أصول شخصية **سلطان** — الصور والطبقات والهيكل في `public/characters/soltan/**` — مرخّصة بـ **CC BY-NC-ND 4.0** في ملف [`public/characters/soltan/LICENSE.md`](./public/characters/soltan/LICENSE.md). باختصار: يمكن لأي شخص مشاركتها مع نسبة العمل إلى صاحبه، ولا يجوز استخدامها تجاريًا، ولا يجوز توزيع نسخ معدّلة منها.

وهذا ليس حماية تقنية ولا يمنع النسخ: الأصول ملفات صور مفتوحة يستطيع أي أحد تنزيلها، والترخيص يقول ما يُسمح به فقط، وتطبيقه مسألة قانونية لا مسألة تقنية. وهو لا يمنع أحدًا من رسم شخصية أخرى شبيهة، ولا يغيّر ترخيص الكود (AGPL-3.0) ولا ترخيص أصول شخصية LangCore المدمجة.

## المستندات

| الملف | ما فيه |
| --- | --- |
| [`docs/character-creation-guide-ar.md`](./docs/character-creation-guide-ar.md) | دليل صناعة شخصية من شيت واحد: ورقة المواصفات، معايير التصميم، الطبقات الـ47، ملف الهيكل، معايير القبول، والحقوق |
| [`docs/ROADMAP-AR.md`](./docs/ROADMAP-AR.md) | خطة التطوير بالعربية: ما تم، وما هو قادم، والقواعد التي تحكم كل مرحلة |
| [`docs/OBS-AR.md`](./docs/OBS-AR.md) | وضع البث مع OBS وOBS Virtual Camera، والأداء، والأخطاء الشائعة |
| [`docs/PRODUCTION-SERVER-AR.md`](./docs/PRODUCTION-SERVER-AR.md) | سيرفر الإنتاج: التشغيل، المتغيّرات، حماية الجسور، الاختبار الآلي |
| [`docs/FAQ_REMAKE.md`](./docs/FAQ_REMAKE.md) | أسئلة شائعة عند إعادة بناء شخصية (حصة 503، تفريغ الخلفية، عيوب العين) |
| [`docs/LIVE2D_BEST_PRACTICES.md`](./docs/LIVE2D_BEST_PRACTICES.md) | أفضل ممارسات إنتاج Live2D بمستوى تجاري، وبنية الويب مفتوحة المصدر |
| [`docs/AGENT_DRIVER_GUIDE.md`](./docs/AGENT_DRIVER_GUIDE.md) | جسر قائد الوكيل: تشغيل الشخصية برمجيًا من وكيل ذكاء اصطناعي |
| [`docs/HOLO_CARD_PIPELINE.md`](./docs/HOLO_CARD_PIPELINE.md) | مسار بطاقة الهولو 2.5D والقالب الأكريليكي الشفاف ثلاثي الأبعاد |
| [`docs/ASSETS_LICENSE.md`](./docs/ASSETS_LICENSE.md) | ترخيص الأصول الفنية |

## الفريق

هذه النسخة تُبنى وتُصان داخل **EYB Tech**.

- **أحمد عبدالله** — [@EYB-Tech](https://github.com/EYB-Tech) — المنتج والتشغيل والبث.
- **ليزا** — [@lisa-eyb-work](https://github.com/lisa-eyb-work) — التطوير والترجمة والاختبار.

الموقع: [eybtech.com](https://eybtech.com)

اسم EYB Tech وشعارها علامتان تجاريتان لـ EYB Tech وغير مشمولتين بترخيص AGPL-3.0 (انظر [`public/brand/README.md`](./public/brand/README.md)). إشعارات حقوق المشروع الأصلي والترخيص تبقى كما هي، وهذا السطر إضافة إليها لا بديل عنها.

## المشروع الأصلي

هذا المستودع **نسخة معدّلة (fork)** من مشروع
[**Misakago/langcore-live2d-studio**](https://github.com/Misakago/langcore-live2d-studio)،
من تطوير [**@Misakago**](https://github.com/Misakago)، ويُصان على
[lisa-eyb-work/langcore-live2d-studio](https://github.com/lisa-eyb-work/langcore-live2d-studio).

- المستودع الأصلي يبقى كما هو: لا دفع إليه، ولا طلب دمج عليه.
- ترخيص AGPL-3.0 وكل إشعارات حقوق النشر في `src/` و`scripts/` و`.agents/` والإعدادات باقية كما هي، وأصول الشخصيات تحت CC BY-NC-ND 4.0.
- ما أضفناه فوق المشروع الأصلي مسجّل في تاريخ كوميتات هذه النسخة، ومفصّل في أول هذا الملف.

## الترخيص

ترخيص مزدوج النطاق، كود وأصول:

- **الكود** (`src/`، `scripts/`، `.agents/`، الإعدادات): [GNU AGPL-3.0](./LICENSE). نشر نسخة معدّلة كخدمة مستضافة يستلزم إتاحة تعديلاتك.
- **أصول الشخصيات والوسائط** (`public/model/`، `docs/*.png|jpg|gif`): [CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md) — للاستخدام غير التجاري والعرض فقط، والاستخدام التجاري يحتاج إذنًا كتابيًا.
- **أصول شخصية سلطان** (`public/characters/soltan/**`): [CC BY-NC-ND 4.0](./public/characters/soltan/LICENSE.md).
- **أصول MediaPipe** (`public/mediapipe/`): Apache-2.0.

## المساهمة

المستودع الأصلي يشترط **Issue أولًا ثم PR**، ويرفض CI أي طلب دمج لا يذكر `Fixes #N` أو `Closes` أو `Resolves` لـ Issue في المستودع. انظر [CONTRIBUTING.md](./.github/CONTRIBUTING.md). في هذه النسخة، فريق EYB Tech يعمل مباشرة على `main`.

## روابط المشروع الأصلي

- **الموقع**: [langcore.cn](https://langcore.cn/?s=misaka&utm_source=github&utm_medium=readme) (الصين) · [noumi.ai](https://noumi.ai/?s=misaka&utm_source=github&utm_medium=readme) (العالمي)
- **النسخة التجريبية**: https://langcore-live2d-studio.togetherconsider.workers.dev
- **النقاشات**: https://github.com/Misakago/langcore-live2d-studio/discussions
- **المشاكل**: https://github.com/Misakago/langcore-live2d-studio/issues
- **Bilibili**: https://www.bilibili.com/video/BV1vgCez2Ekv/
- **X**: https://x.com/misakagogogo/status/2130546112713179347
- **Discord**: https://discord.gg/8xuhXXWG8

---

لمحة عن الاستوديو على الحاسب والجوال، ومكتبة شخصيات صنعها المجتمع، موجودة في النسخة الإنجليزية: [`README.en.md`](./README.en.md).

</div>
