# Onchain Civilization

A Farcaster-native strategy game where you guide your civilization through the ages. One decision every 6 hours. No farming. No grinding. Just the weight of consequence.

## Overview

**Onchain Civilization** is a long-term historical simulation strategy game where players act as the invisible decision-makers guiding their civilizations through time. Unlike traditional strategy games, there's no reflexive gameplay or grinding - just meaningful decisions with cumulative, irreversible consequences.

## Core Mechanics

### Decision System
- One decision every 6 hours (10 seconds for testing)
- Four decision axes: Knowledge, Trade, Power, Culture
- Decisions are irreversible and shape civilization traits
- Short-term effects vs long-term consequences

### Stats
- **Stability**: Internal cohesion and resistance to chaos
- **Influence**: Soft power and diplomatic weight
- **Knowledge**: Scientific and cultural advancement
- **Prosperity**: Economic wealth and resources

### Traits & Flags
- **Traits** (visible): Rational, Brutal, Diplomatic, Elitist, Chaotic, Innovative, Traditional, Mercantile
- **Flags** (hidden): Low Trust, Centralized Power, Isolationist, Fragile Unity, etc.

### Eras
- Nomadic Era → City-State Era → Kingdom Era → Empire Era → Industrial Era → Digital Nation Era
- Era progression/regression based on Knowledge stat:
  - Nomadic: Knowledge < 30
  - City-State: Knowledge 30-44
  - Kingdom: Knowledge 45-59
  - Empire: Knowledge 60-69
  - Industrial: Knowledge 70-79
  - Digital Nation: Knowledge 80+
- **Era Demotion**: When Knowledge drops below era threshold, civilization regresses to lower era
- Era changes trigger translated events (advance/decline)

### World State
- Shared global state across all civilizations
- Global trends: Trust, Conflict, Innovation, Centralization
- Global events triggered by collective behavior

## New Features (Jan 2026)

### Multi-Language Support (i18n)
- English, Turkish (Türkçe), Spanish (Español)
- Language selector in header with globe icon
- All UI text is translated
- Uses i18next with browser language detection
- Translations in `client/src/lib/i18n.ts`

### Light/Dark Theme
- Theme toggle in header (sun/moon icon)
- Dark mode: Deep blue with gold accents
- Light mode: Warm parchment colors
- Stored in localStorage
- CSS variables in `client/src/index.css`

### Wallet Connection (Farcaster/Base)
- **Farcaster Mini App SDK integration** - Auto-connects to user's Farcaster wallet when opened in Warpcast/Farcaster
- Uses `@farcaster/miniapp-sdk` for native Farcaster wallet connection
- Falls back to MetaMask/browser wallet for regular web access
- Base network detection (chainId 8453)
- Automatic network switching prompt
- Can add Base network to wallet if missing
- All wallet UI strings are translated

### Session/FID Based Civilizations
- Civilizations are tied to Farcaster FID (in Mini App context) or session cookie (browser)
- API uses `X-Farcaster-FID` header for user identification
- Database stores `session_id` (format: `farcaster:{fid}`) in civilizations table

### On-Chain Decisions (Jan 2026)
When a wallet is connected:
- **Decision Transactions**: Each decision can be recorded on Base network as a self-transfer with decision data in calldata
- User only pays gas fees, no app payment required
- Transaction hash stored in decision history and displayed with BaseScan link
- Falls back to off-chain if wallet transaction fails

**Speed Up Feature**:
- Pay 0.00007 ETH to skip the 6-hour waiting period
- Payment goes to receiver address: `0x33661B8496075c3b8b2B69CB3E03BC3436808d78`
- Server verifies payment on Base RPC before allowing speedup
- Replay protection: Each txHash can only be used once (`usedTransactions` table)

**Base Builder Code Attribution (Feb 2026)**:
- Builder Code: `bc_4q0xe4f3`
- Uses `ox` package (`Attribution.toDataSuffix`) to generate ERC-8021 data suffix
- Suffix automatically appended to all on-chain transactions (decisions + speed-up payments)
- Enables transaction attribution tracking on base.dev

Key files:
- `client/src/lib/wallet.ts` - Wallet helper functions for transactions + builder code suffix
- `server/routes.ts` - Transaction verification via Base RPC
- `shared/schema.ts` - `usedTransactions` table for replay protection

### Farcaster Mini App Manifest
- Manifest file at `public/.well-known/farcaster.json`
- Served at `/.well-known/farcaster.json` endpoint
- Configured for Base network (eip155:8453)
- **Setup Required**: Generate account association signature at https://farcaster.xyz/~/developers

### Navigation Flow (Jan 2026)
- Landing page shows "Continue Legacy" / "Start New Legacy" options
- After civilization creation, UI immediately transitions to game dashboard
- No page refresh needed - React Query handles state updates

### Farcaster Session Persistence (Jan 2026)
- Uses Farcaster FID (user ID) for session persistence in Mini App context
- FID is cached on app startup from `sdk.context.user.fid`
- Sent to server via `X-Farcaster-FID` header on all API requests
- Server uses FID as user identifier, falls back to cookie for browser access
- Key files: `client/src/lib/farcaster.ts`, `client/src/lib/queryClient.ts`

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── AppHeader.tsx        # App header with language/theme/wallet
│   │   │   ├── CivilizationHeader.tsx
│   │   │   ├── CreateCivilization.tsx
│   │   │   ├── DecisionCard.tsx
│   │   │   ├── EraBadge.tsx
│   │   │   ├── EventFeed.tsx
│   │   │   ├── HistoryTimeline.tsx
│   │   │   ├── LanguageSelector.tsx # i18n language picker
│   │   │   ├── StatBar.tsx
│   │   │   ├── ThemeToggle.tsx      # Light/dark mode toggle
│   │   │   ├── TraitBadge.tsx
│   │   │   ├── WalletConnect.tsx    # Web3 wallet connection
│   │   │   └── WorldStatePanel.tsx
│   │   ├── lib/
│   │   │   └── i18n.ts          # Translations (en, tr, es)
│   │   ├── pages/
│   │   │   ├── Landing.tsx      # Landing page with game intro
│   │   │   ├── Game.tsx         # Main game dashboard
│   │   │   └── not-found.tsx
│   │   └── App.tsx              # Root component with routing
├── server/
│   ├── routes.ts                # API endpoints
│   ├── storage.ts               # In-memory game state storage
│   └── index.ts                 # Express server setup
└── shared/
    └── schema.ts                # Shared TypeScript types
```

## API Endpoints

- `GET /api/game` - Get current game state
- `POST /api/civilization` - Create new civilization
- `POST /api/decision` - Make a decision
- `GET /api/world` - Get world state

## Design System

- Dark theme with gold/amber accents
- Playfair Display for headings
- Inter for body text
- JetBrains Mono for monospace
- Gradient gold text for emphasis

## Database (Jan 2026)

The game now uses **PostgreSQL** for persistent storage instead of in-memory storage:

- **civilizations** table: Stores all civilization data including stats, era, traits, flags, decision history, current decision, and events
- **world_state** table: Global game state shared across all civilizations

Key tables:
- `civilizations`: id, session_id, name, motto, stats (JSONB), era, traits, flags, decision_history, current_decision, events, last_decision_time, created_at
- `world_state`: global_trust, global_conflict, global_innovation, global_centralization, current_era, active_global_events, total_civilizations, last_update

Database operations use Drizzle ORM. Schema changes: `npm run db:push`

## Development

The app uses:
- React + TypeScript frontend with Vite
- Express.js backend
- PostgreSQL database with Drizzle ORM
- TanStack Query for data fetching
- Shadcn/ui components
- Tailwind CSS for styling
- Wouter for routing

Run with: `npm run dev`
