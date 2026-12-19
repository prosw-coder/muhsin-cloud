# MUHSIN CLOUD

منصة عربية لتعلّم أدوات الذكاء الاصطناعي، مشاهدة الشروحات، واستخدام البرومبتات العملية.

## التقنية
- React + TypeScript + Vite للواجهة.
- Cloudflare Pages Functions لواجهات API.
- Cloudflare D1 لبيانات المحتوى.
- جلسات إدارة موقعة بـ HMAC وملفات ارتباط HttpOnly / Secure / SameSite=Strict.

## التطوير
```bash
npm install
npm run dev
```

## إعداد Cloudflare قبل الإطلاق
1. أنشئ قاعدة D1 باسم `muhsin-cloud-content`.
2. نفّذ `schema.sql` على قاعدة D1.
3. ضع معرّف القاعدة في `wrangler.toml` بدلاً من `REPLACE_WITH_D1_DATABASE_ID`.
4. اربط مستودع GitHub بمشروع Cloudflare Pages. Build command: `npm run build`، وBuild output: `dist`.
5. أضف متغيرات بيئة سرية في إعدادات Pages: `ADMIN_PASSWORD` و`SESSION_SECRET` (قيمة عشوائية طويلة لا تقل عن 32 بايت).
6. اربط D1 binding باسم `DB` مع قاعدة البيانات نفسها.

## حالة الإصدار
هذه بنية تأسيسية للإطلاق وليست إعلاناً بأن الموقع جاهز إنتاجياً. يلزم إنشاء قاعدة D1 وربط الأسرار ثم اختبار تسجيل الدخول وعمليات المحتوى على بيئة Cloudflare. كما يلزم استكمال واجهة إدارة CRUD، رفع الوسائط إلى R2، وسياسة الخصوصية وشروط الاستخدام قبل الإطلاق العام.