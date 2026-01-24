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
} from "@shared/schema";
import { randomUUID } from "crypto";

// Decision generation helpers
function generateDecisionId(): string {
  return `decision-${randomUUID().slice(0, 8)}`;
}

function generateOptionId(): string {
  return `option-${randomUUID().slice(0, 8)}`;
}

// Sample decisions for each axis
const decisionTemplates: Record<DecisionAxis, Array<Omit<Decision, "id" | "timestamp">>> = {
  knowledge: [
    {
      title: "The Scholar's Dilemma",
      description: "Your kingdom's brightest minds propose two paths of research. Resources are limited - which path will lead to enlightenment?",
      axis: "knowledge",
      options: [
        {
          id: "",
          text: "Fund theoretical research into natural philosophy",
          shortTermEffect: "+5 Knowledge, -3 Prosperity",
          longTermHint: "May unlock future innovations... or lead nowhere",
          statChanges: { knowledge: 5, prosperity: -3 },
          traitInfluence: "rational",
        },
        {
          id: "",
          text: "Focus on practical applications for agriculture",
          shortTermEffect: "+3 Prosperity, +2 Knowledge",
          longTermHint: "Immediate gains, but at what cost to progress?",
          statChanges: { prosperity: 3, knowledge: 2 },
          traitInfluence: "traditional",
        },
      ],
    },
    {
      title: "Foreign Texts Discovered",
      description: "Traders bring ancient manuscripts from distant lands. Their content challenges established beliefs.",
      axis: "knowledge",
      options: [
        {
          id: "",
          text: "Embrace the new knowledge openly",
          shortTermEffect: "+8 Knowledge, -5 Stability",
          longTermHint: "Progress often comes with growing pains",
          statChanges: { knowledge: 8, stability: -5 },
          traitInfluence: "innovative",
          flagInfluence: "fragile_unity",
        },
        {
          id: "",
          text: "Study secretly while maintaining traditions publicly",
          shortTermEffect: "+4 Knowledge, +2 Stability",
          longTermHint: "Hidden knowledge breeds hidden powers",
          statChanges: { knowledge: 4, stability: 2 },
          traitInfluence: "diplomatic",
          flagInfluence: "centralized_power",
        },
      ],
    },
  ],
  trade: [
    {
      title: "The Merchant's Proposal",
      description: "A wealthy merchant guild offers exclusive trade rights in exchange for political influence.",
      axis: "trade",
      options: [
        {
          id: "",
          text: "Accept the deal for immediate wealth",
          shortTermEffect: "+8 Prosperity, -4 Stability",
          longTermHint: "Gold speaks, but who controls the voice?",
          statChanges: { prosperity: 8, stability: -4 },
          traitInfluence: "mercantile",
          flagInfluence: "decentralized",
        },
        {
          id: "",
          text: "Reject and maintain state control of trade",
          shortTermEffect: "+4 Stability, -2 Prosperity",
          longTermHint: "Control has its own currency",
          statChanges: { stability: 4, prosperity: -2 },
          traitInfluence: "elitist",
          flagInfluence: "centralized_power",
        },
      ],
    },
    {
      title: "The Distant Markets",
      description: "Explorers report rich trade opportunities across treacherous waters. The venture is risky but potentially lucrative.",
      axis: "trade",
      options: [
        {
          id: "",
          text: "Fund the expedition with state resources",
          shortTermEffect: "+2 Influence, Risk of -10 Prosperity or +15 Prosperity",
          longTermHint: "Fortune favors the bold... sometimes",
          statChanges: { influence: 2, prosperity: Math.random() > 0.5 ? 15 : -10 },
          traitInfluence: "innovative",
          flagInfluence: "expansionist",
        },
        {
          id: "",
          text: "Let private merchants bear the risk",
          shortTermEffect: "+3 Stability, potential +5 Prosperity later",
          longTermHint: "Safe paths rarely lead to greatness",
          statChanges: { stability: 3, prosperity: 2 },
          traitInfluence: "traditional",
          flagInfluence: "decentralized",
        },
      ],
    },
  ],
  power: [
    {
      title: "The Border Dispute",
      description: "A neighboring territory disputes your border claims. Their army is smaller, but allies are watching.",
      axis: "power",
      options: [
        {
          id: "",
          text: "March with overwhelming force",
          shortTermEffect: "+10 Influence, -8 Stability, -5 Prosperity",
          longTermHint: "Victory writes history, but at what cost?",
          statChanges: { influence: 10, stability: -8, prosperity: -5 },
          traitInfluence: "brutal",
          flagInfluence: "expansionist",
        },
        {
          id: "",
          text: "Negotiate from a position of strength",
          shortTermEffect: "+5 Influence, +3 Stability",
          longTermHint: "Diplomacy is war by other means",
          statChanges: { influence: 5, stability: 3 },
          traitInfluence: "diplomatic",
        },
      ],
    },
    {
      title: "The General's Ambition",
      description: "Your most successful general grows popular with the troops. His loyalty is... uncertain.",
      axis: "power",
      options: [
        {
          id: "",
          text: "Promote him to a position of honor - and surveillance",
          shortTermEffect: "+4 Influence, +2 Stability",
          longTermHint: "Keep friends close, but rivals closer",
          statChanges: { influence: 4, stability: 2 },
          traitInfluence: "diplomatic",
          flagInfluence: "centralized_power",
        },
        {
          id: "",
          text: "Strip him of command before he becomes a threat",
          shortTermEffect: "-6 Influence, +5 Stability",
          longTermHint: "Paranoia is just another word for foresight",
          statChanges: { influence: -6, stability: 5 },
          traitInfluence: "elitist",
          flagInfluence: "low_trust",
        },
      ],
    },
  ],
  culture: [
    {
      title: "The Festival Question",
      description: "The ancient harvest festival approaches. Some call for modernization, others for preservation of traditions.",
      axis: "culture",
      options: [
        {
          id: "",
          text: "Modernize the celebrations to appeal to youth",
          shortTermEffect: "+4 Knowledge, -3 Stability",
          longTermHint: "Change is the only constant... for better or worse",
          statChanges: { knowledge: 4, stability: -3 },
          traitInfluence: "innovative",
          flagInfluence: "fragile_unity",
        },
        {
          id: "",
          text: "Preserve ancient traditions strictly",
          shortTermEffect: "+5 Stability, -2 Knowledge",
          longTermHint: "The old ways have their own wisdom",
          statChanges: { stability: 5, knowledge: -2 },
          traitInfluence: "traditional",
        },
      ],
    },
    {
      title: "The Foreign Artists",
      description: "Renowned artists from a rival civilization seek sanctuary in your lands. Their work challenges local sensibilities.",
      axis: "culture",
      options: [
        {
          id: "",
          text: "Welcome them and their controversial art",
          shortTermEffect: "+6 Influence, +3 Knowledge, -4 Stability",
          longTermHint: "Art is the mirror of society... not everyone likes what they see",
          statChanges: { influence: 6, knowledge: 3, stability: -4 },
          traitInfluence: "innovative",
          flagInfluence: "cosmopolitan",
        },
        {
          id: "",
          text: "Politely decline, protecting cultural purity",
          shortTermEffect: "+4 Stability, -3 Influence",
          longTermHint: "Walls protect, but also isolate",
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

export interface IStorage {
  // Civilization
  getCivilization(sessionId: string): Promise<Civilization | undefined>;
  createCivilization(sessionId: string, data: InsertCivilization): Promise<Civilization>;
  updateCivilization(sessionId: string, civ: Partial<Civilization>): Promise<Civilization | undefined>;
  
  // Game state
  getGameState(sessionId: string): Promise<GameState>;
  
  // Decisions
  getCurrentDecision(sessionId: string): Promise<Decision | null>;
  makeDecision(sessionId: string, optionId: string): Promise<boolean>;
  
  // World state
  getWorldState(): Promise<WorldState>;
}

export class MemStorage implements IStorage {
  private civilizations: Map<string, Civilization>;
  private decisions: Map<string, Decision>;
  private events: Map<string, GameEvent[]>;
  private worldState: WorldState;

  constructor() {
    this.civilizations = new Map();
    this.decisions = new Map();
    this.events = new Map();
    this.worldState = {
      globalTrust: 50,
      globalConflict: 30,
      globalInnovation: 40,
      globalCentralization: 45,
      currentEra: "nomadic",
      activeGlobalEvents: [],
      totalCivilizations: 0,
      lastUpdate: Date.now(),
    };
  }

  private generateDecision(civ: Civilization): Decision {
    // Pick a random axis
    const axis = decisionAxes[Math.floor(Math.random() * decisionAxes.length)];
    const templates = decisionTemplates[axis];
    const template = templates[Math.floor(Math.random() * templates.length)];

    const decision: Decision = {
      ...template,
      id: generateDecisionId(),
      timestamp: Date.now(),
      options: template.options.map((opt) => ({
        ...opt,
        id: generateOptionId(),
      })),
    };

    return decision;
  }

  private generateEvent(civ: Civilization): GameEvent | null {
    // 30% chance of generating an event
    if (Math.random() > 0.3) return null;

    const template = personalEventTemplates[Math.floor(Math.random() * personalEventTemplates.length)];
    return {
      ...template,
      id: `event-${randomUUID().slice(0, 8)}`,
      timestamp: Date.now(),
    };
  }

  private updateWorldState() {
    this.worldState.totalCivilizations = this.civilizations.size;
    this.worldState.lastUpdate = Date.now();

    // Calculate global trends based on all civilizations
    let totalKnowledge = 0;
    let totalStability = 0;
    let totalProsperity = 0;
    let totalInfluence = 0;
    let count = 0;

    const civs = Array.from(this.civilizations.values());
    for (const civ of civs) {
      totalKnowledge += civ.stats.knowledge;
      totalStability += civ.stats.stability;
      totalProsperity += civ.stats.prosperity;
      totalInfluence += civ.stats.influence;
      count++;
    }

    if (count > 0) {
      this.worldState.globalInnovation = Math.round(totalKnowledge / count);
      this.worldState.globalTrust = Math.round((totalStability + totalProsperity) / (2 * count));
      this.worldState.globalConflict = Math.max(0, 100 - Math.round((totalStability + totalInfluence) / (2 * count)));
      this.worldState.globalCentralization = 50; // Could be more complex
    }

    // Check for global events
    if (this.worldState.globalInnovation > 70 && this.worldState.activeGlobalEvents.length === 0) {
      const event = {
        ...globalEventTemplates[0],
        id: `global-${randomUUID().slice(0, 8)}`,
        timestamp: Date.now(),
      };
      this.worldState.activeGlobalEvents.push(event);
    }

    // Update global era based on average innovation
    if (this.worldState.globalInnovation > 80) {
      this.worldState.currentEra = "digital_nation";
    } else if (this.worldState.globalInnovation > 70) {
      this.worldState.currentEra = "industrial";
    } else if (this.worldState.globalInnovation > 60) {
      this.worldState.currentEra = "empire";
    } else if (this.worldState.globalInnovation > 45) {
      this.worldState.currentEra = "kingdom";
    } else if (this.worldState.globalInnovation > 30) {
      this.worldState.currentEra = "city_state";
    } else {
      this.worldState.currentEra = "nomadic";
    }
  }

  async getCivilization(sessionId: string): Promise<Civilization | undefined> {
    return this.civilizations.get(sessionId);
  }

  async createCivilization(sessionId: string, data: InsertCivilization): Promise<Civilization> {
    const civ: Civilization = {
      id: randomUUID(),
      name: data.name,
      motto: data.motto,
      stats: {
        stability: 50,
        influence: 50,
        knowledge: 50,
        prosperity: 50,
      },
      era: "nomadic",
      traits: [],
      flags: [],
      decisionHistory: [],
      lastDecisionTime: null,
      createdAt: Date.now(),
    };

    this.civilizations.set(sessionId, civ);
    this.events.set(sessionId, []);
    
    // Generate first decision
    const decision = this.generateDecision(civ);
    this.decisions.set(sessionId, decision);

    this.updateWorldState();

    return civ;
  }

  async updateCivilization(sessionId: string, updates: Partial<Civilization>): Promise<Civilization | undefined> {
    const civ = this.civilizations.get(sessionId);
    if (!civ) return undefined;

    const updated = { ...civ, ...updates };
    this.civilizations.set(sessionId, updated);
    this.updateWorldState();
    return updated;
  }

  async getCurrentDecision(sessionId: string): Promise<Decision | null> {
    return this.decisions.get(sessionId) || null;
  }

  async makeDecision(sessionId: string, optionId: string): Promise<boolean> {
    const civ = this.civilizations.get(sessionId);
    const decision = this.decisions.get(sessionId);

    if (!civ || !decision) return false;

    const option = decision.options.find((o) => o.id === optionId);
    if (!option) return false;

    // Apply stat changes
    const newStats = { ...civ.stats };
    if (option.statChanges.stability) {
      newStats.stability = Math.max(0, Math.min(100, newStats.stability + option.statChanges.stability));
    }
    if (option.statChanges.influence) {
      newStats.influence = Math.max(0, Math.min(100, newStats.influence + option.statChanges.influence));
    }
    if (option.statChanges.knowledge) {
      newStats.knowledge = Math.max(0, Math.min(100, newStats.knowledge + option.statChanges.knowledge));
    }
    if (option.statChanges.prosperity) {
      newStats.prosperity = Math.max(0, Math.min(100, newStats.prosperity + option.statChanges.prosperity));
    }

    // Apply trait influence
    const newTraits = [...civ.traits];
    if (option.traitInfluence && !newTraits.includes(option.traitInfluence)) {
      if (newTraits.length < 3) {
        newTraits.push(option.traitInfluence);
      }
    }

    // Apply flag influence
    const newFlags = [...civ.flags];
    if (option.flagInfluence && !newFlags.includes(option.flagInfluence)) {
      if (newFlags.length < 3) {
        newFlags.push(option.flagInfluence);
      }
    }

    // Determine era based on knowledge level
    let newEra: EraType = civ.era;
    if (newStats.knowledge >= 80) {
      newEra = "digital_nation";
    } else if (newStats.knowledge >= 70) {
      newEra = "industrial";
    } else if (newStats.knowledge >= 60) {
      newEra = "empire";
    } else if (newStats.knowledge >= 45) {
      newEra = "kingdom";
    } else if (newStats.knowledge >= 30) {
      newEra = "city_state";
    }

    // Record the decision
    const record: DecisionRecord = {
      decisionId: decision.id,
      optionId: option.id,
      title: decision.title,
      optionText: option.text,
      axis: decision.axis,
      timestamp: Date.now(),
    };

    // Update civilization
    const updatedCiv: Civilization = {
      ...civ,
      stats: newStats,
      traits: newTraits,
      flags: newFlags,
      era: newEra,
      decisionHistory: [...civ.decisionHistory, record],
      lastDecisionTime: Date.now(),
    };

    this.civilizations.set(sessionId, updatedCiv);

    // Generate possible event
    const event = this.generateEvent(updatedCiv);
    if (event) {
      const events = this.events.get(sessionId) || [];
      events.push(event);
      this.events.set(sessionId, events.slice(-10)); // Keep last 10
    }

    // Generate new decision
    const newDecision = this.generateDecision(updatedCiv);
    this.decisions.set(sessionId, newDecision);

    this.updateWorldState();

    return true;
  }

  async getWorldState(): Promise<WorldState> {
    return this.worldState;
  }

  async getGameState(sessionId: string): Promise<GameState> {
    const civ = this.civilizations.get(sessionId) || null;
    const decision = civ ? this.decisions.get(sessionId) || null : null;
    const events = this.events.get(sessionId) || [];

    // For MVP, allow decisions every 10 seconds (in production: 6 hours)
    const DECISION_COOLDOWN = 10 * 1000; // 10 seconds for testing
    // const DECISION_COOLDOWN = 6 * 60 * 60 * 1000; // 6 hours for production

    const canMakeDecision = civ
      ? !civ.lastDecisionTime || Date.now() - civ.lastDecisionTime >= DECISION_COOLDOWN
      : false;

    const nextDecisionTime = civ?.lastDecisionTime
      ? civ.lastDecisionTime + DECISION_COOLDOWN
      : null;

    return {
      civilization: civ,
      currentDecision: canMakeDecision ? decision : null,
      recentEvents: events,
      worldState: this.worldState,
      canMakeDecision,
      nextDecisionTime,
    };
  }
}

export const storage = new MemStorage();
