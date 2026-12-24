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
  <img src="./docs/demo-preview.gif" alt="EYB Live2D Studio، فيزياء وتتبّع وجه ARKit 52" width="100%" />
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
| أيقونات التطبيق كانت مبنية من ملفات الموقع المقصوصة: لوحات مربعة قُصّت منها الحافة اليمنى للشعار، و<span dir="ltr">`favicon.ico`</span> بحجم صفر بايت. | أُعيد بناء كل الأيقونات من الشعار الأفقي: قصّ المربع بدقة كاملة ثم توسيطه على لوحة مربعة، favicon 32، PWA 192 و512، وأيقونة Apple على خلفية بيضاء. | <span dir="ltr">`687d474`</span> |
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

- **Node.js 22**، نفس النسخة التي يستخدمها CI في <span dir="ltr">`.github/workflows/`</span>.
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

حزم الشخصيات في <span dir="ltr">`src/characters/`</span>: حزمة <span dir="ltr">`langcore`</span> الأصلية وحزمة <span dir="ltr">`dafeiyu`</span>. لإضافة شخصية، أنشئ مجلدًا جديدًا داخل <span dir="ltr">`src/characters/`</span> وسجّله في السجل، مع أصولك أنت، لا تخلط أصولًا جديدة بأصول المستودع الأصلي.

لبناء شخصية من شيت واحد، المستودع يضم مهارة وكيل جاهزة ومجرّبة في [<span dir="ltr">`.agents/skills/nb3-live2d-studio/SKILL.md`</span>](./.agents/skills/nb3-live2d-studio/SKILL.md): انسخ المجلد إلى مساحة عملك، وأعطِ الوكيل شيت الشخصية، واطلب منه اتباع <span dir="ltr">`nb3-live2d-studio`</span>. المهارة تشرح تقسيم الشيت إلى 47 طبقة، ومحرك WebGL2، وفيزياء الهيكل، وواجهة الاستوديو وتتبّع الوجه، ثم التغليف والفحص البصري والنشر.

### ترخيص شخصية سلطان

أصول شخصية **سلطان**، الصور والطبقات والهيكل في <span dir="ltr">`public/characters/soltan/**`</span>، مرخّصة بـ **CC BY-NC-ND 4.0** في ملف [<span dir="ltr">`public/characters/soltan/LICENSE.md`</span>](./public/characters/soltan/LICENSE.md). باختصار: يمكن لأي شخص مشاركتها مع نسبة العمل إلى صاحبه، ولا يجوز استخدامها تجاريًا، ولا يجوز توزيع نسخ معدّلة منها.

وهذا ليس حماية تقنية ولا يمنع النسخ: الأصول ملفات صور مفتوحة يستطيع أي أحد تنزيلها، والترخيص يقول ما يُسمح به فقط، وتطبيقه مسألة قانونية لا مسألة تقنية. وهو لا يمنع أحدًا من رسم شخصية أخرى شبيهة، ولا يغيّر ترخيص الكود (AGPL-3.0) ولا ترخيص أصول شخصية LangCore المدمجة.

## كيف صُنعت شخصية سلطان

شخصية **سلطان** بُنيت من شيت واحد معتمد، لا من رسم جديد لكل طبقة. هذا القسم يوثّق الطريق كما سلكناه، والأرقام المقاسة في كل خطوة، وما فشل ولماذا، حتى يستطيع مطوّر آخر تكراره.

<p align="center">
  <img src="./docs/soltan-app-88.png" alt="سلطان في الاستوديو عند 88%: الجسم كامل داخل التطبيق" width="49%" />
  <img src="./docs/soltan-app-134.png" alt="سلطان عن قرب عند تكبير 134%: طوق الجاكيت والقميص وربطة العنق" width="49%" />
</p>

<p align="center">
  <a href="./docs/soltan-motion.mp4"><img src="./docs/soltan-motion-poster.png" alt="فيديو تجريبي لسلطان داخل التطبيق: تتبّع المؤشر، ورمشة خمول، وسحب المسرح، وتكبير، وإعدادات الفيزيم A/O/E" width="34%" /></a>
</p>

الفيديو [<span dir="ltr">`docs/soltan-motion.mp4`</span>](./docs/soltan-motion.mp4) مسجَّل من التطبيق الحي: 121 إطارًا، 15.2 ثانية، <span dir="ltr">576×720</span>، H.264. والصورتان لقطتان حقيقيتان من التطبيق، لا تركيب خارجي.

### ١. الحزمة النهائية

| البند | القيمة |
| --- | --- |
| الطبقات | 42 طبقة في <span dir="ltr">`rig.json`</span> (schema 2، <span dir="ltr">`1.6.0-soltan-v3-composite`</span>) |
| لوحة الرسم | <span dir="ltr">941×1672</span> |
| الأصول | 42 ملف PNG بدقة 2× في <span dir="ltr">`parts2x/`</span> |
| حجم الحزمة | 3.0 MB |
| الترخيص | [CC BY-NC-ND 4.0](./public/characters/soltan/LICENSE.md) |

الطبقات 42 لا 47: كل خط يرسمه الفنان يجب أن يملكه جزء واحد، وأي حدّ لا يستطيع طرفان امتلاكه بلا تكسّر يُدمج. طوق الجاكيت والكتف مثلًا صارا طبقة واحدة <span dir="ltr">`jacket_onepiece`</span>، لأن الكتف في طبقتين يعطي درجة (step) عند الحركة. وفيه جزء مكرّر اسمه <span dir="ltr">`shirt`</span> كان فاضل من إعادة بناء الجسم، اتشال؛ فالحزمة الآن ٤٢ طبقة مقابل ٤٢ ملف صورة، كل طبقة ليها صورتها.

### ٢. الأداة

- **الصور**: Nano Banana 3 عبر تحرير الصور بالوكيل (<span dir="ltr">`image edit --model-mode smart`</span>)، بنسبة <span dir="ltr">3:4</span> أو <span dir="ltr">9:16</span>، وبطلب 2K/4K.
- **حقيقة عن الدقة**: المولّد لا يعطي 4K مهما طلبت. أعلى ما رجع في هذا البناء <span dir="ltr">1024×1536</span> (2:3) و<span dir="ltr">941×1672</span> (9:16). خطّط على هذا السقف.
- **التقسيم**: سكربتات Python على الشيت نفسه (Pillow + NumPy)، بلا قص يدوي وبلا نموذج في مرحلة القص.

### ٣. لماذا تقسيم الشيت المعتمد ينجح

الشيت المعتمد رسم واحد. كل الطبقات تُقص من بكسلاته، فالإضاءة وسماكة الخط ولون الظل متطابقة بحكم المصدر، والتسجيل بين الأجزاء مجاني: الجزءان اللذان يتجاوران على الورق يشتركان في نفس الرسم، فلا يتحرك أحدهما عن الآخر.

قياسات الشيت المعتمد: <span dir="ltr">864×1152</span>، عرض الرأس 476 px عند مستوى العين، عرض الفم 193 px، أي <span dir="ltr">0.41</span> من عرض الرأس.

### ٤. ما يحدث عندما يرسم النموذج الأجزاء بنفسه

جرّبنا جسمًا كاملًا من المولّد ثلاث مرات، وفي كل مرة انحرف الوجه:

| المحاولة | المقاس | النتيجة |
| --- | --- | --- |
| <span dir="ltr">v1</span> | <span dir="ltr">1024×1536</span> | لحية أقصر، شريط شعر أنحف، وجه أضيق، عيون أصغر |
| <span dir="ltr">v2</span> | خلفية بيضاء | رُفض: الخلفية الخضراء لم تُحترم |
| <span dir="ltr">v3</span> | <span dir="ltr">941×1672</span> | نفس انحراف <span dir="ltr">v1</span> بالحرف |

السبب رقمي لا ذوقي: في الشيت المعتمد الفم <span dir="ltr">0.41</span> من عرض الرأس، وفي الهيكل <span dir="ltr">`face_base`</span> عرضه 202 وفمه 51، أي <span dir="ltr">0.25</span>. الفرق <span dir="ltr">1.64×</span>. وأي جزء يرسمه النموذج في صورة مستقلة يُرسم بنسبة خاصة به، فلا يوجد تسجيل مشترك بينه وبين بقية الأجزاء. والخطأ المقاس من اختيار مرساة واحدة (مركز الأسنان بدل مركز حدّ الشفاه) كان <span dir="ltr">30-35</span> px: كل الأفواه نزلت على الذقن.

القاعدة التي اتبعناها بعد ذلك: النموذج يرسم فقط ما لا يوجد في الشيت (أوضاع الفم)، ومخرجاته تُسجَّل على الشيت وتُقصّ بالمقارنة معه (diff matte)، لا تُلصق كما هي.

### ٥. قواعد القص التي أثبتت نفسها

1. **الماتّ بدقة 4× ثم تصغير إلى 2×**: المفتاح على 1× ثم التكبير يعطي حافة منقّطة.
2. **ملكية الحد**: الخط المرسوم يملكه جزء واحد، ويمتد به 2-3 px داخل لون الجار، والجار يتوقف قبله. لا بكسل مشترك.
3. **التراكب للأعلى**: الجزء الأسفل يمتد تحت الأعلى ببكسلاته هو (حلقة 3 px، و30 px للجاكيت تحت الكم).
4. **إزالة الأخضر**: أي بكسل فيه <span dir="ltr">G > R+6</span> و<span dir="ltr">G > B+6</span> يأخذ أقرب لون غير أخضر. النتيجة: 10 بكسلات خضراء ← 0.
5. **لا تحذف قبل أن تملأ**: إزالة القماش القديم قبل تغطيته تركت ثقوبًا بعرض 1-2 px ظهر منها القميص. الملء أولًا، ثم الإزالة على نفس البكسل فقط.

### ٦. الأرقام المقاسة

| ما قِسناه | القيمة |
| --- | --- |
| بكسلات ملوّنة بالأخضر في المفتاح الأول | 549,000 px (متوسط <span dir="ltr">68,192,65</span>) |
| بعد عتبة <span dir="ltr">>8</span> | 238 جاكيت + 291 <span dir="ltr">`face_base`</span> + 19 <span dir="ltr">`torso`</span> + 1 <span dir="ltr">`smile`</span> |
| خطأ تسجيل الفم بمرساة الأسنان | 30-35 px لأسفل |
| مطابقة الرأس على الجسم | مقياس موحّد <span dir="ltr">0.3947</span>، إزاحة رأسية <span dir="ltr">-6</span> px، ارتباط high-pass <span dir="ltr">0.92</span> |
| نسبة الفم إلى عرض الوجه: الشيت المعتمد مقابل الهيكل | <span dir="ltr">0.41</span> مقابل <span dir="ltr">0.25</span> (<span dir="ltr">1.64×</span>) |
| القماش القديم الملاصق للحد الخارجي، قبل طوق الجاكيت وبعده | <span dir="ltr">1,644</span> ← <span dir="ltr">72</span> px |
| آخر تعرية للطوق القديم فوق حافة الجاكيت (بدقة 2×) | <span dir="ltr">470</span> ← <span dir="ltr">203</span> px، والباقي هو حد الجاكيت نفسه لا قماش قديم |

### ٧. حدود القياس (اقرأها قبل أن تقارن بناءين)

- نفس البناء مرتين قبل تجميد الساعة: مساحة الظل <span dir="ltr">679,785</span> مقابل <span dir="ltr">694,161</span> px، أي فرق <span dir="ltr">2.1%</span> بلا أي تغيير في الفن.
- بعد تجميد الساعة (<span dir="ltr">performance.now</span> افتراضي): الفرق نزل إلى <span dir="ltr">0.3%</span> في المساحة، لكن <span dir="ltr">55,490</span> px (2.94%) ما زالت مختلفة.
- ثلاثة تصييرات لنفس البناء: فرق بينها <span dir="ltr">0.006%-0.69%</span> من نافذة الشكل، وبأقصى فرق قناة 220.
- تحويل PNG ذهابًا وإيابًا بلا تعديل: <span dir="ltr">0</span> من <span dir="ltr">937,440</span> px تغيّر، فالترميز بريء.
- أي تعديل يغيّر حدود جزء يغيّر حدود الهيكل كله، فيعيد التطبيق ملاءمة الكاميرا تلقائيًا. لذلك المقارنة البكسلية بين بناءين تقيس الكاميرا لا الفن.

الخلاصة العملية: البوابات الآلية (عدد الأخضر، بكسلات خلفية الصفحة داخل الشكل، هوية إعادة التركيب) حرّاس خشنون، والحكم النهائي على الفن بالعين عند 400-800%.

## How Soltan was made (English)

Soltan was built from one approved sheet, not from a fresh drawing per layer. This section documents the route we actually took, the numbers we measured at each step, and what failed and why, so another developer can repeat it.

### 1. The shipped pack

| Item | Value |
| --- | --- |
| Parts | 42 in <span dir="ltr">`rig.json`</span> (schema 2, <span dir="ltr">`1.6.0-soltan-v3-composite`</span>) |
| Canvas | <span dir="ltr">941×1672</span> |
| Assets | 42 PNG files at 2× in <span dir="ltr">`parts2x/`</span> |
| Pack size | 3.0 MB |
| Licence | [CC BY-NC-ND 4.0](./public/characters/soltan/LICENSE.md) |

42 parts, not 47: every line the artist drew has to belong to exactly one part, and any boundary two parts cannot own without tearing gets merged. The jacket collar and the shoulder are one part (<span dir="ltr">`jacket_onepiece`</span>) for that reason: a shoulder split across two layers shows a step when it moves. A duplicate `shirt` entry left over from the body rebuild has been removed, so the pack is now 42 parts against 42 image files, one image each.

### 2. Tooling

- **Images**: Nano Banana 3 through the agent's image editing (<span dir="ltr">`image edit --model-mode smart`</span>), at <span dir="ltr">3:4</span> or <span dir="ltr">9:16</span>, requesting 2K/4K.
- **A fact about resolution**: the generator does not deliver 4K, however you ask. The highest we got in this build was <span dir="ltr">1024×1536</span> (2:3) and <span dir="ltr">941×1672</span> (9:16). Plan against that ceiling.
- **Segmentation**: Python scripts over the sheet itself (Pillow + NumPy), no manual cutting and no model in the cutting stage.

### 3. Why segmenting the approved sheet works

The approved sheet is one drawing. Every part is cut from its pixels, so light, line weight and shadow colour match by construction, and registration between parts is free: two parts that sit next to each other on the paper share the same drawing, so neither can drift against the other.

Sheet measurements: <span dir="ltr">864×1152</span>, head width 476 px at eye level, mouth width 193 px, which is <span dir="ltr">0.41</span> of the head width.

### 4. What goes wrong when the model draws the parts itself

We asked the generator for a full body three times, and the face drifted every time:

| Attempt | Size | Result |
| --- | --- | --- |
| <span dir="ltr">v1</span> | <span dir="ltr">1024×1536</span> | shorter beard, thinner hair band, narrower face, smaller eyes |
| <span dir="ltr">v2</span> | white background | rejected: the green screen was not honoured |
| <span dir="ltr">v3</span> | <span dir="ltr">941×1672</span> | the same drift as <span dir="ltr">v1</span>, exactly |

The reason is numeric, not taste. On the approved sheet the mouth is <span dir="ltr">0.41</span> of the head width; in the rig, <span dir="ltr">`face_base`</span> is 202 wide with a 51-wide mouth, which is <span dir="ltr">0.25</span>. That is a <span dir="ltr">1.64×</span> difference. A part the model draws in its own image is drawn to its own proportions, and there is no shared registration with the rest of the rig. The measured error from choosing one anchor badly (the teeth centroid instead of the lip bounding box centre) was <span dir="ltr">30-35</span> px: every mouth landed on the chin.

The rule we settled on: the model draws only what the sheet does not contain (mouth states), and its output is registered back to the sheet and cut by difference against it, never pasted as delivered.

### 5. Cut rules that held

1. **Matte at 4×, then downsample to 2×.** Keying at 1× and upscaling gives a dotted edge.
2. **Boundary ownership.** A drawn line belongs to one part; that part carries the line and 2-3 px past it in the neighbour's colour, and the neighbour stops short. No shared boundary pixels.
3. **Overlap goes upward.** The lower part extends under the upper one with its own pixels (a 3 px ring; 30 px for the jacket under the sleeve).
4. **De-green.** Any pixel with <span dir="ltr">G > R+6</span> and <span dir="ltr">G > B+6</span> takes the nearest non-green colour. Result: 10 greenish pixels became 0.
5. **Never remove before you fill.** Clearing the old suit before covering it left 1-2 px holes with the shirt showing through. Fill first, then remove only pixels the new shape actually covers.

### 6. Measured numbers

| What we measured | Value |
| --- | --- |
| Green-contaminated pixels in the first key | 549,000 px (mean <span dir="ltr">68,192,65</span>) |
| After a <span dir="ltr">>8</span> threshold pass | 238 jacket + 291 <span dir="ltr">`face_base`</span> + 19 <span dir="ltr">`torso`</span> + 1 <span dir="ltr">`smile`</span> |
| Mouth registration error with the teeth anchor | 30-35 px too low |
| Head onto body | uniform scale <span dir="ltr">0.3947</span>, vertical offset <span dir="ltr">-6</span> px, high-pass correlation <span dir="ltr">0.92</span> |
| Mouth-to-face-width ratio: approved sheet vs rig | <span dir="ltr">0.41</span> vs <span dir="ltr">0.25</span> (<span dir="ltr">1.64×</span>) |
| Old suit adjacent to the silhouette, before and after the jacket collar | <span dir="ltr">1,644</span> → <span dir="ltr">72</span> px |
| Last old-collar exposure above the jacket edge (at 2×) | <span dir="ltr">470</span> → <span dir="ltr">203</span> px, and what remains is the jacket's own edge, not old cloth |

### 7. Measurement limits (read before comparing two builds)

- The same build, twice, before freezing the clock: silhouette area <span dir="ltr">679,785</span> vs <span dir="ltr">694,161</span> px, a <span dir="ltr">2.1%</span> difference with no art change at all.
- With a frozen clock (virtual <span dir="ltr">performance.now</span>): the area difference fell to <span dir="ltr">0.3%</span>, but <span dir="ltr">55,490</span> px (2.94%) still differed.
- Three renders of the same build: <span dir="ltr">0.006%-0.69%</span> of the figure window differed between them, max channel difference 220.
- A PNG decode and re-encode with no edits: <span dir="ltr">0</span> of <span dir="ltr">937,440</span> px changed, so the encoder is not the source.
- Any edit that changes one part's bounds changes the rig's overall bounds, and the app re-fits the camera to them. A pixel comparison across two builds therefore measures the camera, not the art.

In practice: the automated gates (green count, page-background pixels inside the figure, reassembly identity) are coarse guards. The final call on the art is by eye at 400-800%.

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
| [<span dir="ltr">`docs/RIG-HEAD-PARALLAX.md`</span>](./docs/RIG-HEAD-PARALLAX.md) | حقل `headParallax` في الهيكل: لماذا يوجد، وقيمه لشخصية سلطان |

## الفريق

هذه النسخة تُبنى وتُصان داخل **EYB Tech**.

- **أحمد عبدالله** ([@EYB-Tech](https://github.com/EYB-Tech))، المنتج والتشغيل والبث.
- **ليزا** ([@lisa-eyb-work](https://github.com/lisa-eyb-work))، التطوير والترجمة والاختبار.

الموقع: [eybtech.com](https://eybtech.com)

اسم EYB Tech وشعارها علامتان تجاريتان لـ EYB Tech وغير مشمولتين بترخيص AGPL-3.0 (انظر [<span dir="ltr">`public/brand/README.md`</span>](./public/brand/README.md)). إشعارات حقوق المشروع الأصلي والترخيص تبقى كما هي، وهذا السطر إضافة إليها لا بديل عنها.

## المشروع الأصلي

هذا المستودع **نسخة معدّلة (fork)** من مشروع
[**Misakago/langcore-live2d-studio**](https://github.com/Misakago/langcore-live2d-studio)،
من تطوير [**@Misakago**](https://github.com/Misakago)، ويُصان على
[lisa-eyb-work/langcore-live2d-studio](https://github.com/lisa-eyb-work/langcore-live2d-studio).

- المستودع الأصلي يبقى كما هو: لا دفع إليه، ولا طلب دمج عليه.
- ترخيص AGPL-3.0 وكل إشعارات حقوق النشر في <span dir="ltr">`src/`</span> و<span dir="ltr">`scripts/`</span> و<span dir="ltr">`.agents/`</span> والإعدادات باقية كما هي، وأصول الشخصيات تحت CC BY-NC-ND 4.0.
- ما أضفناه فوق المشروع الأصلي مسجّل في هذا الملف، ومفصّل في أوله.

## الترخيص

ترخيص مزدوج النطاق، كود وأصول:

- **الكود** (<span dir="ltr">`src/`</span>، <span dir="ltr">`scripts/`</span>، <span dir="ltr">`.agents/`</span>، الإعدادات): [GNU AGPL-3.0](./LICENSE). نشر نسخة معدّلة كخدمة مستضافة يستلزم إتاحة تعديلاتك.
- **أصول الشخصيات والوسائط** (<span dir="ltr">`public/model/`</span>، <span dir="ltr">`docs/*.png|jpg|gif`</span>): [CC BY-NC-ND 4.0](./docs/ASSETS_LICENSE.md)، للاستخدام غير التجاري والعرض فقط، والاستخدام التجاري يحتاج إذنًا كتابيًا.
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
