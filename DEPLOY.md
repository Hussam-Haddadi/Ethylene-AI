# تعليمات النشر على Vercel

## الخطوات المهمة:

### 1. رفع الملفات إلى GitHub
تأكد من رفع جميع الملفات بما في ذلك:
- ✅ مجلد `app/` (مهم جداً!)
- ✅ مجلد `components/`
- ✅ مجلد `contexts/`
- ✅ مجلد `data/`
- ✅ مجلد `lib/`
- ✅ `package.json`
- ✅ `next.config.js`
- ✅ `tsconfig.json`
- ✅ `tailwind.config.js`

### 2. إعدادات Vercel

عند إنشاء مشروع جديد في Vercel:

1. **Root Directory**: اتركه فارغاً أو ضع `./` (الجذر)
2. **Framework Preset**: اختر `Next.js`
3. **Build Command**: اتركه فارغاً (سيستخدم `npm run build` تلقائياً)
4. **Output Directory**: اتركه فارغاً
5. **Install Command**: اتركه فارغاً (سيستخدم `npm install` تلقائياً)

### 3. التحقق من الملفات

قبل النشر، تأكد من:
- ✅ مجلد `app/` موجود في GitHub
- ✅ `package.json` موجود في الجذر
- ✅ `next.config.js` موجود في الجذر

### 4. إذا استمرت المشكلة

1. احذف المشروع من Vercel
2. أنشئ مشروعاً جديداً
3. اختر المستودع مرة أخرى
4. تأكد من أن **Root Directory** فارغ أو `./`
5. اضغط Deploy

### 5. ملاحظات

- لا تحتاج إلى `vercel.json` - Vercel يكتشف Next.js تلقائياً
- تأكد من أن جميع الملفات في Git وليس فقط محلياً
