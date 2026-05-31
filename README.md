# Heist Director — AI Noir Narrative Game

**[▶ Play Live](https://heist-director.vercel.app)**

A Next.js + Supabase game where players write a heist plan and Claude turns it into a cinematic noir film reveal.

---

## What It Is

Players create a criminal operative, receive a mission briefing with partial intel, and write their heist strategy. The AI director — powered by Claude — reads the plan and generates a noir film sequence: the reveal, the twist, the outcome. Every heist plays differently.

---

## Features

- **Character creation** — build your own operative or pick from classified preset files; your character's background shapes how the AI interprets your plan
- **Mission briefing** — dynamically assigned missions with difficulty-gated intel (harder missions reveal less)
- **AI-generated cinematic reveal** — Claude narrates the heist as a 1960s noir film, reacting to your specific strategy
- **Supabase Auth** — magic-link email authentication, no passwords
- **Noir film-poster aesthetic** — monochrome palette, gold accents, geometric layout; zero external images

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database & Auth | Supabase (PostgreSQL + Magic Link) |
| AI | Anthropic Claude API |
| State | Zustand (`game-store.ts`) |

---

## Architecture

```
app/
├── (auth)/          # login, signup — public routes
├── (game)/          # dashboard, characters, missions — protected
├── auth/callback/   # Supabase OAuth redirect handler
├── onboarding/      # language selection
└── page.tsx         # public landing page

components/
├── auth/            # auth form
├── character/       # character card, creator, preset grid
├── mission/         # briefing, clue display, mission card
└── ui/              # button, card, input primitives

lib/
├── actions/         # server actions: auth, characters, profile
├── supabase/        # client + server Supabase instances
├── types/           # shared TypeScript types
└── utils/           # clue logic, className helper

supabase/migrations/
├── 001_profiles.sql
├── 002_characters.sql
└── 003_missions.sql

store/game-store.ts  # Zustand global game state
```

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# Fill in:
#   NEXT_PUBLIC_SUPABASE_URL
#   NEXT_PUBLIC_SUPABASE_ANON_KEY
#   ANTHROPIC_API_KEY

# 3. Run database migrations
# Apply supabase/migrations/ to your Supabase project via the dashboard or CLI

# 4. Start dev server
npm run dev
# → http://localhost:3000
```

---

## Disclaimer

All heists are fictional. No actual crimes are planned, executed, or encouraged.
