# Ethylene-AI - Smart Agriculture Dashboard

AI-assisted decision support system for citrus post-harvest management and ethylene monitoring.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Features

- **Home Dashboard**: Real-time sensor monitoring with AI insights
- **Alerts & Interactive Map**: Zone-based monitoring with visual status indicators
- **Zone Details**: Internal quality metrics (Brix, Firmness, Acidity)
- **Degreening Control**: AI-powered color management with predictions
- **Dynamic Harvest Window**: Timeline-based harvest recommendations
- **Historical AI Comparison**: Season-over-season analytics
- **Sustainability & ROI Dashboard**: Impact metrics and cost savings

## 🛠️ Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Mock Data** - Rule-based AI logic (no real ML)

## 📁 Project Structure

```
├── app/
│   ├── page.tsx              # Home Dashboard
│   ├── alerts/               # Alerts & Map
│   ├── zone/[id]/           # Zone Details
│   ├── degreening/          # Degreening Control
│   ├── harvest/             # Harvest Window
│   ├── history/             # Historical Comparison
│   └── sustainability/      # ROI & Sustainability
├── components/              # Reusable components
├── data/                    # Mock data & AI helpers
└── public/                  # Static assets
```

## 🎨 Design Theme

- **Primary Green**: `#1a5f3f` (agri-green)
- **Accent Orange**: `#ff8c42` (agri-orange)
- **Alert Red**: `#E74C3C`
- **Success Green**: `#2ECC71`
- **AI Blue**: `#e3f2fd` (explanations)

## 🌐 Language Support

The interface is in Arabic (RTL) with full RTL support configured.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

Or use Vercel CLI:
```bash
npm i -g vercel
vercel
```

See [DEPLOY.md](./DEPLOY.md) for detailed deployment instructions.

## 📝 Notes

This is a **hackathon prototype** built for speed and demo-readiness. It uses mock data and rule-based AI logic to simulate intelligent decision-making. Perfect for presentations and screen recordings!

---

Built with ❤️ for smart agriculture

