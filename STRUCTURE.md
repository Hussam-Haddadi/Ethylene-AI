# البنية الصحيحة للمشروع

## يجب أن تكون البنية كالتالي:

```
alhreq/
├── app/                          ← مجلد app (مهم جداً!)
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   ├── alerts/
│   │   └── page.tsx
│   ├── degreening/
│   │   └── page.tsx
│   ├── harvest/
│   │   └── page.tsx
│   ├── history/
│   │   └── page.tsx
│   ├── sustainability/
│   │   └── page.tsx
│   └── zone/
│       └── [id]/
│           └── page.tsx
│
├── components/                   ← مجلد components
│   ├── AIInsightCard.tsx
│   ├── CircularHealthIndicator.tsx
│   ├── ClientProviders.tsx
│   ├── GoogleMapsIcon.tsx
│   ├── Logo.tsx
│   ├── Navigation.tsx
│   ├── SensorCard.tsx
│   └── icons/
│       ├── EthyleneIcon.tsx
│       ├── HumidityIcon.tsx
│       └── TemperatureIcon.tsx
│
├── contexts/                     ← مجلد contexts
│   ├── DataContext.tsx
│   ├── LanguageContext.tsx
│   └── ThemeContext.tsx
│
├── data/                         ← مجلد data
│   └── mockData.ts
│
├── lib/                          ← مجلد lib
│   └── translations.ts
│
├── .gitignore
├── .vercelignore
├── next.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── README.md
└── DEPLOY.md
```

## الملفات التي يجب نقلها:

### من الجذر إلى `app/`:
- `layout.tsx` → `app/layout.tsx`
- `page.tsx` → `app/page.tsx`
- `globals.css` → `app/globals.css`
- `not-found.tsx` → `app/not-found.tsx`

### من الجذر إلى `components/`:
- `AIInsightCard.tsx` → `components/AIInsightCard.tsx`
- `CircularHealthIndicator.tsx` → `components/CircularHealthIndicator.tsx`
- `ClientProviders.tsx` → `components/ClientProviders.tsx`
- `GoogleMapsIcon.tsx` → `components/GoogleMapsIcon.tsx`
- `Logo.tsx` → `components/Logo.tsx`
- `Navigation.tsx` → `components/Navigation.tsx`
- `SensorCard.tsx` → `components/SensorCard.tsx`

### من الجذر إلى `components/icons/`:
- `EthyleneIcon.tsx` → `components/icons/EthyleneIcon.tsx`
- `HumidityIcon.tsx` → `components/icons/HumidityIcon.tsx`
- `TemperatureIcon.tsx` → `components/icons/TemperatureIcon.tsx`

### من الجذر إلى `contexts/`:
- `DataContext.tsx` → `contexts/DataContext.tsx`
- `LanguageContext.tsx` → `contexts/LanguageContext.tsx`
- `ThemeContext.tsx` → `contexts/ThemeContext.tsx`

### من الجذر إلى `data/`:
- `mockData.ts` → `data/mockData.ts`

### من الجذر إلى `lib/`:
- `translations.ts` → `lib/translations.ts`

## ملاحظة مهمة:
يجب أيضاً رفع صفحات `app/` الفرعية:
- `app/alerts/page.tsx`
- `app/degreening/page.tsx`
- `app/harvest/page.tsx`
- `app/history/page.tsx`
- `app/sustainability/page.tsx`
- `app/zone/[id]/page.tsx`

