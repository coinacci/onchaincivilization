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

// Decision templates now use translation keys (e.g., "decisions.knowledge.scholarsDilemma")
// The client will translate these keys based on the user's selected language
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

export interface IStorage {
  // Civilization
  getCivilization(sessionId: string): Promise<Civilization | undefined>;
  createCivilization(sessionId: string, data: InsertCivilization): Promise<Civilization>;
  updateCivilization(sessionId: string, civ: Partial<Civilization>): Promise<Civilization | undefined>;
  
  // Game state
  getGameState(sessionId: string): Promise<GameState>;
  resetGame(sessionId: string): Promise<void>;
  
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
        knowledge: 20,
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

  async resetGame(sessionId: string): Promise<void> {
    this.civilizations.delete(sessionId);
    this.decisions.delete(sessionId);
    this.events.delete(sessionId);
    this.updateWorldState();
  }

  // Decision windows are 6 hours each, starting from midnight UTC
  // Window 0: 00:00-06:00, Window 1: 06:00-12:00, Window 2: 12:00-18:00, Window 3: 18:00-24:00
  private DECISION_INTERVAL = 6 * 60 * 60 * 1000; // 6 hours in ms

  private getCurrentDecisionWindow(): number {
    const now = Date.now();
    // Calculate window number since epoch (absolute window number)
    return Math.floor(now / this.DECISION_INTERVAL);
  }

  private getNextDecisionWindowStart(): number {
    const currentWindow = this.getCurrentDecisionWindow();
    return (currentWindow + 1) * this.DECISION_INTERVAL;
  }

  async getGameState(sessionId: string): Promise<GameState> {
    const civ = this.civilizations.get(sessionId) || null;
    let decision = civ ? this.decisions.get(sessionId) || null : null;
    const events = this.events.get(sessionId) || [];

    const currentWindow = this.getCurrentDecisionWindow();
    
    // Check if civilzation can make a decision in the current window
    let canMakeDecision = false;
    
    if (civ) {
      // Get the window number of the last decision (if any)
      const lastDecisionWindow = civ.lastDecisionTime 
        ? Math.floor(civ.lastDecisionTime / this.DECISION_INTERVAL)
        : -1; // Never made a decision
      
      // Can make decision if:
      // 1. Never made a decision before, OR
      // 2. Last decision was in a previous window (not current window)
      canMakeDecision = lastDecisionWindow < currentWindow;
      
      // If can make decision but no decision exists, generate one
      if (canMakeDecision && !decision) {
        decision = this.generateDecision(civ);
        this.decisions.set(sessionId, decision);
      }
      
      // If the stored decision is from a previous window, generate a new one
      // This handles the case where user missed previous decisions
      if (decision && decision.timestamp) {
        const decisionWindow = Math.floor(decision.timestamp / this.DECISION_INTERVAL);
        if (decisionWindow < currentWindow && canMakeDecision) {
          // Generate new decision for current window - old one is lost
          decision = this.generateDecision(civ);
          this.decisions.set(sessionId, decision);
        }
      }
    }

    // Next decision time is the start of the next window
    const nextDecisionTime = this.getNextDecisionWindowStart();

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
