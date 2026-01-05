# Mobly

> Global App UI/UX Design Gallery - Discover design patterns from the world's best apps

## About

Mobly is a curated collection of mobile app screenshots and UI patterns. Browse designs from top apps worldwide including Korean and global favorites.

**86 Apps | 596 Screens | 9 Categories**

### Featured Apps
- **Korea**: Toss, KakaoBank, Coupang, Naver, Musinsa, Olive Young, Karrot...
- **Global**: Instagram, Spotify, Netflix, Uber, Discord, Slack, Pinterest...

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Azure)
- **ORM**: Prisma
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Animation**: Framer Motion

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.local.example .env.local
# Edit .env.local with your database URL

# Run database migrations
npm run db:migrate

# Seed the database
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run db:seed` | Seed database with initial data |
| `npm run db:migrate` | Run database migrations |
| `npm run db:studio` | Open Prisma Studio |

## Data Collection

```bash
# Add popular Korean apps
npx tsx scripts/add-popular-apps.ts

# Add global apps
npx tsx scripts/add-global-apps.ts
```

## Features

- Browse apps by category (Finance, Commerce, Social, etc.)
- Filter screens by UI pattern (Login, Home, Settings, etc.)
- Bookmark favorite screens
- Compare up to 4 screens side-by-side
- View screen flows within apps
- Smooth scroll animations

## Categories

Finance, Commerce, Social, Delivery, Travel, Utility, Entertainment, Health, Education

## License

Private project.

---

Made with care by Kelly & Elon (Claude)
