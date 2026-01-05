# Mobly

<p align="center">
  <strong>Global App UI/UX Design Gallery</strong><br>
  Discover design patterns from the world's best apps
</p>

<p align="center">
  <a href="https://korean-app-gallery.vercel.app">Live Demo</a> •
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a>
</p>

---

## Overview

**Mobly** is a curated collection of mobile app screenshots and UI patterns, inspired by [Mobbin](https://mobbin.com). Browse designs from top apps worldwide, including both Korean favorites (Toss, KakaoBank, Coupang) and global hits (Instagram, Spotify, Netflix).

Perfect for:
- **Designers** looking for UI inspiration
- **Product Managers** researching competitor apps
- **Developers** studying UX patterns

### Stats

| Metric | Count |
|--------|-------|
| Apps | 86+ |
| Screens | 596+ |
| Categories | 9 |
| UI Patterns | 14 |

---

## Features

### Core Features
- **App Gallery** - Browse apps by category with icon and metadata
- **Screen Explorer** - View all screens with infinite scroll
- **App Detail** - See all screenshots for a specific app
- **Search** - Real-time search across apps and screens
- **Bookmarks** - Save favorite screens (localStorage)
- **Compare** - Side-by-side comparison of up to 4 screens
- **Flow Viewer** - Navigate through screen flows within apps

### UI/UX
- Smooth scroll animations (Framer Motion)
- Responsive design (mobile-first)
- Loading skeletons
- Keyboard navigation support

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org) |
| **Database** | [PostgreSQL](https://www.postgresql.org) (Azure) |
| **ORM** | [Prisma 7](https://www.prisma.io) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com) |
| **Animation** | [Framer Motion](https://www.framer.com/motion) |
| **Deployment** | [Vercel](https://vercel.com) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL database

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/jeromwolf/mobly.git
cd mobly
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
```

4. **Set up the database**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed initial data
npm run db:seed
```

5. **Start the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## Project Structure

```
mobly/
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── seed.ts              # Initial seed data
│   └── migrations/          # Database migrations
│
├── scripts/
│   ├── add-popular-apps.ts  # Fetch Korean popular apps
│   ├── add-global-apps.ts   # Fetch global popular apps
│   └── fetch-more-apps.ts   # Additional app fetching
│
├── src/
│   ├── app/
│   │   ├── page.tsx         # Home page
│   │   ├── layout.tsx       # Root layout
│   │   ├── apps/
│   │   │   ├── page.tsx     # Apps listing
│   │   │   └── [id]/page.tsx # App detail
│   │   ├── screens/
│   │   │   └── page.tsx     # Screens gallery
│   │   ├── bookmarks/
│   │   │   └── page.tsx     # Bookmarked screens
│   │   ├── compare/
│   │   │   └── page.tsx     # Screen comparison
│   │   ├── search/
│   │   │   └── page.tsx     # Search results
│   │   └── api/
│   │       └── search/route.ts # Search API
│   │
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── layout/          # Header, Sidebar
│   │   ├── apps/            # AppCard
│   │   ├── screens/         # ScreenCard, ScreenGrid, FlowViewer
│   │   ├── motion/          # Animation components
│   │   └── loading/         # Skeleton loaders
│   │
│   ├── contexts/
│   │   └── BookmarkContext.tsx
│   │
│   ├── lib/
│   │   ├── prisma.ts        # Prisma client
│   │   └── utils.ts         # Utility functions
│   │
│   └── types/
│       └── index.ts         # TypeScript types
│
└── public/                  # Static assets
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:seed` | Seed database with initial data |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |

### Data Collection Scripts

```bash
# Add popular Korean apps from App Store
npx tsx scripts/add-popular-apps.ts

# Add global apps from App Store
npx tsx scripts/add-global-apps.ts

# Fetch additional apps
npx tsx scripts/fetch-more-apps.ts
```

---

## Database Schema

### Models

```prisma
model App {
  id            String      @id
  name          String
  nameEn        String?
  iconUrl       String?
  category      AppCategory
  platform      Platform
  appStoreUrl   String?
  description   String?
  screens       Screen[]
}

model Screen {
  id            String
  appId         String
  imageUrl      String
  uiPattern     UIPattern?
  flowId        String?
  flowOrder     Int?
  app           App
}
```

### Enums

**AppCategory**: `finance`, `commerce`, `social`, `delivery`, `travel`, `utility`, `entertainment`, `health`, `education`

**UIPattern**: `login`, `signup`, `onboarding`, `home`, `search`, `profile`, `settings`, `checkout`, `product_detail`, `list`, `notification`, `modal`, `empty_state`, `error`

**Platform**: `ios`, `android`, `web`

---

## API Endpoints

### Search API

```
GET /api/search?q={query}
```

**Response:**
```json
{
  "apps": [
    {
      "id": "toss",
      "name": "Toss",
      "icon_url": "https://...",
      "category": "finance",
      "screen_count": 8
    }
  ],
  "screens": [
    {
      "id": "...",
      "image_url": "https://...",
      "ui_pattern": "home",
      "app": { "id": "toss", "name": "Toss" }
    }
  ]
}
```

---

## Featured Apps

### Korean Apps
Toss, KakaoBank, Coupang, Karrot, Naver, Musinsa, Olive Young, KB StarBanking, Shinhan SOL, Hana Bank, KakaoPay, NaverPay, Yogiyo, Coupang Eats, Triple, Yeogiotte, KakaoT, T-map, Everytime, BAND, Blind, Melon, Watcha, RIDI, ZIGZAG, 29CM, G-Market, Brandi, Dabang, Hogangnono, Soomgo, Ddocdoc...

### Global Apps
Instagram, Facebook, TikTok, YouTube, Netflix, Spotify, Disney+, Uber, Slack, Discord, Reddit, Pinterest, LinkedIn, Snapchat, Robinhood, Strava, Headspace, Calm, Peloton, Duolingo, Udemy, Booking.com, Etsy, eBay, Wish...

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com/new)
3. Add environment variables
4. Deploy

```bash
# Or deploy via CLI
npx vercel --prod
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Roadmap

- [x] App gallery with categories
- [x] Screen explorer with filters
- [x] Bookmarks (localStorage)
- [x] Screen comparison
- [x] Search functionality
- [x] Scroll animations
- [ ] Dark mode
- [ ] User authentication (Supabase)
- [ ] User collections (cloud sync)
- [ ] AI-powered screen tagging
- [ ] Design system extraction

---

## License

Private project. All rights reserved.

---

## Acknowledgments

- Inspired by [Mobbin](https://mobbin.com)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)

---

<p align="center">
  Made with care by <strong>Kelly & Elon (Claude)</strong>
</p>
