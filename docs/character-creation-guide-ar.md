# دليل صناعة شخصية لـ LangCore Live2D Studio

إعداد Claude لـ Soltan · 12 ديسمبر 2026 · يُسلَّم لأي AI agent مع ورقة مواصفات الشخصية

## 0. تعليمات للـ Agent (اقرأها أولاً)

مهمتك: بناء شخصية Live2D أصلية وإضافتها إلى مشروع [langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) وفق المواصفات في القسم 2.

1. اعمل fork أو clone، ثم شغّل `npm install` و `npm run dev` وتأكد أن المشروع يعمل قبل أي تعديل.
2. اقرأ `.agents/skills/nb3-live2d-studio/SKILL.md` وكل ملفات `references/`.
3. اقرأ `src/characters/registry.ts` و `src/characters/parseRig.ts` و `src/types/live2d.ts`، وافتح حزمة موجودة مثل `src/characters/dafeiyu` كنموذج.
4. **الكود الحالي هو المرجع.** المشروع يتغير بسرعة؛ لو خالف هذا الدليل، اتبع الكود وأبلغني.
5. لا تعدّل المحرك `src/engine/` ولا تكتب ID الشخصية hardcoded داخل `src/`.
6. اعرض عليّ الصورة المرجعية وانتظر موافقتي قبل التقطيع، ثم اعرض صورة التجميع قبل الربط.
7. لا تحفظ أي API key داخل المشروع.
8. لا تنشر ولا تفتح PR بدون طلب صريح مني.

## 1. طريقتان لإدخال الشخصية

| الطريقة | متى تختارها | ما المطلوب |
| --- | --- | --- |
| **A. حزمة خارجية** | للتجربة السريعة دون تعديل الأداة | repo من القالب `Misakago/langcore-live2d-package-template` فيه `langcore.json` ومجلد `characters/`، ثم فتح الأداة بـ `?pkg=owner/repo` |
| **B. حزمة داخل المشروع** | لتكون الشخصية جزءاً من نسختك | `src/characters/<id>/pack.json` + `public/characters/<id>/` |

ملفات الطريقة B:

```text
src/characters/<id>/pack.json      # schema 1
public/characters/<id>/rig.json    # schema 2
public/characters/<id>/avatar.png  # 256×256
public/characters/<id>/parts/*.png # RGBA شفافة
public/characters/<id>/LICENSE.md
scripts/recipes/<id>.recipe.mjs    # سكربت الاستخراج
```

`pack.json` يحتوي الاسم والوصف بخمس لغات (`zh-CN, zh-TW, en, ja, ko`) وإعداد الصورة المصغرة وظل الغرة ولون مميز `accent` والترخيص. انسخ أسماء الحقول من حزمة موجودة ولا تخترعها.

**لجعلها الشخصية الافتراضية:** ابحث في `registry.ts` و `src/App.tsx` عن طريقة اختيار الشخصية الأولى، وغيّرها بأقل تعديل ممكن.

## 2. ورقة مواصفات الشخصية (أملأها أنا)

اترك أي خانة فارغة ليقترحها الـ agent ويعرضها للموافقة.

```yaml
identity:
  name:
  id:            # حروف إنجليزية صغيرة
  age_impression:
  role:          # مساعد تقني، streamer ...
  tagline:
personality:
  traits: []     # 3 صفات
  default_mood:
  energy:        # هادئ / متوسط / حيوي
  signature_gesture:
look:
  art_style:     # anime cel shading
  body_framing:
  face_shape:
  eyes:          # اللون والشكل واللمعة
  brows:
  hair_front:
  hair_sides:
  hair_back:
  ahoge:         # نعم / لا
  skin_tone:
  outfit_top:
  outfit_bottom:
  accessories: []
  headgear:
  palette:       # أساسي، ثانوي، accent (hex)
motion:
  swinging_items: []  # ما الذي يتأرجح
expressions: [neutral, happy, surprised, angry, sad]
usage:           # شخصي / بث / تجاري
references: []   # صور أملك حق استخدامها
```

**تحويل الطباع إلى تصميم:**

| الطبع | الشكل | الحركة |
| --- | --- | --- |
| هادئ | خطوط ناعمة، ألوان باردة | فيزياء ثقيلة وارتداد قليل |
| حيوي | ahoge وألوان مشبعة | ارتداد أعلى |
| جاد | عيون أضيق وزوايا حادة | حركة محدودة |
| لطيف | عيون كبيرة ولمعة مزدوجة | شرائط وآذان متحركة |

## 3. معايير التصميم

### الصورة المرجعية (Master)

- مقاس `864×1152` (نسبة 3:4)، مواجهة أمامية متماثلة.
- وقفة A-pose والذراعان بعيدتان قليلاً عن الجذع حتى لا تلتحم الأكمام بالملابس.
- تعبير محايد: عينان مفتوحتان للأمام وفم مغلق بابتسامة خفيفة.
- إضاءة مسطحة وخط رسم داكن واضح.
- خلفية بلون واحد عالي التباين؛ لو الملابس بيضاء استخدم رمادي فاتح أو أخضر chroma.

### معايير الشخصية الجيدة

- silhouette مميزة تُعرف من الظل فقط.
- لوحة من 3 إلى 5 ألوان.
- عنصر توقيع واحد (إكسسوار أو قصة شعر).
- الوجه مقروء على شاشة الموبايل.
- تجنّب التفاصيل الدقيقة المتشابكة، والأيدي أمام الوجه، والشعر الملتحم بالملابس.

## 4. الطبقات (المرجع: 47 جزءاً)

الترتيب من الخلف (0) إلى الأمام (46). `R/L` تعني يمين ويسار.

| z | الأجزاء | Mesh | الوظيفة |
| --- | --- | --- | --- |
| 0 | `back_hair` | 16×14 | شعر خلفي بموجة |
| 1 | `ribbon_R` | 6×12 | شريط متدلٍّ |
| 2–3 | `arm_R`, `arm_L` | 10×14 | ذراعان من الكتف |
| 4 | `body_inner` | 16×36 | الجذع والرقبة والساقان |
| 5 | `neck_shadow` | 6×4 | ظل الفك |
| 6 | `skirt_pleated` | 16×14 | تنورة متحركة |
| 7 | `jacket_torso` | 14×12 | الجاكيت والتنفس |
| 8–10 | `strap_R`, `strap_L`, `hip_pouch_ribbon_L` | 4×12 – 10×16 | أحزمة وحقيبة |
| 11–12 | `cat_ear_R`, `cat_ear_L` | 6×6 | إكسسوار الرأس |
| 13–14 | `ear_R`, `ear_L` | 4×4 | أذنان مستقلتان |
| 15 | `face_base` | 14×14 | وجه بلا ملامح ولا أذنين |
| 16 | `nose` | 2×2 | أنف (أعلى parallax) |
| 17–18 | `eye_R_sclera`, `eye_L_sclera` | 8×4 | بياض العين (قناع) |
| 19–20 | `eye_R_iris`, `eye_L_iris` | 6×6 | القزحية |
| 21–24 | `eye_*_highlight_sub`, `eye_*_highlight_main` | 4×4 | اللمعتان |
| 25–26 | `eye_R_starry`, `eye_L_starry` | 4×4 | عين النجوم |
| 27–28 | `eye_R_lashes_lower`, `eye_L_lashes_lower` | 6×2 | رموش سفلية |
| 29–30 | `eye_R_lashes_upper`, `eye_L_lashes_upper` | 8×4 | رموش علوية |
| 31–32 | `eye_R_crease`, `eye_L_crease` | 6×2 | ثنية الجفن |
| 33–34 | `eye_R_closed`, `eye_L_closed` | 8×4 | عين مغلقة سعيدة |
| 35 | `mouth_cavity` | 8×6 | تجويف الفم (قناع) |
| 36–37 | `mouth_tongue`, `mouth_teeth` | 6×4, 6×2 | لسان وأسنان |
| 38–40 | `mouth_lip_open`, `mouth_pout`, `mouth_closed` | 8×6 – 8×4 | أشكال الفم |
| 41–42 | `brow_R`, `brow_L` | 8×2 | الحواجب |
| 43–44 | `hair_side_R`, `hair_side_L` | 10×14 | خصلات جانبية |
| 45 | `hair_bangs` | 14×12 | الغرة |
| 46 | `ahoge` | 6×6 | خصلة مرتدة |

الإكسسوارات تتغير حسب الشخصية. قبل تغيير أي ID أو حذفه، تحقق من الكود كيف يستخدمه.

## 5. إنتاج الطبقات

1. ولّد الـ Master واحصل على الموافقة. الـ skill يستخدم Nano Banana 3 (`gemini-3-pro-image-preview`). لو لا تملك أداة توليد صور، توقف وأخبرني.
2. مرّر الـ Master كمرجع مع كل توليد للحفاظ على المحاذاة والأسلوب.
3. ارسم ما تحت الطبقات: الرقبة تمتد 24px على الأقل فوق خط الذقن، والوجه نظيف خلف الغرة والعيون والفم، والشعر الخلفي متصل خلف الرقبة والكتفين.
4. استخرج كل جزء بقناة alpha نظيفة وقصّه مع هامش `8px`.
5. ركّب الأجزاء بترتيب z في صورة اختبار وقارنها بالـ Master.

**Prompt أساسي للـ Master:**

```text
Original anime character, front view, symmetrical relaxed A-pose, 3:4 canvas 864x1152.
{look details}. Neutral calm face, eyes open looking forward, gentle closed smile.
Flat even cel shading, clean dark lineart, solid {background} background.
No text, no props covering the face, arms slightly away from torso.
```

**Prompt لعزل جزء:**

```text
Using the attached master as a pixel reference, output ONLY {part}.
Same canvas size, same position, scale, lineart and colors.
Complete the areas hidden under other layers. Solid {background} background.
```

ملاحظة: `scripts/process_rig.mjs` الأصلي فيه مسارات وإحداثيات ثابتة خاصة بالشخصية الأصلية، فلا تشغّله كما هو. اكتب recipe خاصاً بشخصيتك.

## 6. ملف rig.json

لكل جزء: `id` و `bounds` و `pivot` (من 0 إلى 1) و `meshCols` و `meshRows` و `zIndex` ومسار الصورة. وتُضبط على مستوى الشخصية نقاط مثل `headPivot` و `neckPivot` على مقاس 864×1152. استخرج البنية الدقيقة من `parseRig.ts` ومن حزمة `schema: 2` موجودة.

## 7. التحكم والحركة

| التحكم | ما يفعله |
| --- | --- |
| `AngleX / Y / Z` | دوران الرأس |
| `BodyAngleZ` | ميل الجسم |
| `ParamCheek` | انتفاخ الخد |
| `eyeOpen` | رمش؛ العين المغلقة تظهر تحت 0.2 |
| الحاجب Y / Angle / Form | التعبير |
| AIUEO + VBridger | أشكال الفم |

أوضاع التحكم في الواجهة: تتبع المؤشر، Demo، تتبع الوجه بالكاميرا (ARKit 52 محلياً)، ويدوي. ويوجد lip-sync بالمايك.

**قواعد ثابتة:**

- الحركة هرمية: الجسم ثم الرقبة ثم الرأس.
- كل أجزاء الرأس مربوطة بنفس pivot.
- لا shear قطري للعين.
- القزحية مقصوصة داخل بياض العين، واللسان والأسنان داخل تجويف الفم.
- حدود وضعيات العرض: `|AngleX| ≤ 20°`، `|AngleY| ≤ 15°`، `|AngleZ| ≤ 12°`.
- الحواجب تظهر فوق الغرة بشفافية 0.68 والرموش العلوية 0.28.

**الفيزياء:** سلاسل بندول للشعر وahoge والآذان ولمعة العين والرموش والتنورة والشرائط. القيم القابلة للضبط: `length, reaction, damping, stiffness, scale`. ابدأ من قيم شخصية موجودة وغيّر قيمة واحدة كل مرة: تقليل damping يزيد الارتداد، وزيادة stiffness تجعل الحركة أصلب.

## 8. معايير القبول

- [ ] `npm run check:packs` و `npm run build` و `npm run test:pet` تنجح (إن وُجدت في نسختك).
- [ ] لا أخطاء في console ولا ملفات مفقودة.
- [ ] لا انفصال بين الرأس والرقبة عند أقصى الزوايا.
- [ ] لا حواف بيضاء أو خضراء حول الأجزاء.
- [ ] لا فراغات خلف الشعر والعين والفم أثناء الحركة.
- [ ] الرمش وأشكال الفم الخمسة وكل التعبيرات تعمل.
- [ ] الآذان وahoge لا تُقص على شاشة `390×844`.
- [ ] سلّم لقطات شاشة: محايد، التعبيرات، أقصى الزوايا، موبايل.

## 9. الحقوق والتراخيص

- صور شخصية LangCore وملف الـ rig الخاص بها تحت [CC BY-NC-ND 4.0](https://raw.githubusercontent.com/Misakago/langcore-live2d-studio/main/ASSETS_LICENSE.md): لا استخدام تجاري ولا نشر نسخ معدلة. ارسم أجزاءك من الصفر.
- اسم وشعار LangCore و Noumi محفوظان.
- ترخيص الكود ظهر في نسخ مختلفة من README بشكلين (MIT و AGPL-3.0). راجع ملف `LICENSE` في نسختك قبل أي استخدام تجاري.
- استخدم شخصية أصلية، لا شخصيات أنمي أو أشخاص حقيقيين بدون إذن.

## 10. أمر التشغيل الجاهز

```text
اقرأ الدليل المرفق كاملاً ونفّذه. هذه مواصفات شخصيتي: {القسم 2}.
الطريقة المطلوبة: {A أو B}. ابدأ بفحص المشروع، ثم لخّص لي خطتك
وأي اختلاف بين الكود والدليل، ثم اعرض الصورة المرجعية وانتظر موافقتي.
```
