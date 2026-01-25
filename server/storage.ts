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

// Decision generation helpers
function generateDecisionId(): string {
  return `decision-${randomUUID().slice(0, 8)}`;
}

function generateOptionId(): string {
  return `option-${randomUUID().slice(0, 8)}`;
}

// Decision templates now use translation keys
const decisionTemplates: Record<DecisionAxis, Array<Omit<Decision, "id" | "timestamp">>> = {
  knowledge: [
    {
      title: "decisions.knowledge.scholarsDilemma.title",
      description: "decisions.knowledge.scholarsDilemma.description",
      axis: "knowledge",
      options: [
        {
          id: "",
          text: "decisions.knowledge.scholarsDilemma.option1.text",
          shortTermEffect: "decisions.knowledge.scholarsDilemma.option1.effect",
          longTermHint: "decisions.knowledge.scholarsDilemma.option1.hint",
          statChanges: { knowledge: 5, prosperity: -3 },
          traitInfluence: "rational",
        },
        {
          id: "",
          text: "decisions.knowledge.scholarsDilemma.option2.text",
          shortTermEffect: "decisions.knowledge.scholarsDilemma.option2.effect",
          longTermHint: "decisions.knowledge.scholarsDilemma.option2.hint",
          statChanges: { prosperity: 3, knowledge: 2 },
          traitInfluence: "traditional",
        },
      ],
    },
    {
      title: "decisions.knowledge.foreignTexts.title",
      description: "decisions.knowledge.foreignTexts.description",
      axis: "knowledge",
      options: [
        {
          id: "",
          text: "decisions.knowledge.foreignTexts.option1.text",
          shortTermEffect: "decisions.knowledge.foreignTexts.option1.effect",
          longTermHint: "decisions.knowledge.foreignTexts.option1.hint",
          statChanges: { knowledge: 8, stability: -5 },
          traitInfluence: "innovative",
          flagInfluence: "fragile_unity",
        },
        {
          id: "",
          text: "decisions.knowledge.foreignTexts.option2.text",
          shortTermEffect: "decisions.knowledge.foreignTexts.option2.effect",
          longTermHint: "decisions.knowledge.foreignTexts.option2.hint",
          statChanges: { knowledge: 4, stability: 2 },
          traitInfluence: "diplomatic",
          flagInfluence: "centralized_power",
        },
      ],
    },
  ],
  trade: [
    {
      title: "decisions.trade.merchantProposal.title",
      description: "decisions.trade.merchantProposal.description",
      axis: "trade",
      options: [
        {
          id: "",
          text: "decisions.trade.merchantProposal.option1.text",
          shortTermEffect: "decisions.trade.merchantProposal.option1.effect",
          longTermHint: "decisions.trade.merchantProposal.option1.hint",
          statChanges: { prosperity: 8, stability: -4 },
          traitInfluence: "mercantile",
          flagInfluence: "decentralized",
        },
        {
          id: "",
          text: "decisions.trade.merchantProposal.option2.text",
          shortTermEffect: "decisions.trade.merchantProposal.option2.effect",
          longTermHint: "decisions.trade.merchantProposal.option2.hint",
          statChanges: { stability: 4, prosperity: -2 },
          traitInfluence: "elitist",
          flagInfluence: "centralized_power",
        },
      ],
    },
    {
      title: "decisions.trade.distantMarkets.title",
      description: "decisions.trade.distantMarkets.description",
      axis: "trade",
      options: [
        {
          id: "",
          text: "decisions.trade.distantMarkets.option1.text",
          shortTermEffect: "decisions.trade.distantMarkets.option1.effect",
          longTermHint: "decisions.trade.distantMarkets.option1.hint",
          statChanges: { influence: 2, prosperity: Math.random() > 0.5 ? 15 : -10 },
          traitInfluence: "innovative",
          flagInfluence: "expansionist",
        },
        {
          id: "",
          text: "decisions.trade.distantMarkets.option2.text",
          shortTermEffect: "decisions.trade.distantMarkets.option2.effect",
          longTermHint: "decisions.trade.distantMarkets.option2.hint",
          statChanges: { stability: 3, prosperity: 2 },
          traitInfluence: "traditional",
          flagInfluence: "decentralized",
        },
      ],
    },
  ],
  power: [
    {
      title: "decisions.power.borderDispute.title",
      description: "decisions.power.borderDispute.description",
      axis: "power",
      options: [
        {
          id: "",
          text: "decisions.power.borderDispute.option1.text",
          shortTermEffect: "decisions.power.borderDispute.option1.effect",
          longTermHint: "decisions.power.borderDispute.option1.hint",
          statChanges: { influence: 10, stability: -8, prosperity: -5 },
          traitInfluence: "brutal",
          flagInfluence: "expansionist",
        },
        {
          id: "",
          text: "decisions.power.borderDispute.option2.text",
          shortTermEffect: "decisions.power.borderDispute.option2.effect",
          longTermHint: "decisions.power.borderDispute.option2.hint",
          statChanges: { influence: 5, stability: 3 },
          traitInfluence: "diplomatic",
        },
      ],
    },
    {
      title: "decisions.power.generalAmbition.title",
      description: "decisions.power.generalAmbition.description",
      axis: "power",
      options: [
        {
          id: "",
          text: "decisions.power.generalAmbition.option1.text",
          shortTermEffect: "decisions.power.generalAmbition.option1.effect",
          longTermHint: "decisions.power.generalAmbition.option1.hint",
          statChanges: { influence: 4, stability: 2 },
          traitInfluence: "diplomatic",
          flagInfluence: "centralized_power",
        },
        {
          id: "",
          text: "decisions.power.generalAmbition.option2.text",
          shortTermEffect: "decisions.power.generalAmbition.option2.effect",
          longTermHint: "decisions.power.generalAmbition.option2.hint",
          statChanges: { influence: -6, stability: 5 },
          traitInfluence: "elitist",
          flagInfluence: "low_trust",
        },
      ],
    },
  ],
  culture: [
    {
      title: "decisions.culture.festivalQuestion.title",
      description: "decisions.culture.festivalQuestion.description",
      axis: "culture",
      options: [
        {
          id: "",
          text: "decisions.culture.festivalQuestion.option1.text",
          shortTermEffect: "decisions.culture.festivalQuestion.option1.effect",
          longTermHint: "decisions.culture.festivalQuestion.option1.hint",
          statChanges: { knowledge: 4, stability: -3 },
          traitInfluence: "innovative",
          flagInfluence: "fragile_unity",
        },
        {
          id: "",
          text: "decisions.culture.festivalQuestion.option2.text",
          shortTermEffect: "decisions.culture.festivalQuestion.option2.effect",
          longTermHint: "decisions.culture.festivalQuestion.option2.hint",
          statChanges: { stability: 5, knowledge: -2 },
          traitInfluence: "traditional",
        },
      ],
    },
    {
      title: "decisions.culture.foreignArtists.title",
      description: "decisions.culture.foreignArtists.description",
      axis: "culture",
      options: [
        {
          id: "",
          text: "decisions.culture.foreignArtists.option1.text",
          shortTermEffect: "decisions.culture.foreignArtists.option1.effect",
          longTermHint: "decisions.culture.foreignArtists.option1.hint",
          statChanges: { influence: 6, knowledge: 3, stability: -4 },
          traitInfluence: "innovative",
          flagInfluence: "cosmopolitan",
        },
        {
          id: "",
          text: "decisions.culture.foreignArtists.option2.text",
          shortTermEffect: "decisions.culture.foreignArtists.option2.effect",
          longTermHint: "decisions.culture.foreignArtists.option2.hint",
          statChanges: { stability: 4, influence: -3 },
          traitInfluence: "traditional",
          flagInfluence: "isolationist",
        },
      ],
    },
  ],
};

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
  createCivilization(sessionId: string, data: InsertCivilization): Promise<Civilization>;
  updateCivilization(sessionId: string, civ: Partial<Civilization>): Promise<Civilization | undefined>;
  getGameState(sessionId: string): Promise<GameState>;
  resetGame(sessionId: string): Promise<void>;
  getCurrentDecision(sessionId: string): Promise<Decision | null>;
  makeDecision(sessionId: string, optionId: string, txHash?: string): Promise<boolean>;
  speedUp(sessionId: string, txHash: string): Promise<boolean>;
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

function generateDecision(civ: Civilization): Decision {
  const axis = decisionAxes[Math.floor(Math.random() * decisionAxes.length)];
  const templates = decisionTemplates[axis];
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

    // Get current world state to check for global events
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

    await db.update(worldStateTable).set({
      globalInnovation,
      globalTrust,
      globalConflict,
      globalCentralization: 50,
      currentEra,
      activeGlobalEvents,
      totalCivilizations: count,
      lastUpdate: Date.now(),
    }).where(eq(worldStateTable.id, 1));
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

  async createCivilization(sessionId: string, data: InsertCivilization): Promise<Civilization> {
    await this.ensureWorldState();

    const id = randomUUID();
    const now = Date.now();
    const stats = { stability: 50, influence: 50, knowledge: 20, prosperity: 50 };
    const decision = generateDecision({ id, name: data.name, stats, era: "nomadic", traits: [], flags: [], decisionHistory: [], lastDecisionTime: null, createdAt: now });

    await db.insert(civilizations).values({
      id,
      sessionId,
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

  async getCurrentDecision(sessionId: string): Promise<Decision | null> {
    const [row] = await db.select().from(civilizations).where(eq(civilizations.sessionId, sessionId));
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

    let newEra: EraType = row.era as EraType;
    if (newStats.knowledge >= 80) newEra = "digital_nation";
    else if (newStats.knowledge >= 70) newEra = "industrial";
    else if (newStats.knowledge >= 60) newEra = "empire";
    else if (newStats.knowledge >= 45) newEra = "kingdom";
    else if (newStats.knowledge >= 30) newEra = "city_state";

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
    const events = [...(row.events as GameEvent[])];
    if (event) events.push(event);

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

    const newDecision = generateDecision(civ);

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
    return true;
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

    const newDecision = generateDecision(civ);

    await db.update(civilizations).set({
      currentDecision: newDecision,
      lastDecisionTime: null,
    }).where(eq(civilizations.sessionId, sessionId));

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
    };
  }

  async resetGame(sessionId: string): Promise<void> {
    await db.delete(civilizations).where(eq(civilizations.sessionId, sessionId));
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
      decision = generateDecision(civ);
      await db.update(civilizations).set({ currentDecision: decision }).where(eq(civilizations.sessionId, sessionId));
    }

    if (decision && canMakeDecision) {
      const decisionWindow = Math.floor(decision.timestamp / DECISION_INTERVAL);
      if (decisionWindow < currentWindow) {
        decision = generateDecision(civ);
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
