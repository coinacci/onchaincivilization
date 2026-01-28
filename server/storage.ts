import {
  type Civilization,
  type InsertCivilization,
  type Decision,
  type DecisionRecord,
  type GameEvent,
  type WorldState,
  type GameState,
  type DecisionAxis,
  type EraType,
  type TraitType,
  type FlagType,
  decisionAxes,
  traitTypes,
  flagTypes,
  civilizations,
  worldState as worldStateTable,
  usedTransactions,
} from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

// Era progression order for impact calculations
const eraOrder: EraType[] = ["nomadic", "city_state", "kingdom", "empire", "industrial", "digital_nation"];

function getEraLevel(era: EraType): number {
  return eraOrder.indexOf(era);
}

// Cross-civilization impact mapping
// When a civ makes a decision on an axis, it affects other civs' corresponding stats
const axisImpactMap: Record<DecisionAxis, keyof Civilization["stats"]> = {
  power: "stability",      // Power decisions threaten others' stability
  trade: "prosperity",     // Trade decisions create competition
  knowledge: "knowledge",  // Knowledge decisions cause brain drain
  culture: "influence",    // Culture decisions overshadow others' influence
};

// Decision generation helpers
function generateDecisionId(): string {
  return `decision-${randomUUID().slice(0, 8)}`;
}

function generateOptionId(): string {
  return `option-${randomUUID().slice(0, 8)}`;
}

import { eraDecisionTemplates, getWeightedAxis, type DecisionTemplate } from "./decisionTemplates";

// Event templates
const personalEventTemplates: Array<Omit<GameEvent, "id" | "timestamp">> = [
  {
    type: "personal",
    title: "Bountiful Harvest",
    description: "Favorable weather has blessed your lands with abundant crops.",
    effects: { prosperity: 5 },
  },
  {
    type: "personal",
    title: "Plague Outbreak",
    description: "A mysterious illness spreads through your cities.",
    effects: { stability: -5, prosperity: -3 },
  },
  {
    type: "personal",
    title: "Scholar's Breakthrough",
    description: "One of your scholars makes an important discovery.",
    effects: { knowledge: 4 },
  },
  {
    type: "personal",
    title: "Political Intrigue",
    description: "Rumors of conspiracy circulate in the court.",
    effects: { stability: -3, influence: 2 },
  },
  {
    type: "personal",
    title: "Cultural Renaissance",
    description: "Your civilization experiences a flowering of arts and ideas.",
    effects: { knowledge: 3, influence: 3 },
  },
];

const globalEventTemplates: Array<Omit<GameEvent, "id" | "timestamp">> = [
  {
    type: "global",
    title: "Age of Discovery",
    description: "New lands and peoples are being discovered across the world.",
    effects: { knowledge: 2, influence: 2 },
    duration: 72,
  },
  {
    type: "global",
    title: "Great Conflict",
    description: "Wars rage across multiple regions, disrupting trade and stability.",
    effects: { stability: -3, prosperity: -2 },
    duration: 48,
  },
  {
    type: "global",
    title: "Golden Age of Trade",
    description: "Prosperity spreads as new trade routes open across civilizations.",
    effects: { prosperity: 4 },
    duration: 96,
  },
];

export interface PublicCivilization {
  id: string;
  name: string;
  motto?: string;
  era: EraType;
  traits: TraitType[];
  decisionsCount: number;
  createdAt: number;
}

export interface IStorage {
  getCivilization(sessionId: string): Promise<Civilization | undefined>;
  getCivilizationByWallet(walletAddress: string): Promise<Civilization | undefined>;
  createCivilization(sessionId: string, data: InsertCivilization, walletAddress?: string): Promise<Civilization>;
  updateCivilization(sessionId: string, civ: Partial<Civilization>): Promise<Civilization | undefined>;
  updateCivilizationByWallet(walletAddress: string, civ: Partial<Civilization>): Promise<Civilization | undefined>;
  getGameState(sessionId: string): Promise<GameState>;
  getGameStateByWallet(walletAddress: string): Promise<GameState>;
  resetGame(sessionId: string): Promise<void>;
  resetGameByWallet(walletAddress: string): Promise<void>;
  getCurrentDecision(sessionId: string): Promise<Decision | null>;
  getCurrentDecisionByWallet(walletAddress: string): Promise<Decision | null>;
  makeDecision(sessionId: string, optionId: string, txHash?: string): Promise<boolean>;
  makeDecisionByWallet(walletAddress: string, optionId: string, txHash?: string): Promise<boolean>;
  speedUp(sessionId: string, txHash: string): Promise<boolean>;
  speedUpByWallet(walletAddress: string, txHash: string): Promise<boolean>;
  getWorldState(): Promise<WorldState>;
  getAllCivilizations(): Promise<PublicCivilization[]>;
  isTxHashUsed(txHash: string): Promise<boolean>;
  markTxHashUsed(txHash: string, sessionId: string, type: 'decision' | 'speedup'): Promise<void>;
}

// Decision windows are 6 hours each
const DECISION_INTERVAL = 6 * 60 * 60 * 1000; // 6 hours in ms

function getCurrentDecisionWindow(): number {
  return Math.floor(Date.now() / DECISION_INTERVAL);
}

function getNextDecisionWindowStart(): number {
  return (getCurrentDecisionWindow() + 1) * DECISION_INTERVAL;
}

async function generateDecision(civ: Civilization, worldState?: { globalTrust: number; globalConflict: number; globalInnovation: number; globalCentralization: number }): Promise<Decision> {
  const era = civ.era as EraType;
  
  const ws = worldState || { globalTrust: 50, globalConflict: 30, globalInnovation: 40, globalCentralization: 45 };
  const axis = getWeightedAxis(ws) as DecisionAxis;
  
  const eraTemplates = eraDecisionTemplates[era];
  const axisTemplates = eraTemplates[axis];
  
  const previousDecisionTitles = (civ.decisionHistory as DecisionRecord[])
    .slice(-15)
    .map((d) => d.title);
  
  const availableTemplates = axisTemplates.filter(
    (t) => !previousDecisionTitles.includes(t.title)
  );
  
  const templates = availableTemplates.length > 0 ? availableTemplates : axisTemplates;
  const template = templates[Math.floor(Math.random() * templates.length)];

  return {
    ...template,
    id: generateDecisionId(),
    timestamp: Date.now(),
    options: template.options.map((opt) => ({
      ...opt,
      id: generateOptionId(),
    })),
  };
}

function generateEvent(): GameEvent | null {
  if (Math.random() > 0.3) return null;
  const template = personalEventTemplates[Math.floor(Math.random() * personalEventTemplates.length)];
  return {
    ...template,
    id: `event-${randomUUID().slice(0, 8)}`,
    timestamp: Date.now(),
  };
}

function createEraChangeEvent(oldEra: EraType, newEra: EraType): GameEvent | null {
  if (oldEra === newEra) return null;
  
  const oldLevel = getEraLevel(oldEra);
  const newLevel = getEraLevel(newEra);
  const isAdvance = newLevel > oldLevel;
  
  return {
    id: `event-${randomUUID().slice(0, 8)}`,
    type: isAdvance ? "era_advance" : "era_decline",
    title: isAdvance ? "eraChange.advance.title" : "eraChange.decline.title",
    description: isAdvance ? "eraChange.advance.description" : "eraChange.decline.description",
    effects: {},
    timestamp: Date.now(),
    i18nParams: {
      actorName: "",
      impact: 0,
      stat: newEra
    }
  };
}

export class DatabaseStorage implements IStorage {
  private async ensureWorldState(): Promise<void> {
    const [existing] = await db.select().from(worldStateTable).where(eq(worldStateTable.id, 1));
    if (!existing) {
      await db.insert(worldStateTable).values({
        id: 1,
        globalTrust: 50,
        globalConflict: 30,
        globalInnovation: 40,
        globalCentralization: 45,
        currentEra: "nomadic",
        activeGlobalEvents: [],
        totalCivilizations: 0,
        lastUpdate: Date.now(),
      });
    }
  }

  private async updateWorldState(): Promise<void> {
    const allCivs = await db.select().from(civilizations);
    const count = allCivs.length;

    let globalInnovation = 40;
    let globalTrust = 50;
    let globalConflict = 30;
    let currentEra: EraType = "nomadic";

    if (count > 0) {
      let totalKnowledge = 0;
      let totalStability = 0;
      let totalProsperity = 0;
      let totalInfluence = 0;

      for (const civ of allCivs) {
        totalKnowledge += civ.stats.knowledge;
        totalStability += civ.stats.stability;
        totalProsperity += civ.stats.prosperity;
        totalInfluence += civ.stats.influence;
      }

      globalInnovation = Math.round(totalKnowledge / count);
      globalTrust = Math.round((totalStability + totalProsperity) / (2 * count));
      globalConflict = Math.max(0, 100 - Math.round((totalStability + totalInfluence) / (2 * count)));

      if (globalInnovation >= 80) currentEra = "digital_nation";
      else if (globalInnovation >= 70) currentEra = "industrial";
      else if (globalInnovation >= 60) currentEra = "empire";
      else if (globalInnovation >= 45) currentEra = "kingdom";
      else if (globalInnovation >= 30) currentEra = "city_state";
    }

    // Get current world state to check for global events and snapshot
    const [currentState] = await db.select().from(worldStateTable).where(eq(worldStateTable.id, 1));
    let activeGlobalEvents = (currentState?.activeGlobalEvents || []) as GameEvent[];

    // Check for global events based on innovation level (same logic as MemStorage)
    if (globalInnovation > 70 && activeGlobalEvents.length === 0) {
      const event: GameEvent = {
        ...globalEventTemplates[0],
        id: `global-${randomUUID().slice(0, 8)}`,
        timestamp: Date.now(),
      };
      activeGlobalEvents = [event];
    }

    // Check if 24 hours have passed since last snapshot
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
    const now = Date.now();
    const lastSnapshotTime = currentState?.lastSnapshotTime || 0;
    const shouldTakeSnapshot = now - lastSnapshotTime >= TWENTY_FOUR_HOURS;

    const updateData: Record<string, unknown> = {
      globalInnovation,
      globalTrust,
      globalConflict,
      globalCentralization: 50,
      currentEra,
      activeGlobalEvents,
      totalCivilizations: count,
      lastUpdate: now,
    };

    // If 24 hours passed, save current values as previous for delta calculation
    if (shouldTakeSnapshot && currentState) {
      updateData.previousTrust = currentState.globalTrust;
      updateData.previousConflict = currentState.globalConflict;
      updateData.previousInnovation = currentState.globalInnovation;
      updateData.previousCentralization = currentState.globalCentralization;
      updateData.lastSnapshotTime = now;
    }

    await db.update(worldStateTable).set(updateData).where(eq(worldStateTable.id, 1));
  }

  async getCivilization(sessionId: string): Promise<Civilization | undefined> {
    const [row] = await db.select().from(civilizations).where(eq(civilizations.sessionId, sessionId));
    if (!row) return undefined;

    return {
      id: row.id,
      name: row.name,
      motto: row.motto || undefined,
      stats: row.stats,
      era: row.era as EraType,
      traits: row.traits as TraitType[],
      flags: row.flags as FlagType[],
      decisionHistory: row.decisionHistory as DecisionRecord[],
      lastDecisionTime: row.lastDecisionTime || null,
      createdAt: row.createdAt,
    };
  }

  async getCivilizationByWallet(walletAddress: string): Promise<Civilization | undefined> {
    const normalizedAddress = walletAddress.toLowerCase();
    const [row] = await db.select().from(civilizations).where(eq(civilizations.walletAddress, normalizedAddress));
    if (!row) return undefined;

    return {
      id: row.id,
      name: row.name,
      motto: row.motto || undefined,
      stats: row.stats,
      era: row.era as EraType,
      traits: row.traits as TraitType[],
      flags: row.flags as FlagType[],
      decisionHistory: row.decisionHistory as DecisionRecord[],
      lastDecisionTime: row.lastDecisionTime || null,
      createdAt: row.createdAt,
    };
  }

  async createCivilization(sessionId: string, data: InsertCivilization, walletAddress?: string): Promise<Civilization> {
    await this.ensureWorldState();

    const id = randomUUID();
    const now = Date.now();
    const stats = { stability: 50, influence: 50, knowledge: 20, prosperity: 50 };
    const decision = await generateDecision({ id, name: data.name, stats, era: "nomadic", traits: [], flags: [], decisionHistory: [], lastDecisionTime: null, createdAt: now });

    await db.insert(civilizations).values({
      id,
      sessionId,
      walletAddress: walletAddress?.toLowerCase() || null,
      name: data.name,
      motto: data.motto || null,
      stats,
      era: "nomadic",
      traits: [],
      flags: [],
      decisionHistory: [],
      currentDecision: decision,
      events: [],
      lastDecisionTime: null,
      createdAt: now,
    });

    await this.updateWorldState();

    return {
      id,
      name: data.name,
      motto: data.motto,
      stats,
      era: "nomadic",
      traits: [],
      flags: [],
      decisionHistory: [],
      lastDecisionTime: null,
      createdAt: now,
    };
  }

  async updateCivilization(sessionId: string, updates: Partial<Civilization>): Promise<Civilization | undefined> {
    const civ = await this.getCivilization(sessionId);
    if (!civ) return undefined;

    const updated = { ...civ, ...updates };
    await db.update(civilizations).set({
      name: updated.name,
      motto: updated.motto || null,
      stats: updated.stats,
      era: updated.era,
      traits: updated.traits,
      flags: updated.flags,
      decisionHistory: updated.decisionHistory,
      lastDecisionTime: updated.lastDecisionTime,
    }).where(eq(civilizations.sessionId, sessionId));

    await this.updateWorldState();
    return updated;
  }

  async updateCivilizationByWallet(walletAddress: string, updates: Partial<Civilization>): Promise<Civilization | undefined> {
    const civ = await this.getCivilizationByWallet(walletAddress);
    if (!civ) return undefined;

    const updated = { ...civ, ...updates };
    await db.update(civilizations).set({
      name: updated.name,
      motto: updated.motto || null,
      stats: updated.stats,
      era: updated.era,
      traits: updated.traits,
      flags: updated.flags,
      decisionHistory: updated.decisionHistory,
      lastDecisionTime: updated.lastDecisionTime,
    }).where(eq(civilizations.walletAddress, walletAddress.toLowerCase()));

    await this.updateWorldState();
    return updated;
  }

  async getCurrentDecision(sessionId: string): Promise<Decision | null> {
    const [row] = await db.select().from(civilizations).where(eq(civilizations.sessionId, sessionId));
    if (!row || !row.currentDecision) return null;
    return row.currentDecision as Decision;
  }

  async getCurrentDecisionByWallet(walletAddress: string): Promise<Decision | null> {
    const [row] = await db.select().from(civilizations).where(eq(civilizations.walletAddress, walletAddress.toLowerCase()));
    if (!row || !row.currentDecision) return null;
    return row.currentDecision as Decision;
  }

  async makeDecision(sessionId: string, optionId: string, txHash?: string): Promise<boolean> {
    const [row] = await db.select().from(civilizations).where(eq(civilizations.sessionId, sessionId));
    if (!row || !row.currentDecision) return false;

    const decision = row.currentDecision as Decision;
    const option = decision.options.find((o) => o.id === optionId);
    if (!option) return false;

    const stats = row.stats;
    const newStats = { ...stats };
    if (option.statChanges.stability) newStats.stability = Math.max(0, Math.min(100, newStats.stability + option.statChanges.stability));
    if (option.statChanges.influence) newStats.influence = Math.max(0, Math.min(100, newStats.influence + option.statChanges.influence));
    if (option.statChanges.knowledge) newStats.knowledge = Math.max(0, Math.min(100, newStats.knowledge + option.statChanges.knowledge));
    if (option.statChanges.prosperity) newStats.prosperity = Math.max(0, Math.min(100, newStats.prosperity + option.statChanges.prosperity));

    const newTraits = [...(row.traits as string[])];
    if (option.traitInfluence && !newTraits.includes(option.traitInfluence) && newTraits.length < 3) {
      newTraits.push(option.traitInfluence);
    }

    const newFlags = [...(row.flags as string[])];
    if (option.flagInfluence && !newFlags.includes(option.flagInfluence) && newFlags.length < 3) {
      newFlags.push(option.flagInfluence);
    }

    const oldEra: EraType = row.era as EraType;
    let newEra: EraType;
    if (newStats.knowledge >= 80) newEra = "digital_nation";
    else if (newStats.knowledge >= 70) newEra = "industrial";
    else if (newStats.knowledge >= 60) newEra = "empire";
    else if (newStats.knowledge >= 45) newEra = "kingdom";
    else if (newStats.knowledge >= 30) newEra = "city_state";
    else newEra = "nomadic";

    const record: DecisionRecord = {
      decisionId: decision.id,
      optionId: option.id,
      title: decision.title,
      optionText: option.text,
      axis: decision.axis,
      timestamp: Date.now(),
      txHash: txHash,
    };

    const decisionHistory = [...(row.decisionHistory as DecisionRecord[]), record];
    const event = generateEvent();
    const eraChangeEvent = createEraChangeEvent(oldEra, newEra);
    const events = [...(row.events as GameEvent[])];
    if (event) events.push(event);
    if (eraChangeEvent) events.push(eraChangeEvent);

    const civ: Civilization = {
      id: row.id,
      name: row.name,
      stats: newStats,
      era: newEra,
      traits: newTraits as TraitType[],
      flags: newFlags as FlagType[],
      decisionHistory,
      lastDecisionTime: Date.now(),
      createdAt: row.createdAt,
    };

    const worldState = await this.getWorldState();
    const newDecision = await generateDecision(civ, worldState);

    await db.update(civilizations).set({
      stats: newStats,
      era: newEra,
      traits: newTraits,
      flags: newFlags,
      decisionHistory,
      currentDecision: newDecision,
      events: events.slice(-10),
      lastDecisionTime: Date.now(),
    }).where(eq(civilizations.sessionId, sessionId));

    await this.updateWorldState();
    
    // Apply cross-civilization impact after decision (use newEra for accurate era-based multiplier)
    await this.applyGlobalImpact(sessionId, decision.axis as DecisionAxis, newEra, row.name);
    
    return true;
  }

  // Apply impact on other civilizations based on decision axis
  private async applyGlobalImpact(
    excludeSessionId: string,
    axis: DecisionAxis,
    actorEra: EraType,
    actorName: string
  ): Promise<void> {
    // Get all other civilizations
    const allCivs = await db.select().from(civilizations);
    const otherCivs = allCivs.filter(c => c.sessionId !== excludeSessionId);
    
    if (otherCivs.length === 0) return;

    // Get world state for conflict modifier
    const worldState = await this.getWorldState();
    const conflictModifier = 1 + (worldState.globalConflict / 200); // 1.0 to 1.5x based on global conflict
    
    // Calculate base impact (negative effect on others)
    const actorEraLevel = getEraLevel(actorEra);
    const targetStat = axisImpactMap[axis];
    
    for (const otherCiv of otherCivs) {
      const otherEraLevel = getEraLevel(otherCiv.era as EraType);
      
      // Era difference affects impact: higher era = more impact
      const eraDifference = Math.max(0, actorEraLevel - otherEraLevel);
      const eraMultiplier = 1 + (eraDifference * 0.2); // +20% per era level difference
      
      // Base impact: -1 to -3
      const baseImpact = -(1 + Math.floor(Math.random() * 3));
      const finalImpact = Math.round(baseImpact * eraMultiplier * conflictModifier);
      
      // Apply stat change
      const currentStats = otherCiv.stats as Civilization["stats"];
      const newStats = { ...currentStats };
      newStats[targetStat] = Math.max(0, Math.min(100, newStats[targetStat] + finalImpact));
      
      // Create event for affected civilization with i18n keys
      const events = [...(otherCiv.events as GameEvent[])];
      const impactEvent: GameEvent = {
        id: `event-${randomUUID().slice(0, 8)}`,
        type: "global",
        title: `crossCiv.${axis}.title`,
        description: `crossCiv.${axis}.description`,
        timestamp: Date.now(),
        effects: { [targetStat]: finalImpact },
        i18nParams: {
          actorName,
          impact: Math.abs(finalImpact),
          stat: targetStat,
        },
      };
      events.push(impactEvent);
      
      // Update the affected civilization
      await db.update(civilizations).set({
        stats: newStats,
        events: events.slice(-10),
      }).where(eq(civilizations.id, otherCiv.id));
    }
  }

  private getImpactEventTitle(axis: DecisionAxis, actorName: string): string {
    const titles: Record<DecisionAxis, string> = {
      power: `${actorName} Shows Military Might`,
      trade: `${actorName} Dominates Markets`,
      knowledge: `${actorName} Attracts Scholars`,
      culture: `${actorName} Spreads Influence`,
    };
    return titles[axis];
  }

  private getImpactEventDescription(
    axis: DecisionAxis,
    actorName: string,
    impact: number,
    affectedStat: keyof Civilization["stats"]
  ): string {
    const descriptions: Record<DecisionAxis, string> = {
      power: `The growing military power of ${actorName} creates instability in your region. Your ${affectedStat} decreased by ${impact}.`,
      trade: `${actorName}'s aggressive trade policies are hurting your economy. Your ${affectedStat} decreased by ${impact}.`,
      knowledge: `Scholars are leaving to join ${actorName}'s academies. Your ${affectedStat} decreased by ${impact}.`,
      culture: `${actorName}'s cultural exports are overshadowing your traditions. Your ${affectedStat} decreased by ${impact}.`,
    };
    return descriptions[axis];
  }

  async speedUp(sessionId: string, txHash: string): Promise<boolean> {
    const [row] = await db.select().from(civilizations).where(eq(civilizations.sessionId, sessionId));
    if (!row) return false;

    const civ: Civilization = {
      id: row.id,
      name: row.name,
      stats: row.stats,
      era: row.era as EraType,
      traits: row.traits as TraitType[],
      flags: row.flags as FlagType[],
      decisionHistory: row.decisionHistory as DecisionRecord[],
      lastDecisionTime: null,
      createdAt: row.createdAt,
    };

    const worldState = await this.getWorldState();
    const newDecision = await generateDecision(civ, worldState);

    await db.update(civilizations).set({
      currentDecision: newDecision,
      lastDecisionTime: null,
    }).where(eq(civilizations.sessionId, sessionId));

    return true;
  }

  async makeDecisionByWallet(walletAddress: string, optionId: string, txHash?: string): Promise<boolean> {
    const normalizedAddress = walletAddress.toLowerCase();
    const [row] = await db.select().from(civilizations).where(eq(civilizations.walletAddress, normalizedAddress));
    if (!row || !row.currentDecision) return false;

    const decision = row.currentDecision as Decision;
    const option = decision.options.find((o) => o.id === optionId);
    if (!option) return false;

    const stats = row.stats;
    const newStats = { ...stats };
    if (option.statChanges.stability) newStats.stability = Math.max(0, Math.min(100, newStats.stability + option.statChanges.stability));
    if (option.statChanges.influence) newStats.influence = Math.max(0, Math.min(100, newStats.influence + option.statChanges.influence));
    if (option.statChanges.knowledge) newStats.knowledge = Math.max(0, Math.min(100, newStats.knowledge + option.statChanges.knowledge));
    if (option.statChanges.prosperity) newStats.prosperity = Math.max(0, Math.min(100, newStats.prosperity + option.statChanges.prosperity));

    const newTraits = [...(row.traits as string[])];
    if (option.traitInfluence && !newTraits.includes(option.traitInfluence) && newTraits.length < 3) {
      newTraits.push(option.traitInfluence);
    }

    const newFlags = [...(row.flags as string[])];
    if (option.flagInfluence && !newFlags.includes(option.flagInfluence) && newFlags.length < 3) {
      newFlags.push(option.flagInfluence);
    }

    const oldEra: EraType = row.era as EraType;
    let newEra: EraType;
    if (newStats.knowledge >= 80) newEra = "digital_nation";
    else if (newStats.knowledge >= 70) newEra = "industrial";
    else if (newStats.knowledge >= 60) newEra = "empire";
    else if (newStats.knowledge >= 45) newEra = "kingdom";
    else if (newStats.knowledge >= 30) newEra = "city_state";
    else newEra = "nomadic";

    const record: DecisionRecord = {
      decisionId: decision.id,
      optionId: option.id,
      title: decision.title,
      optionText: option.text,
      axis: decision.axis,
      timestamp: Date.now(),
      txHash: txHash,
    };

    const decisionHistory = [...(row.decisionHistory as DecisionRecord[]), record];
    const event = generateEvent();
    const eraChangeEvent = createEraChangeEvent(oldEra, newEra);
    const events = [...(row.events as GameEvent[])];
    if (event) events.push(event);
    if (eraChangeEvent) events.push(eraChangeEvent);

    const civ: Civilization = {
      id: row.id,
      name: row.name,
      stats: newStats,
      era: newEra,
      traits: newTraits as TraitType[],
      flags: newFlags as FlagType[],
      decisionHistory,
      lastDecisionTime: Date.now(),
      createdAt: row.createdAt,
    };

    const worldState = await this.getWorldState();
    const newDecision = await generateDecision(civ, worldState);

    await db.update(civilizations).set({
      stats: newStats,
      era: newEra,
      traits: newTraits,
      flags: newFlags,
      decisionHistory,
      currentDecision: newDecision,
      events: events.slice(-10),
      lastDecisionTime: Date.now(),
    }).where(eq(civilizations.walletAddress, normalizedAddress));

    await this.updateWorldState();
    
    // Apply cross-civilization impact after decision (use newEra for accurate era-based multiplier)
    await this.applyGlobalImpactByWallet(normalizedAddress, decision.axis as DecisionAxis, newEra, row.name);
    
    return true;
  }

  // Wallet-based version of applyGlobalImpact
  private async applyGlobalImpactByWallet(
    excludeWalletAddress: string,
    axis: DecisionAxis,
    actorEra: EraType,
    actorName: string
  ): Promise<void> {
    // Get all other civilizations
    const allCivs = await db.select().from(civilizations);
    const otherCivs = allCivs.filter(c => c.walletAddress !== excludeWalletAddress);
    
    if (otherCivs.length === 0) return;

    // Get world state for conflict modifier
    const worldState = await this.getWorldState();
    const conflictModifier = 1 + (worldState.globalConflict / 200);
    
    const actorEraLevel = getEraLevel(actorEra);
    const targetStat = axisImpactMap[axis];
    
    for (const otherCiv of otherCivs) {
      const otherEraLevel = getEraLevel(otherCiv.era as EraType);
      const eraDifference = Math.max(0, actorEraLevel - otherEraLevel);
      const eraMultiplier = 1 + (eraDifference * 0.2);
      
      const baseImpact = -(1 + Math.floor(Math.random() * 3));
      const finalImpact = Math.round(baseImpact * eraMultiplier * conflictModifier);
      
      const currentStats = otherCiv.stats as Civilization["stats"];
      const newStats = { ...currentStats };
      newStats[targetStat] = Math.max(0, Math.min(100, newStats[targetStat] + finalImpact));
      
      const events = [...(otherCiv.events as GameEvent[])];
      const impactEvent: GameEvent = {
        id: `event-${randomUUID().slice(0, 8)}`,
        type: "global",
        title: this.getImpactEventTitle(axis, actorName),
        description: this.getImpactEventDescription(axis, actorName, Math.abs(finalImpact), targetStat),
        timestamp: Date.now(),
        effects: { [targetStat]: finalImpact },
      };
      events.push(impactEvent);
      
      await db.update(civilizations).set({
        stats: newStats,
        events: events.slice(-10),
      }).where(eq(civilizations.id, otherCiv.id));
    }
  }

  async speedUpByWallet(walletAddress: string, txHash: string): Promise<boolean> {
    const normalizedAddress = walletAddress.toLowerCase();
    const [row] = await db.select().from(civilizations).where(eq(civilizations.walletAddress, normalizedAddress));
    if (!row) return false;

    const civ: Civilization = {
      id: row.id,
      name: row.name,
      stats: row.stats,
      era: row.era as EraType,
      traits: row.traits as TraitType[],
      flags: row.flags as FlagType[],
      decisionHistory: row.decisionHistory as DecisionRecord[],
      lastDecisionTime: null,
      createdAt: row.createdAt,
    };

    const worldState = await this.getWorldState();
    const newDecision = await generateDecision(civ, worldState);

    await db.update(civilizations).set({
      currentDecision: newDecision,
      lastDecisionTime: null,
    }).where(eq(civilizations.walletAddress, normalizedAddress));

    return true;
  }

  async getWorldState(): Promise<WorldState> {
    await this.ensureWorldState();
    const [row] = await db.select().from(worldStateTable).where(eq(worldStateTable.id, 1));
    return {
      globalTrust: row!.globalTrust,
      globalConflict: row!.globalConflict,
      globalInnovation: row!.globalInnovation,
      globalCentralization: row!.globalCentralization,
      currentEra: row!.currentEra as EraType,
      activeGlobalEvents: row!.activeGlobalEvents as GameEvent[],
      totalCivilizations: row!.totalCivilizations,
      lastUpdate: row!.lastUpdate,
      previousTrust: row!.previousTrust ?? row!.globalTrust,
      previousConflict: row!.previousConflict ?? row!.globalConflict,
      previousInnovation: row!.previousInnovation ?? row!.globalInnovation,
      previousCentralization: row!.previousCentralization ?? row!.globalCentralization,
      lastSnapshotTime: row!.lastSnapshotTime ?? row!.lastUpdate,
    };
  }

  async resetGame(sessionId: string): Promise<void> {
    await db.delete(civilizations).where(eq(civilizations.sessionId, sessionId));
    await this.updateWorldState();
  }

  async resetGameByWallet(walletAddress: string): Promise<void> {
    await db.delete(civilizations).where(eq(civilizations.walletAddress, walletAddress.toLowerCase()));
    await this.updateWorldState();
  }

  async getGameState(sessionId: string): Promise<GameState> {
    await this.ensureWorldState();
    const civ = await this.getCivilization(sessionId);
    const worldState = await this.getWorldState();

    if (!civ) {
      return {
        civilization: null,
        currentDecision: null,
        recentEvents: [],
        worldState,
        canMakeDecision: false,
        nextDecisionTime: null,
      };
    }

    const [row] = await db.select().from(civilizations).where(eq(civilizations.sessionId, sessionId));
    let decision = row?.currentDecision as Decision | null;
    const events = (row?.events || []) as GameEvent[];

    const currentWindow = getCurrentDecisionWindow();
    const lastDecisionWindow = civ.lastDecisionTime ? Math.floor(civ.lastDecisionTime / DECISION_INTERVAL) : -1;
    let canMakeDecision = lastDecisionWindow < currentWindow;

    if (canMakeDecision && !decision) {
      decision = await generateDecision(civ, worldState);
      await db.update(civilizations).set({ currentDecision: decision }).where(eq(civilizations.sessionId, sessionId));
    }

    if (decision && canMakeDecision) {
      const decisionWindow = Math.floor(decision.timestamp / DECISION_INTERVAL);
      if (decisionWindow < currentWindow) {
        decision = await generateDecision(civ, worldState);
        await db.update(civilizations).set({ currentDecision: decision }).where(eq(civilizations.sessionId, sessionId));
      }
    }

    return {
      civilization: civ,
      currentDecision: canMakeDecision ? decision : null,
      recentEvents: events,
      worldState,
      canMakeDecision,
      nextDecisionTime: getNextDecisionWindowStart(),
    };
  }

  async getGameStateByWallet(walletAddress: string): Promise<GameState> {
    await this.ensureWorldState();
    const normalizedAddress = walletAddress.toLowerCase();
    const civ = await this.getCivilizationByWallet(normalizedAddress);
    const worldState = await this.getWorldState();

    if (!civ) {
      return {
        civilization: null,
        currentDecision: null,
        recentEvents: [],
        worldState,
        canMakeDecision: false,
        nextDecisionTime: null,
      };
    }

    const [row] = await db.select().from(civilizations).where(eq(civilizations.walletAddress, normalizedAddress));
    let decision = row?.currentDecision as Decision | null;
    const events = (row?.events || []) as GameEvent[];

    const currentWindow = getCurrentDecisionWindow();
    const lastDecisionWindow = civ.lastDecisionTime ? Math.floor(civ.lastDecisionTime / DECISION_INTERVAL) : -1;
    let canMakeDecision = lastDecisionWindow < currentWindow;

    if (canMakeDecision && !decision) {
      decision = await generateDecision(civ, worldState);
      await db.update(civilizations).set({ currentDecision: decision }).where(eq(civilizations.walletAddress, normalizedAddress));
    }

    if (decision && canMakeDecision) {
      const decisionWindow = Math.floor(decision.timestamp / DECISION_INTERVAL);
      if (decisionWindow < currentWindow) {
        decision = await generateDecision(civ, worldState);
        await db.update(civilizations).set({ currentDecision: decision }).where(eq(civilizations.walletAddress, normalizedAddress));
      }
    }

    return {
      civilization: civ,
      currentDecision: canMakeDecision ? decision : null,
      recentEvents: events,
      worldState,
      canMakeDecision,
      nextDecisionTime: getNextDecisionWindowStart(),
    };
  }

  async getAllCivilizations(): Promise<PublicCivilization[]> {
    const allCivs = await db.select().from(civilizations);
    return allCivs.map((civ) => ({
      id: civ.id,
      name: civ.name,
      motto: civ.motto || undefined,
      era: civ.era as EraType,
      traits: civ.traits as TraitType[],
      decisionsCount: (civ.decisionHistory as DecisionRecord[]).length,
      createdAt: civ.createdAt,
    }));
  }

  async isTxHashUsed(txHash: string): Promise<boolean> {
    const [existing] = await db.select().from(usedTransactions).where(eq(usedTransactions.txHash, txHash.toLowerCase()));
    return !!existing;
  }

  async markTxHashUsed(txHash: string, sessionId: string, type: 'decision' | 'speedup'): Promise<void> {
    await db.insert(usedTransactions).values({
      txHash: txHash.toLowerCase(),
      sessionId,
      type,
      createdAt: Date.now(),
    }).onConflictDoNothing();
  }
}

export const storage = new DatabaseStorage();
