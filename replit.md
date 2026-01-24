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
- Era progression based on Knowledge stat

### World State
- Shared global state across all civilizations
- Global trends: Trust, Conflict, Innovation, Centralization
- Global events triggered by collective behavior

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── CivilizationHeader.tsx
│   │   │   ├── CreateCivilization.tsx
│   │   │   ├── DecisionCard.tsx
│   │   │   ├── EraBadge.tsx
│   │   │   ├── EventFeed.tsx
│   │   │   ├── HistoryTimeline.tsx
│   │   │   ├── StatBar.tsx
│   │   │   ├── TraitBadge.tsx
│   │   │   └── WorldStatePanel.tsx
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

## Development

The app uses:
- React + TypeScript frontend with Vite
- Express.js backend
- TanStack Query for data fetching
- Shadcn/ui components
- Tailwind CSS for styling
- Wouter for routing

Run with: `npm run dev`
