# ترخيص أصول شخصية سلطان · Soltan Character Assets License

حقوق النشر © 2026 أحمد عبدالله (EYB Tech).

أصول شخصية **سلطان**، وكل ما يوضع داخل `public/characters/soltan/**` (`rig.json`، `avatar.png`، `parts2x/**`، والصور المصغّرة)، **مستثناة من رخصة GNU AGPL-3.0** التي يخضع لها كود هذا المستودع، ومرخّصة بموجب:

**Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)**
<https://creativecommons.org/licenses/by-nc-nd/4.0/>

## ما يعنيه ذلك عمليًا

- **المشاركة مسموحة مع نسبة العمل**: يمكن لأي شخص نسخ الأصول وإعادة توزيعها بشرط نسبة العمل إلى صاحبه، وذكر رابط الترخيص، وبيان ما إذا جرى تعديل.
- **الاستخدام التجاري ممنوع**: لا بيع، ولا منتجات أو خدمات مدفوعة، ولا استخدام داخل عمل يُدرّ عائدًا ماديًا، ولا استخدام في منتج تجاري دون إذن كتابي.
- **توزيع النسخ المعدّلة ممنوع**: لا يجوز نشر عمل مشتق من هذه الأصول (تعديل أو دمج أو تحويل). التعديل الخاص للاستخدام الشخصي مسموح، ونشر الناتج ممنوع.

## ما لا يفعله هذا الترخيص

حتى لا يُفهم أكثر مما هو:

- **ليس حماية تقنية ولا يمنع النسخ.** الأصول ملفات صور مفتوحة، وأي شخص يستطيع تنزيلها. الترخيص يحدد ما يُسمح به فقط، وتطبيقه مسألة قانونية لا مسألة تقنية.
- **لا يمنع أحدًا من رسم شخصية أخرى شبيهة** في الأسلوب أو الفكرة أو اللوحة اللونية.
- **لا يمنع استخدام الاسم في سياق آخر**، واسم EYB Tech وشعارها علامتان تجاريتان مستقلتان عن هذا الترخيص.

## النطاق

- كود هذا المستودع تحت [GNU AGPL-3.0](../../../LICENSE)، وأصول شخصية LangCore المدمجة وأصول الحزم الأخرى تحت [CC BY-NC-ND 4.0](../../../docs/ASSETS_LICENSE.md) كما هو موضّح فيه. هذا الملف لا يغيّر أيًّا من ذلك ولا يوسّعه.
- الملف الوحيد الذي لا يوضع في `public/characters/soltan/` هو ملف تعريف الحزمة `pack.json`: مكانه `src/characters/soltan/pack.json`، لأن `src/characters/registry.ts` يقرأ الحزم بـ `import.meta.glob('./*/pack.json')`، وكذلك حزمة `dafeiyu` نفسها.
- عند إضافة حزمة سلطان، يُضبط في `pack.json` حقلان: `assetBase` على `./characters/soltan` (جذر `public/`، وهو ما يوجّه الأصول إلى `public/characters/soltan/**`)، و`license` على `CC-BY-NC-ND-4.0` ليطابق هذا الملف.

---

# Soltan Character Assets License

Copyright © 2026 Ahmed Abdullah (EYB Tech).

The assets of the **Soltan** character, and everything placed under `public/characters/soltan/**` (`rig.json`, `avatar.png`, `parts2x/**` and thumbnails), are **excluded from the GNU AGPL-3.0** licence that covers this repository's code, and are licensed under:

**Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)**
<https://creativecommons.org/licenses/by-nc-nd/4.0/>

## What that means in practice

- **Sharing is allowed with attribution.** Anyone may copy and redistribute the assets, provided they credit the creator, link to the licence, and indicate whether changes were made.
- **Commercial use is not allowed.** No sale, no paid products or services, no use inside something that generates revenue, and no commercial product use without written permission.
- **Distributing modified versions is not allowed.** No publishing of a remix, transformation or derivative of these assets. Private modification for personal use is permitted; publishing the result is not.

## What this licence does not do

So that it is not read as more than it is:

- **It is not a technical protection and it does not prevent copying.** These are open image files that anyone can download. The licence states what is permitted; enforcing it is a legal matter, not a technical one.
- **It does not stop anyone from drawing a different character that resembles this one** in style, concept or palette.
- **It does not restrict the name in other contexts.** The EYB Tech name and logo are trademarks separate from this licence.

## Scope

- This repository's code is under [GNU AGPL-3.0](../../../LICENSE). The built-in LangCore character assets and other packs are under [CC BY-NC-ND 4.0](../../../docs/ASSETS_LICENSE.md) as described there. This file changes neither and widens neither.
- The one file that does not live under `public/characters/soltan/` is the pack manifest `pack.json`: it belongs at `src/characters/soltan/pack.json`, because `src/characters/registry.ts` loads packs with `import.meta.glob('./*/pack.json')`, as the `dafeiyu` pack does.
- When the Soltan pack is added, two fields in that `pack.json` must be set: `assetBase` to `./characters/soltan` (the `public/` root, which is what points the assets at `public/characters/soltan/**`), and `license` to `CC-BY-NC-ND-4.0` to match this file.
