# خطوات رفع المشروع إلى GitHub - خطوة بخطوة

## الخطوة 1: التحقق من الملفات محلياً
تأكد من أن الملفات موجودة في المجلدات الصحيحة على جهازك:
- ✅ `app/` موجود
- ✅ `components/` موجود
- ✅ `contexts/` موجود
- ✅ `data/` موجود
- ✅ `lib/` موجود

## الخطوة 2: رفع الملفات عبر GitHub

### أ) افتح المستودع على GitHub
1. اذهب إلى: https://github.com/Hussam-Haddadi/Ethylene-AI
2. اضغط على "Add file" → "Upload files"

### ب) ارفع المجلدات بالترتيب التالي:

#### 1. ارفع مجلد `app/` أولاً (الأهم!)
- اسحب مجلد `app/` كاملاً من جهازك
- أو ارفع الملفات داخل `app/`:
  - `app/layout.tsx`
  - `app/page.tsx`
  - `app/globals.css`
  - `app/not-found.tsx`
  - `app/alerts/page.tsx`
  - `app/degreening/page.tsx`
  - `app/harvest/page.tsx`
  - `app/history/page.tsx`
  - `app/sustainability/page.tsx`
  - `app/zone/[id]/page.tsx`

#### 2. ارفع مجلد `components/`
- اسحب مجلد `components/` كاملاً
- أو ارفع الملفات:
  - `components/AIInsightCard.tsx`
  - `components/CircularHealthIndicator.tsx`
  - `components/ClientProviders.tsx`
  - `components/GoogleMapsIcon.tsx`
  - `components/Logo.tsx`
  - `components/Navigation.tsx`
  - `components/SensorCard.tsx`
  - `components/icons/EthyleneIcon.tsx`
  - `components/icons/HumidityIcon.tsx`
  - `components/icons/TemperatureIcon.tsx`

#### 3. ارفع مجلد `contexts/`
- `contexts/DataContext.tsx`
- `contexts/LanguageContext.tsx`
- `contexts/ThemeContext.tsx`

#### 4. ارفع مجلد `data/`
- `data/mockData.ts`

#### 5. ارفع مجلد `lib/`
- `lib/translations.ts`

#### 6. ارفع ملفات الجذر
- `.gitignore`
- `.vercelignore`
- `next.config.js`
- `package.json`
- `package-lock.json`
- `postcss.config.js`
- `tailwind.config.js`
- `tsconfig.json`
- `README.md`
- `DEPLOY.md`

### ج) Commit التغييرات
1. اكتب رسالة: "Add project files with correct structure"
2. اضغط "Commit changes"

## الخطوة 3: التحقق من البنية
بعد الرفع، تأكد من أن البنية كالتالي:
```
Ethylene-AI/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
├── components/
│   └── ...
├── contexts/
│   └── ...
├── data/
│   └── ...
├── lib/
│   └── ...
└── package.json
```

## الخطوة 4: النشر على Vercel
1. اذهب إلى Vercel
2. أنشئ مشروع جديد
3. اختر المستودع `Ethylene-AI`
4. تأكد من:
   - Root Directory: فارغ أو `./`
   - Framework Preset: `Next.js`
5. اضغط Deploy

