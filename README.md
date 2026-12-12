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

استوديو Live2D يعمل في المتصفح بلا SDK مغلق: شيت شخصية واحدة يُقسَّم إلى **47 طبقة RGBA** بأداة Nano Banana 3، ثم تُحرَّك هذه الطبقات بمحرك **WebGL2** مكتوب كاملًا داخل هذا المستودع (<span dir="ltr">`src/engine/`</span>)، مع فيزياء للشعر والملابس، وتتبّع وجه **محلي بالكامل** عبر MediaPipe Face Landmarker (ARKit 52) لا يرسل صورة واحدة خارج الجهاز.

هذا المستودع **نسخة معدّلة (fork)** من [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)، تُبنى وتُصان داخل **EYB Tech**. الملف الذي تقرأه الآن هو النسخة العربية والأساسية، والنسخة الإنجليزية محفوظة كما هي في [<span dir="ltr">`README.en.md`</span>](./README.en.md).

المشروع الأصلي وكاتبه [**@Misakago**](https://github.com/Misakago) هما صاحب الفضل في المحرك والأصول، وكل ما هنا مبني على شغله. لا شيء في هذه النسخة يُدفع إلى المستودع الأصلي ولا يُفتح عليه طلب دمج.

---

## ما أضفناه فوق المشروع الأصلي

| ما أضفناه | أين في الكود | الكوميت |
| --- | --- | --- |
| العربية كلغة كاملة وواجهة من اليمين إلى اليسار | <span dir="ltr">`src/i18n/`</span>, <span dir="ltr">`src/index.css`</span> | <span dir="ltr">`a51ec19`</span>، <span dir="ltr">`4627588`</span> |
| ميكروفون مباشر وفيزيمات عربية تحرّك الفم من الصوت | <span dir="ltr">`src/engine/micLevel.ts`</span>, <span dir="ltr">`src/engine/arabicViseme.ts`</span> | <span dir="ltr">`07dfc87`</span>، <span dir="ltr">`ef6a689`</span> |
| وضع بث شفاف لـ OBS والتطبيقات التي تقبل كاميرا | <span dir="ltr">`src/stage/streamMode.ts`</span> | <span dir="ltr">`64d06d4`</span>، <span dir="ltr">`9538167`</span> |
| هوية EYB Tech وأيقونات التطبيق | <span dir="ltr">`src/brand.ts`</span>, <span dir="ltr">`public/brand/`</span>, <span dir="ltr">`index.html`</span> | <span dir="ltr">`4d5fee4`</span>، <span dir="ltr">`687d474`</span> |
| حفظ الشخصية المختارة وحالة كل شخصية وصورها المصغّرة | <span dir="ltr">`src/state/scopedStorage.ts`</span> | <span dir="ltr">`d8b684d`</span> |
| سيرفر إنتاج مستقل يشغّل كل الجسور المحلية | <span dir="ltr">`server/productionServer.ts`</span> | <span dir="ltr">`1780e1c`</span>، <span dir="ltr">`371b7f4`</span> |
| أدلة عربية: خطة التطوير، OBS، سيرفر الإنتاج | <span dir="ltr">`docs/`</span> | <span dir="ltr">`ffe325b`</span>، <span dir="ltr">`a63c28a`</span>، <span dir="ltr">`1780e1c`</span> |

### ١. العربية كلغة أولى

- اللغة <span dir="ltr">`ar`</span> دخلت في نظام اللغات نفسه (سجل <span dir="ltr">`Locale`</span> في <span dir="ltr">`src/i18n/translations.tsx`</span>)، فأصبحت اللغات ستًا: 简体中文، 繁體中文، English، 日本語، 한국어، العربية.
- ترجمة عربية كاملة لكل نص يراه المستخدم: الاستوديو ولوحاته، الحزم، المسرح، الإكسسوارات، تصدير Cubism، لوحة الكلام، وضع الرفيق العائم، ومكتبة الورشة.
- الواجهة تنعكس بالكامل: الشريط العلوي، المفتش، لوحة التتبّع، النوافذ، وشريط الجوال، بخصائص الاتجاه المنطقية (<span dir="ltr">`ms/me/ps/pe/start/end`</span>) لا بخصائص يمين/يسار.
- المسرح والمنزلقات والأرقام تبقى LTR، وحقول الكتابة تتبع نص ما تكتبه.
- خط **IBM Plex Sans Arabic** مستضاف داخل المستودع (رخصة OFL) بثلاثة أوزان، مع بديل نظام عربي، فلا طلب لخط من خدمة خارجية.

### ٢. الميكروفون المباشر والفيزيمات العربية

مجموعة الفيزيمات الأصلية في الهيكل يابانية (AIUEO)، وهي لا تصف العربية: الفتحة والكسرة والضمة لها ما يقاربها، لكن الميم والباء (إغلاق الشفتين) والشين واللام والقاف لا يقابلها شيء، فيبدو الفم كأنه يتحرك بلا علاقة بالكلام.

ما أضفناه:

- **ميكروفون مباشر** يفتح الجهاز الذي تختاره بإشارة خام (بلا AGC ولا كتم ضوضاء) ويحلّلها محليًا؛ لا يُرفع صوت إلى أي مكان. اختيار الجهاز يُحفظ ويُستعاد، مع تحديث القائمة وتراجع سليم إذا فُصل الجهاز المحفوظ.
- **مقياس مستوى** يُقرأ من المحلّل مباشرة بلا إعادة رسم لكل إطار، و**كتم** يغلق الفم فورًا مع إبقاء الاتصال مفتوحًا.
- سرعة إغلاق أسرع من الفتح، فلا يبقى الفم مفتوحًا بين الجُمل.
- **طبقة فيزيمات عربية** (<span dir="ltr">`src/engine/arabicViseme.ts`</span>) مبنية على معاملات الفم الخمسة التي يعرضها الهيكل فعلًا: <span dir="ltr">`ParamMouthOpenY`</span> و<span dir="ltr">`Form`</span> و<span dir="ltr">`Funnel`</span> و<span dir="ltr">`Pucker`</span> و<span dir="ltr">`X`</span>. فيها ثمانية فيزيمات (فتحة، كسرة، ضمة، ق/ع/خ/غ، لام، صفيريات، م/ب، سكون)، ومصنّف طيفي يقرأ الفورمانت والصفير ونسبة عبور الصفر، وكشف إغلاق الشفتين من هبوط الغلاف الصوتي بعد صوت مجهور، ومنحنى معايرة لكل متحدث.
- في الوضع العربي **الميكروفون يملك الفم** بالكامل، وتتبّع الكاميرا يبقى على الرأس والحواجب والعينين، والفيزياء تُضيف الحركة الثانوية فوقهما. وإذا أُغلق الميكروفون عاد الفم إلى مسار AIUEO أو إلى الوضع اليدوي.
- إعداد **«لغة الفم»** بثلاث قيم (تلقائي / عربي / AIUEO) يُحفظ لكل مستخدم، و**معايرة صوت** تتكلم فيها ثوانٍ فيضبط النظام عتبة الفتح والتضخيم على صوتك وميكروفونك.

ما لا يستطيعه هذا الهيكل، ونقوله صراحة: **ف** (التقاء الشفة بالأسنان) و**ل** (ارتفاع اللسان) لا تُرسم لهما طبقات في الهيكل، فتُقاربان بفتح صغير وبفتح متوسط مع ابتسامة خفيفة. الحل النهائي طبقات فم إضافية في الهيكل نفسه، وهو عمل رسم لا برمجة.

### ٣. وضع البث (OBS والتطبيقات التي تقبل كاميرا فقط)

رابط واحد يعطي OBS أو أي برنامج يسجّل نافذة متصفح مسرحًا شفافًا بلا أي عنصر تحكم وبمقاس ثابت:

| التخطيط | الرابط | المقاس |
| --- | --- | --- |
| عمودي (TikTok / Reels / Shorts) | <span dir="ltr">`?stream=1&layout=vertical&fps=60`</span> | <span dir="ltr">1080×1920</span> |
| أفقي (Twitch / YouTube) | <span dir="ltr">`?stream=1&layout=horizontal&fps=60`</span> | <span dir="ltr">1920×1080</span> |

- خلفية شفافة حقيقية (alpha) لا كروما خضراء.
- لا شريط أدوات ولا لوحات ولا نوافذ منبثقة ولا سطر حقوق ولا شعار EYB Tech.
- مسرح بمقاس ثابت لا يتغيّر مع حجم النافذة، وحد أعلى للإطارات (<span dir="ltr">`fps=24|30|48|60`</span>، والافتراضي 60) ليبقى المصدر مستقرًا في التسجيل.
- نافذة **«وضع البث»** في الشريط العلوي فيها الرابطان جاهزين للنسخ، ويمكن إضافة <span dir="ltr">`&char=<id>`</span> لاختيار الشخصية و<span dir="ltr">`&mode=demo`</span> أو <span dir="ltr">`cursor`</span> لطريقة الحركة.
- دليل عربي كامل خطوة بخطوة في [<span dir="ltr">`docs/OBS-AR.md`</span>](./docs/OBS-AR.md): مصدر Browser، المقاسات، الشفافية، وطريقة OBS Virtual Camera للتطبيقات التي تقبل كاميرا فقط.

### ٤. الهوية والعلامة

- شعار **EYB Tech** الأفقي في الشريط العلوي بدل رابط النص القديم، ونسخة سوداء على الترويسة الفاتحة وبيضاء على الداكنة، ويشير إلى [eybtech.com](https://eybtech.com).
- سطر حقوق داخل التطبيق (في نافذة «عن» وتذييل المفتش) لا يظهر على المسرح ولا في وضع البث إطلاقًا.
- اسم التطبيق واسم التبويب ونافذة المسرح المصغّر وصورة المشاركة (PiP) تأتي كلها من مكان واحد: <span dir="ltr">`src/brand.ts`</span> (<span dir="ltr">`APP_NAME = 'EYB Live2D Studio'`</span>)، مع تحديث <span dir="ltr">`index.html`</span> و<span dir="ltr">`manifest.webmanifest`</span>.
- أُزيلت فقاعة الدعاية التي كانت تُفتح تلقائيًا تحت الشعار، مع نصوصها في اللغات الست.

### ٥. الشخصيات

- الشخصية المختارة تُحفظ في <span dir="ltr">`localStorage`</span> وتبقى متزامنة مع <span dir="ltr">`?char=`</span> في الرابط (الرابط يفوز عند التحميل، و<span dir="ltr">`history.replaceState`</span> عند التبديل).
- الإكسسوارات الملبوسة ومجموعة المسرح صارت لكل شخصية على حدة (<span dir="ltr">`live2d-studio-worn-accessories:<id>`</span> و<span dir="ltr">`live2d-studio-cast:<id>`</span>)، فلا تتبدّل ملابس شخصية عند تبديل أخرى.
- صورة مصغّرة حقيقية لكل شخصية في قائمة التبديل، مأخوذة من صور الحزمة، وتُخفى بهدوء إذا فشل تحميلها.

### ٦. سيرفر الإنتاج

قبل هذا التغيير كانت الجسور المحلية موجودة داخل سيرفر Vite للتطوير فقط، فلم تكن نسخة مبنية تستطيع تشغيل بث بلا أدوات تطوير.

- <span dir="ltr">`server/productionServer.ts`</span> يخدم <span dir="ltr">`dist/`</span> (مع رجوع SPA وترويسات تخزين وحماية من الخروج عن المجلد) ويشغّل الجسور الأربعة من عملية Node عادية: الرفيق العائم، قائد الوكيل، عدّاد الحضور، وتتبّع الوجه من الآيفون.
- كل جسر محمي برمز جلسة يُولَّد كل تشغيل، يُسلَّم في كوكي <span dir="ltr">`HttpOnly`</span> و<span dir="ltr">`SameSite=Strict`</span>، مع فحص العنوان المحلي وترويسة <span dir="ltr">`Host`</span> والأصل نفسه.
- نبضة كل ٢٥ ثانية، وقطع أي اتصال صامت أكثر من ٧٠ ثانية، وإعادة اتصال تلقائية في الواجهة بتراجع تدريجي.
- السيرفر يحقن <span dir="ltr">`window.__LANG_CORE_BRIDGE__`</span> في الصفحة، فتعرف الواجهة أن عليها الاتصال بقائد الوكيل في الإنتاج أيضًا.
- التفاصيل والمتغيّرات والأخطاء الشائعة في [<span dir="ltr">`docs/PRODUCTION-SERVER-AR.md`</span>](./docs/PRODUCTION-SERVER-AR.md).

### الإصلاحات

| المشكلة | الإصلاح | الكوميت |
| --- | --- | --- |
| مقاسات التخطيط في نافذة وضع البث كانت تنعكس في الواجهة العربية: <span dir="ltr">1080×1920</span> تُعرض <span dir="ltr">1920×1080</span>، لأن خوارزمية الاتجاه تعيد ترتيب الأرقام حول علامة الضرب. | التسمية والمقاس صارا عنصرين منفصلين، والمقاس معزول LTR، والسطران يُبنيان من مصدر واحد <span dir="ltr">`streamLayouts()`</span> مع اختبار يثبّت مقاس كل تخطيط. | <span dir="ltr">`9538167`</span> |
| تبويبات المفتش لا تتسع بالعربية، وصف المفاتيح وسطر AIUEO ينعكسان. | توسيع التبويبات في CSS، وإبقاء المفاتيح وسطر AIUEO في اتجاه LTR. | <span dir="ltr">`4627588`</span> |
| أيقونات التطبيق كانت مبنية من ملفات الموقع المقصوصة: لوحات مربعة قُصّت منها الحافة اليمنى للشعار، و<span dir="ltr">`favicon.ico`</span> بحجم صفر بايت. | أُعيد بناء كل الأيقونات من الشعار الأفقي: قصّ المربع بدقة كاملة ثم توسيطه على لوحة مربعة — favicon 32، PWA 192 و512، وأيقونة Apple على خلفية بيضاء. | <span dir="ltr">`687d474`</span> |
| الجسور المحلية موجودة في سيرفر التطوير فقط. | سيرفر إنتاج مستقل، و12 اختبارًا وحديًا واختبار شامل يشغّل السيرفر الحقيقي على منفذ حر. | <span dir="ltr">`1780e1c`</span>، <span dir="ltr">`371b7f4`</span> |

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

- **Node.js 22** — نفس النسخة التي يستخدمها CI في <span dir="ltr">`.github/workflows/`</span>.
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

الحزمة الناتجة مستقلة تمامًا (<span dir="ltr">`base: './'`</span>) بلا أي اعتماد على CDN خارجي.

### تشغيل نسخة الإنتاج

</div>

```bash
npm run start        # يخدم dist/ على http://127.0.0.1:4173
npm run start:build  # يبني ثم يشغّل في خطوة واحدة
```

<div dir="rtl">

| المتغيّر | الافتراضي | المعنى |
| --- | --- | --- |
| <span dir="ltr">`PORT`</span> | <span dir="ltr">`4173`</span> | منفذ السيرفر |
| <span dir="ltr">`HOST`</span> | <span dir="ltr">`127.0.0.1`</span> | العنوان الذي يستمع عليه؛ لا تغيّره إلى <span dir="ltr">`0.0.0.0`</span> إلا إذا أردت الوصول من جهاز آخر |
| <span dir="ltr">`LANG_CORE_TOKEN`</span> | يُولَّد عشوائيًا كل تشغيل | رمز الجلسة الذي يحمي الجسور؛ ثبّته إذا احتاج سكربت خارجي أن يعرفه مسبقًا |
| <span dir="ltr">`LANG_CORE_ALLOW_LAN`</span> | غير مفعّل | <span dir="ltr">`1`</span> يسمح بالوصول من الشبكة المحلية، مثلًا OBS على جهاز ثانٍ |
| <span dir="ltr">`LANG_CORE_DIST`</span> | <span dir="ltr">`dist/`</span> | مجلد الحزمة المبنية الذي يُخدم |

### النشر على Cloudflare Workers

</div>

```bash
npm run deploy
```

<div dir="rtl">

النشر التلقائي يعمل من GitHub Actions عند إصدار **Release** (<span dir="ltr">`.github/workflows/deploy.yml`</span>). أضف السرّين <span dir="ltr">`CLOUDFLARE_API_TOKEN`</span> و<span dir="ltr">`CLOUDFLARE_ACCOUNT_ID`</span> في إعدادات المستودع، ثم أنشئ إصدارًا. وللنشر اليدوي: **Actions ← Deploy Cloudflare Workers ← Run workflow**.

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

حزم الشخصيات في <span dir="ltr">`src/characters/`</span>: حزمة <span dir="ltr">`langcore`</span> الأصلية وحزمة <span dir="ltr">`dafeiyu`</span>. لإضافة شخصية، أنشئ مجلدًا جديدًا داخل <span dir="ltr">`src/characters/`</span> وسجّله في السجل، مع أصولك أنت — لا تخلط أصولًا جديدة بأصول المستودع الأصلي.

لبناء شخصية من شيت واحد، المستودع يضم مهارة وكيل جاهزة ومجرّبة في [<span dir="ltr">`.agents/skills/nb3-live2d-studio/SKILL.md`</span>](./.agents/skills/nb3-live2d-studio/SKILL.md): انسخ المجلد إلى مساحة عملك، وأعطِ الوكيل شيت الشخصية، واطلب منه اتباع <span dir="ltr">`nb3-live2d-studio`</span>. المهارة تشرح تقسيم الشيت إلى 47 طبقة، ومحرك WebGL2، وفيزياء الهيكل، وواجهة الاستوديو وتتبّع الوجه، ثم التغليف والفحص البصري والنشر.

### ترخيص شخصية سلطان

أصول شخصية **سلطان** — الصور والطبقات والهيكل في <span dir="ltr">`public/characters/soltan/**`</span> — مرخّصة بـ **CC BY-NC-ND 4.0** في ملف [<span dir="ltr">`public/characters/soltan/LICENSE.md`</span>](./public/characters/soltan/LICENSE.md). باختصار: يمكن لأي شخص مشاركتها مع نسبة العمل إلى صاحبه، ولا يجوز استخدامها تجاريًا، ولا يجوز توزيع نسخ معدّلة منها.

وهذا ليس حماية تقنية ولا يمنع النسخ: الأصول ملفات صور مفتوحة يستطيع أي أحد تنزيلها، والترخيص يقول ما يُسمح به فقط، وتطبيقه مسألة قانونية لا مسألة تقنية. وهو لا يمنع أحدًا من رسم شخصية أخرى شبيهة، ولا يغيّر ترخيص الكود (AGPL-3.0) ولا ترخيص أصول شخصية LangCore المدمجة.

## المستندات

| الملف | ما فيه |
| --- | --- |
| [<span dir="ltr">`docs/character-creation-guide-ar.md`</span>](./docs/character-creation-guide-ar.md) | دليل صناعة شخصية من شيت واحد: ورقة المواصفات، معايير التصميم، الطبقات الـ47، ملف الهيكل، معايير القبول، والحقوق |
| [<span dir="ltr">`docs/ROADMAP-AR.md`</span>](./docs/ROADMAP-AR.md) | خطة التطوير بالعربية: ما تم، وما هو قادم، والقواعد التي تحكم كل مرحلة |
| [<span dir="ltr">`docs/OBS-AR.md`</span>](./docs/OBS-AR.md) | وضع البث مع OBS وOBS Virtual Camera، والأداء، والأخطاء الشائعة |
| [<span dir="ltr">`docs/PRODUCTION-SERVER-AR.md`</span>](./docs/PRODUCTION-SERVER-AR.md) | سيرفر الإنتاج: التشغيل، المتغيّرات، حماية الجسور، الاختبار الآلي |
| [<span dir="ltr">`docs/FAQ_REMAKE.md`</span>](./docs/FAQ_REMAKE.md) | أسئلة شائعة عند إعادة بناء شخصية (حصة 503، تفريغ الخلفية، عيوب العين) |
| [<span dir="ltr">`docs/LIVE2D_BEST_PRACTICES.md`</span>](./docs/LIVE2D_BEST_PRACTICES.md) | أفضل ممارسات إنتاج Live2D بمستوى تجاري، وبنية الويب مفتوحة المصدر |
| [<span dir="ltr">`docs/AGENT_DRIVER_GUIDE.md`</span>](./docs/AGENT_DRIVER_GUIDE.md) | جسر قائد الوكيل: تشغيل الشخصية برمجيًا من وكيل ذكاء اصطناعي |
| [<span dir="ltr">`docs/HOLO_CARD_PIPELINE.md`</span>](./docs/HOLO_CARD_PIPELINE.md) | مسار بطاقة الهولو 2.5D والقالب الأكريليكي الشفاف ثلاثي الأبعاد |
| [<span dir="ltr">`docs/ASSETS_LICENSE.md`</span>](./docs/ASSETS_LICENSE.md) | ترخيص الأصول الفنية |

## الفريق

هذه النسخة تُبنى وتُصان داخل **EYB Tech**.

- **أحمد عبدالله** — [@EYB-Tech](https://github.com/EYB-Tech) — المنتج والتشغيل والبث.
- **ليزا** — [@lisa-eyb-work](https://github.com/lisa-eyb-work) — التطوير والترجمة والاختبار.

الموقع: [eybtech.com](https://eybtech.com)

اسم EYB Tech وشعارها علامتان تجاريتان لـ EYB Tech وغير مشمولتين بترخيص AGPL-3.0 (انظر [<span dir="ltr">`public/brand/README.md`</span>](./public/brand/README.md)). إشعارات حقوق المشروع الأصلي والترخيص تبقى كما هي، وهذا السطر إضافة إليها لا بديل عنها.

## المشروع الأصلي

هذا المستودع **نسخة معدّلة (fork)** من مشروع
[**Misakago/langcore-live2d-studio**](https://github.com/Misakago/langcore-live2d-studio)،
من تطوير [**@Misakago**](https://github.com/Misakago)، ويُصان على
[lisa-eyb-work/langcore-live2d-studio](https://github.com/lisa-eyb-work/langcore-live2d-studio).

- المستودع الأصلي يبقى كما هو: لا دفع إليه، ولا طلب دمج عليه.
- ترخيص AGPL-3.0 وكل إشعارات حقوق النشر في <span dir="ltr">`src/`</span> و<span dir="ltr">`scripts/`</span> و<span dir="ltr">`.agents/`</span> والإعدادات باقية كما هي، وأصول الشخصيات تحت CC BY-NC-ND 4.0.
- ما أضفناه فوق المشروع الأصلي مسجّل في تاريخ كوميتات هذه النسخة، ومفصّل في أول هذا الملف.

## الترخيص

ترخيص مزدوج النطاق، كود وأصول:

- **الكود** (<span dir="ltr">`src/`</span>، <span dir="ltr">`scripts/`</span>، <span dir="ltr">`.agents/`</span>، الإعدادات): [GNU AGPL-3.0](./LICENSE). نشر نسخة معدّلة كخدمة مستضافة يستلزم إتاحة تعديلاتك.
- **أصول الشخصيات والوسائط** (<span dir="ltr">`public/model/`</span>، <span dir="ltr">`docs/*.png|jpg|gif`</span>): [CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md) — للاستخدام غير التجاري والعرض فقط، والاستخدام التجاري يحتاج إذنًا كتابيًا.
- **أصول شخصية سلطان** (<span dir="ltr">`public/characters/soltan/**`</span>): [CC BY-NC-ND 4.0](./public/characters/soltan/LICENSE.md).
- **أصول MediaPipe** (<span dir="ltr">`public/mediapipe/`</span>): Apache-2.0.

## المساهمة

المستودع الأصلي يشترط **Issue أولًا ثم PR**، ويرفض CI أي طلب دمج لا يذكر <span dir="ltr">`Fixes #N`</span> أو <span dir="ltr">`Closes`</span> أو <span dir="ltr">`Resolves`</span> لـ Issue في المستودع. انظر [CONTRIBUTING.md](./.github/CONTRIBUTING.md). في هذه النسخة، فريق EYB Tech يعمل مباشرة على <span dir="ltr">`main`</span>.

## روابط المشروع الأصلي

- **الموقع**: [langcore.cn](https://langcore.cn/?s=misaka&utm_source=github&utm_medium=readme) (الصين) · [noumi.ai](https://noumi.ai/?s=misaka&utm_source=github&utm_medium=readme) (العالمي)
- **النسخة التجريبية**: https://langcore-live2d-studio.togetherconsider.workers.dev
- **النقاشات**: https://github.com/Misakago/langcore-live2d-studio/discussions
- **المشاكل**: https://github.com/Misakago/langcore-live2d-studio/issues
- **Bilibili**: https://www.bilibili.com/video/BV1vgCez2Ekv/
- **X**: https://x.com/misakagogogo/status/2130546112713179347
- **Discord**: https://discord.gg/8xuhXXWG8

---

لمحة عن الاستوديو على الحاسب والجوال، ومكتبة شخصيات صنعها المجتمع، موجودة في النسخة الإنجليزية: [<span dir="ltr">`README.en.md`</span>](./README.en.md).

</div>
