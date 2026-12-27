# Khaled Tech — Google System v5 Cinema Engine (1080×1920 @ 60fps)

نسخة **v5** مبنية كمحرك إخراج سينمائي متكامل داخل **Remotion** يعادل تقنيات **After Effects** بالكود الصافي، مع إمكانية تبديل اللغة (**عربي / إنجليزي**) والألوان والنصوص **بضغطة واحدة** عبر `src/config/contentConfig.ts` أو مباشرة من أزرار **GitHub Actions**.

## المحركات السبع المبنية داخل `src/engine/` و`src/components/`
1. **3D Camera + Null Rig + Counter-Roll (`src/engine/CameraRig3D.tsx`):** حاوية ثلاثية الأبعاد بـ `perspective` و`rotateX/Y/Z` و`translateZ` و`CameraNullLayer` للعمق والبارالاكس.
2. **Speed Graph — Extreme Ease-Out (`src/engine/speedGraph.ts`):** منحنى `Easing.bezier(0.16, 1, 0.3, 1)` + دوال `spring()` الفيزيائية + اهتزاز الارتداد المتخامد `computeRecoilShake`.
3. **Rack Focus / Depth of Field (`src/engine/RackFocusPlane.tsx`):** تحريك `filter: blur()` ديناميكياً بين طبقات المقدمة والوسط والخلفية حسب مسافة البؤرة `focalPlaneZ`.
4. **Deep Glow (`src/engine/DeepGlow.tsx`):** توهج متعدد الطبقات (`box-shadow` + `text-shadow` + `drop-shadow` + فلتر SVG حقيقي `feGaussianBlur` + `feMerge`) للنيون وساعة `02:00`.
5. **Track Matte + Color Invert (`src/engine/FireTrackMatte.tsx`):** قناع SVG `<mask>` حقيقي يعرض فيديو النار المتحرك داخل حروف **`منظومتك!`** / **`FIRE!`** مع `filter: invert(1) hue-rotate(190deg)`.
6. **CRT Turn-Off Flash (`src/engine/CRTTurnOffFlash.tsx`):** ضغط `scaleY` من `1` إلى `0.005` خلال 5 إطارات مع ومضة سطوع بيضاء ونقطة فوسفور مركزية.
7. **واجهات UI Mockups نظيفة وقابلة للتخصيص بضغطة واحدة (`src/components/UIMockups.tsx` + `src/config/contentConfig.ts`):** مكوّنات مستقلة لـ **Spotify** و**Instagram** و**Apple Notes** و**X** تدعم التبديل الفوري بين العربية (`RTL`) والإنجليزية (`LTR`) وتغيير الألوان والاسم والرابط من مكان واحد.

## الرندر السحابي بضغطة واحدة على GitHub
1. فك ضغط `khaled-google-system-v5-60fps.zip` وارفعه إلى مستودعك في GitHub.
2. (اختياري) ضع الصور أو مقاطع **Veo 3** داخل `public/images/` أو `public/videos/` وسيلتقطها المشروع تلقائياً.
3. افتح تبويب **Actions** ← اختر **Render Khaled Google System v5 (60fps)** ← حدد اللغة (`ar` أو `en`) والألوان ← اضغط **Run workflow** وحمّل الفيديو من **Artifacts**.
