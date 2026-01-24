import { z } from "zod";

// Core Stats
export const coreStats = z.object({
  stability: z.number().min(0).max(100),
  influence: z.number().min(0).max(100),
  knowledge: z.number().min(0).max(100),
  prosperity: z.number().min(0).max(100),
});

export type CoreStats = z.infer<typeof coreStats>;

// Traits (visible)
export const traitTypes = [
  "rational",
  "brutal",
  "diplomatic",
  "elitist",
  "chaotic",
  "innovative",
  "traditional",
  "mercantile",
] as const;

export type TraitType = (typeof traitTypes)[number];

// Flags (hidden/semi-hidden)
export const flagTypes = [
  "low_trust",
  "centralized_power",
  "isolationist",
  "fragile_unity",
  "expansionist",
  "decentralized",
  "cosmopolitan",
  "resilient",
] as const;

export type FlagType = (typeof flagTypes)[number];

// Eras
export const eraTypes = [
  "nomadic",
  "city_state",
  "kingdom",
  "empire",
  "industrial",
  "digital_nation",
] as const;

export type EraType = (typeof eraTypes)[number];

export const eraNames: Record<EraType, string> = {
  nomadic: "Nomadic Era",
  city_state: "City-State Era",
  kingdom: "Kingdom Era",
  empire: "Empire Era",
  industrial: "Industrial Era",
  digital_nation: "Digital Nation Era",
};

// Decision axes
export const decisionAxes = ["knowledge", "trade", "power", "culture"] as const;
export type DecisionAxis = (typeof decisionAxes)[number];

// Decision
export const decisionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  axis: z.enum(decisionAxes),
  options: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      shortTermEffect: z.string(),
      longTermHint: z.string(),
      statChanges: coreStats.partial(),
      traitInfluence: z.enum(traitTypes).optional(),
      flagInfluence: z.enum(flagTypes).optional(),
    })
  ),
  timestamp: z.number(),
});

export type Decision = z.infer<typeof decisionSchema>;

// Decision record (made decision)
export const decisionRecordSchema = z.object({
  decisionId: z.string(),
  optionId: z.string(),
  title: z.string(),
  optionText: z.string(),
  axis: z.enum(decisionAxes),
  timestamp: z.number(),
});

export type DecisionRecord = z.infer<typeof decisionRecordSchema>;

// Event types
export const eventTypes = ["personal", "global"] as const;
export type EventType = (typeof eventTypes)[number];

export const eventSchema = z.object({
  id: z.string(),
  type: z.enum(eventTypes),
  title: z.string(),
  description: z.string(),
  effects: coreStats.partial(),
  timestamp: z.number(),
  duration: z.number().optional(), // in hours, for global events
});

export type GameEvent = z.infer<typeof eventSchema>;

// Civilization
export const civilizationSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(50),
  motto: z.string().max(100).optional(),
  stats: coreStats,
  era: z.enum(eraTypes),
  traits: z.array(z.enum(traitTypes)),
  flags: z.array(z.enum(flagTypes)),
  decisionHistory: z.array(decisionRecordSchema),
  lastDecisionTime: z.number().nullable(),
  createdAt: z.number(),
});

export type Civilization = z.infer<typeof civilizationSchema>;

export const insertCivilizationSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name too long"),
  motto: z.string().max(100, "Motto too long").optional(),
});

export type InsertCivilization = z.infer<typeof insertCivilizationSchema>;

// World State
export const worldStateSchema = z.object({
  globalTrust: z.number().min(0).max(100),
  globalConflict: z.number().min(0).max(100),
  globalInnovation: z.number().min(0).max(100),
  globalCentralization: z.number().min(0).max(100),
  currentEra: z.enum(eraTypes),
  activeGlobalEvents: z.array(eventSchema),
  totalCivilizations: z.number(),
  lastUpdate: z.number(),
});

export type WorldState = z.infer<typeof worldStateSchema>;

// Game state for frontend
export const gameStateSchema = z.object({
  civilization: civilizationSchema.nullable(),
  currentDecision: decisionSchema.nullable(),
  recentEvents: z.array(eventSchema),
  worldState: worldStateSchema,
  canMakeDecision: z.boolean(),
  nextDecisionTime: z.number().nullable(),
});

export type GameState = z.infer<typeof gameStateSchema>;

// Keep existing user schema for compatibility
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
