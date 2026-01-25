import { type Decision, type DecisionAxis, type EraType } from "@shared/schema";

export type DecisionTemplate = Omit<Decision, "id" | "timestamp">;

export const eraDecisionTemplates: Record<EraType, Record<DecisionAxis, DecisionTemplate[]>> = {
  nomadic: {
    knowledge: [
      {
        title: "decisions.nomadic.knowledge.oralTraditions.title",
        description: "decisions.nomadic.knowledge.oralTraditions.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.nomadic.knowledge.oralTraditions.option1.text",
            shortTermEffect: "decisions.nomadic.knowledge.oralTraditions.option1.effect",
            longTermHint: "decisions.nomadic.knowledge.oralTraditions.option1.hint",
            statChanges: { knowledge: 4, stability: 2 },
            traitInfluence: "traditional",
          },
          {
            id: "",
            text: "decisions.nomadic.knowledge.oralTraditions.option2.text",
            shortTermEffect: "decisions.nomadic.knowledge.oralTraditions.option2.effect",
            longTermHint: "decisions.nomadic.knowledge.oralTraditions.option2.hint",
            statChanges: { knowledge: 6, stability: -3 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
        ],
      },
      {
        title: "decisions.nomadic.knowledge.starReading.title",
        description: "decisions.nomadic.knowledge.starReading.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.nomadic.knowledge.starReading.option1.text",
            shortTermEffect: "decisions.nomadic.knowledge.starReading.option1.effect",
            longTermHint: "decisions.nomadic.knowledge.starReading.option1.hint",
            statChanges: { knowledge: 5, influence: 2 },
            traitInfluence: "rational",
          },
          {
            id: "",
            text: "decisions.nomadic.knowledge.starReading.option2.text",
            shortTermEffect: "decisions.nomadic.knowledge.starReading.option2.effect",
            longTermHint: "decisions.nomadic.knowledge.starReading.option2.hint",
            statChanges: { stability: 4, prosperity: 2 },
            traitInfluence: "traditional",
          },
        ],
      },
    ],
    trade: [
      {
        title: "decisions.nomadic.trade.tribalExchange.title",
        description: "decisions.nomadic.trade.tribalExchange.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.nomadic.trade.tribalExchange.option1.text",
            shortTermEffect: "decisions.nomadic.trade.tribalExchange.option1.effect",
            longTermHint: "decisions.nomadic.trade.tribalExchange.option1.hint",
            statChanges: { prosperity: 5, influence: 3 },
            traitInfluence: "mercantile",
          },
          {
            id: "",
            text: "decisions.nomadic.trade.tribalExchange.option2.text",
            shortTermEffect: "decisions.nomadic.trade.tribalExchange.option2.effect",
            longTermHint: "decisions.nomadic.trade.tribalExchange.option2.hint",
            statChanges: { stability: 4, prosperity: -2 },
            traitInfluence: "traditional",
            flagInfluence: "isolationist",
          },
        ],
      },
      {
        title: "decisions.nomadic.trade.resourceSharing.title",
        description: "decisions.nomadic.trade.resourceSharing.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.nomadic.trade.resourceSharing.option1.text",
            shortTermEffect: "decisions.nomadic.trade.resourceSharing.option1.effect",
            longTermHint: "decisions.nomadic.trade.resourceSharing.option1.hint",
            statChanges: { stability: 5, prosperity: 3 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.nomadic.trade.resourceSharing.option2.text",
            shortTermEffect: "decisions.nomadic.trade.resourceSharing.option2.effect",
            longTermHint: "decisions.nomadic.trade.resourceSharing.option2.hint",
            statChanges: { prosperity: 6, stability: -4 },
            traitInfluence: "elitist",
            flagInfluence: "low_trust",
          },
        ],
      },
    ],
    power: [
      {
        title: "decisions.nomadic.power.chieftainChallenge.title",
        description: "decisions.nomadic.power.chieftainChallenge.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.nomadic.power.chieftainChallenge.option1.text",
            shortTermEffect: "decisions.nomadic.power.chieftainChallenge.option1.effect",
            longTermHint: "decisions.nomadic.power.chieftainChallenge.option1.hint",
            statChanges: { influence: 6, stability: -5 },
            traitInfluence: "brutal",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.nomadic.power.chieftainChallenge.option2.text",
            shortTermEffect: "decisions.nomadic.power.chieftainChallenge.option2.effect",
            longTermHint: "decisions.nomadic.power.chieftainChallenge.option2.hint",
            statChanges: { stability: 5, influence: 2 },
            traitInfluence: "diplomatic",
          },
        ],
      },
      {
        title: "decisions.nomadic.power.territoryDispute.title",
        description: "decisions.nomadic.power.territoryDispute.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.nomadic.power.territoryDispute.option1.text",
            shortTermEffect: "decisions.nomadic.power.territoryDispute.option1.effect",
            longTermHint: "decisions.nomadic.power.territoryDispute.option1.hint",
            statChanges: { influence: 8, prosperity: -4, stability: -3 },
            traitInfluence: "brutal",
            flagInfluence: "expansionist",
          },
          {
            id: "",
            text: "decisions.nomadic.power.territoryDispute.option2.text",
            shortTermEffect: "decisions.nomadic.power.territoryDispute.option2.effect",
            longTermHint: "decisions.nomadic.power.territoryDispute.option2.hint",
            statChanges: { stability: 4, knowledge: 2 },
            traitInfluence: "rational",
          },
        ],
      },
    ],
    culture: [
      {
        title: "decisions.nomadic.culture.ritualPractice.title",
        description: "decisions.nomadic.culture.ritualPractice.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.nomadic.culture.ritualPractice.option1.text",
            shortTermEffect: "decisions.nomadic.culture.ritualPractice.option1.effect",
            longTermHint: "decisions.nomadic.culture.ritualPractice.option1.hint",
            statChanges: { stability: 6, knowledge: -2 },
            traitInfluence: "traditional",
          },
          {
            id: "",
            text: "decisions.nomadic.culture.ritualPractice.option2.text",
            shortTermEffect: "decisions.nomadic.culture.ritualPractice.option2.effect",
            longTermHint: "decisions.nomadic.culture.ritualPractice.option2.hint",
            statChanges: { knowledge: 4, influence: 3, stability: -3 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
        ],
      },
      {
        title: "decisions.nomadic.culture.tribalUnity.title",
        description: "decisions.nomadic.culture.tribalUnity.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.nomadic.culture.tribalUnity.option1.text",
            shortTermEffect: "decisions.nomadic.culture.tribalUnity.option1.effect",
            longTermHint: "decisions.nomadic.culture.tribalUnity.option1.hint",
            statChanges: { stability: 7, prosperity: 2 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.nomadic.culture.tribalUnity.option2.text",
            shortTermEffect: "decisions.nomadic.culture.tribalUnity.option2.effect",
            longTermHint: "decisions.nomadic.culture.tribalUnity.option2.hint",
            statChanges: { influence: 5, stability: -4 },
            traitInfluence: "chaotic",
            flagInfluence: "decentralized",
          },
        ],
      },
    ],
  },
  city_state: {
    knowledge: [
      {
        title: "decisions.cityState.knowledge.libraryFunding.title",
        description: "decisions.cityState.knowledge.libraryFunding.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.cityState.knowledge.libraryFunding.option1.text",
            shortTermEffect: "decisions.cityState.knowledge.libraryFunding.option1.effect",
            longTermHint: "decisions.cityState.knowledge.libraryFunding.option1.hint",
            statChanges: { knowledge: 8, prosperity: -5 },
            traitInfluence: "rational",
          },
          {
            id: "",
            text: "decisions.cityState.knowledge.libraryFunding.option2.text",
            shortTermEffect: "decisions.cityState.knowledge.libraryFunding.option2.effect",
            longTermHint: "decisions.cityState.knowledge.libraryFunding.option2.hint",
            statChanges: { prosperity: 4, stability: 2 },
            traitInfluence: "mercantile",
          },
        ],
      },
      {
        title: "decisions.cityState.knowledge.foreignScholars.title",
        description: "decisions.cityState.knowledge.foreignScholars.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.cityState.knowledge.foreignScholars.option1.text",
            shortTermEffect: "decisions.cityState.knowledge.foreignScholars.option1.effect",
            longTermHint: "decisions.cityState.knowledge.foreignScholars.option1.hint",
            statChanges: { knowledge: 7, influence: 3, stability: -4 },
            traitInfluence: "innovative",
          },
          {
            id: "",
            text: "decisions.cityState.knowledge.foreignScholars.option2.text",
            shortTermEffect: "decisions.cityState.knowledge.foreignScholars.option2.effect",
            longTermHint: "decisions.cityState.knowledge.foreignScholars.option2.hint",
            statChanges: { stability: 5, knowledge: 2 },
            traitInfluence: "traditional",
            flagInfluence: "isolationist",
          },
        ],
      },
    ],
    trade: [
      {
        title: "decisions.cityState.trade.marketRegulation.title",
        description: "decisions.cityState.trade.marketRegulation.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.cityState.trade.marketRegulation.option1.text",
            shortTermEffect: "decisions.cityState.trade.marketRegulation.option1.effect",
            longTermHint: "decisions.cityState.trade.marketRegulation.option1.hint",
            statChanges: { stability: 6, prosperity: 3 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.cityState.trade.marketRegulation.option2.text",
            shortTermEffect: "decisions.cityState.trade.marketRegulation.option2.effect",
            longTermHint: "decisions.cityState.trade.marketRegulation.option2.hint",
            statChanges: { prosperity: 8, stability: -5 },
            traitInfluence: "mercantile",
            flagInfluence: "decentralized",
          },
        ],
      },
      {
        title: "decisions.cityState.trade.tradeTreaty.title",
        description: "decisions.cityState.trade.tradeTreaty.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.cityState.trade.tradeTreaty.option1.text",
            shortTermEffect: "decisions.cityState.trade.tradeTreaty.option1.effect",
            longTermHint: "decisions.cityState.trade.tradeTreaty.option1.hint",
            statChanges: { prosperity: 6, influence: 4 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.cityState.trade.tradeTreaty.option2.text",
            shortTermEffect: "decisions.cityState.trade.tradeTreaty.option2.effect",
            longTermHint: "decisions.cityState.trade.tradeTreaty.option2.hint",
            statChanges: { prosperity: 3, stability: 4 },
            traitInfluence: "traditional",
            flagInfluence: "isolationist",
          },
        ],
      },
    ],
    power: [
      {
        title: "decisions.cityState.power.wallConstruction.title",
        description: "decisions.cityState.power.wallConstruction.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.cityState.power.wallConstruction.option1.text",
            shortTermEffect: "decisions.cityState.power.wallConstruction.option1.effect",
            longTermHint: "decisions.cityState.power.wallConstruction.option1.hint",
            statChanges: { stability: 7, prosperity: -6, influence: 3 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.cityState.power.wallConstruction.option2.text",
            shortTermEffect: "decisions.cityState.power.wallConstruction.option2.effect",
            longTermHint: "decisions.cityState.power.wallConstruction.option2.hint",
            statChanges: { prosperity: 4, influence: 5 },
            traitInfluence: "diplomatic",
          },
        ],
      },
      {
        title: "decisions.cityState.power.councilPower.title",
        description: "decisions.cityState.power.councilPower.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.cityState.power.councilPower.option1.text",
            shortTermEffect: "decisions.cityState.power.councilPower.option1.effect",
            longTermHint: "decisions.cityState.power.councilPower.option1.hint",
            statChanges: { stability: 5, influence: -3 },
            traitInfluence: "diplomatic",
            flagInfluence: "decentralized",
          },
          {
            id: "",
            text: "decisions.cityState.power.councilPower.option2.text",
            shortTermEffect: "decisions.cityState.power.councilPower.option2.effect",
            longTermHint: "decisions.cityState.power.councilPower.option2.hint",
            statChanges: { influence: 6, stability: -4 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    culture: [
      {
        title: "decisions.cityState.culture.publicFestival.title",
        description: "decisions.cityState.culture.publicFestival.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.cityState.culture.publicFestival.option1.text",
            shortTermEffect: "decisions.cityState.culture.publicFestival.option1.effect",
            longTermHint: "decisions.cityState.culture.publicFestival.option1.hint",
            statChanges: { stability: 6, prosperity: -4, influence: 3 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.cityState.culture.publicFestival.option2.text",
            shortTermEffect: "decisions.cityState.culture.publicFestival.option2.effect",
            longTermHint: "decisions.cityState.culture.publicFestival.option2.hint",
            statChanges: { prosperity: 5, stability: -2 },
            traitInfluence: "mercantile",
          },
        ],
      },
      {
        title: "decisions.cityState.culture.templeBuilding.title",
        description: "decisions.cityState.culture.templeBuilding.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.cityState.culture.templeBuilding.option1.text",
            shortTermEffect: "decisions.cityState.culture.templeBuilding.option1.effect",
            longTermHint: "decisions.cityState.culture.templeBuilding.option1.hint",
            statChanges: { stability: 8, knowledge: 2, prosperity: -5 },
            traitInfluence: "traditional",
          },
          {
            id: "",
            text: "decisions.cityState.culture.templeBuilding.option2.text",
            shortTermEffect: "decisions.cityState.culture.templeBuilding.option2.effect",
            longTermHint: "decisions.cityState.culture.templeBuilding.option2.hint",
            statChanges: { prosperity: 6, stability: -3 },
            traitInfluence: "rational",
            flagInfluence: "fragile_unity",
          },
        ],
      },
    ],
  },
  kingdom: {
    knowledge: [
      {
        title: "decisions.kingdom.knowledge.royalAcademy.title",
        description: "decisions.kingdom.knowledge.royalAcademy.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.kingdom.knowledge.royalAcademy.option1.text",
            shortTermEffect: "decisions.kingdom.knowledge.royalAcademy.option1.effect",
            longTermHint: "decisions.kingdom.knowledge.royalAcademy.option1.hint",
            statChanges: { knowledge: 10, prosperity: -7 },
            traitInfluence: "rational",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.kingdom.knowledge.royalAcademy.option2.text",
            shortTermEffect: "decisions.kingdom.knowledge.royalAcademy.option2.effect",
            longTermHint: "decisions.kingdom.knowledge.royalAcademy.option2.hint",
            statChanges: { knowledge: 5, stability: 3, prosperity: -2 },
            traitInfluence: "diplomatic",
          },
        ],
      },
      {
        title: "decisions.kingdom.knowledge.hereticalTexts.title",
        description: "decisions.kingdom.knowledge.hereticalTexts.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.kingdom.knowledge.hereticalTexts.option1.text",
            shortTermEffect: "decisions.kingdom.knowledge.hereticalTexts.option1.effect",
            longTermHint: "decisions.kingdom.knowledge.hereticalTexts.option1.hint",
            statChanges: { knowledge: 8, stability: -6 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
          {
            id: "",
            text: "decisions.kingdom.knowledge.hereticalTexts.option2.text",
            shortTermEffect: "decisions.kingdom.knowledge.hereticalTexts.option2.effect",
            longTermHint: "decisions.kingdom.knowledge.hereticalTexts.option2.hint",
            statChanges: { stability: 6, knowledge: -3 },
            traitInfluence: "traditional",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    trade: [
      {
        title: "decisions.kingdom.trade.guildSystem.title",
        description: "decisions.kingdom.trade.guildSystem.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.kingdom.trade.guildSystem.option1.text",
            shortTermEffect: "decisions.kingdom.trade.guildSystem.option1.effect",
            longTermHint: "decisions.kingdom.trade.guildSystem.option1.hint",
            statChanges: { prosperity: 7, stability: 4 },
            traitInfluence: "mercantile",
            flagInfluence: "decentralized",
          },
          {
            id: "",
            text: "decisions.kingdom.trade.guildSystem.option2.text",
            shortTermEffect: "decisions.kingdom.trade.guildSystem.option2.effect",
            longTermHint: "decisions.kingdom.trade.guildSystem.option2.hint",
            statChanges: { influence: 5, prosperity: 3 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
        ],
      },
      {
        title: "decisions.kingdom.trade.royalMonopoly.title",
        description: "decisions.kingdom.trade.royalMonopoly.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.kingdom.trade.royalMonopoly.option1.text",
            shortTermEffect: "decisions.kingdom.trade.royalMonopoly.option1.effect",
            longTermHint: "decisions.kingdom.trade.royalMonopoly.option1.hint",
            statChanges: { prosperity: 10, stability: -6 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.kingdom.trade.royalMonopoly.option2.text",
            shortTermEffect: "decisions.kingdom.trade.royalMonopoly.option2.effect",
            longTermHint: "decisions.kingdom.trade.royalMonopoly.option2.hint",
            statChanges: { stability: 5, influence: 3 },
            traitInfluence: "diplomatic",
          },
        ],
      },
    ],
    power: [
      {
        title: "decisions.kingdom.power.nobleRevolt.title",
        description: "decisions.kingdom.power.nobleRevolt.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.kingdom.power.nobleRevolt.option1.text",
            shortTermEffect: "decisions.kingdom.power.nobleRevolt.option1.effect",
            longTermHint: "decisions.kingdom.power.nobleRevolt.option1.hint",
            statChanges: { influence: 8, stability: -8, prosperity: -5 },
            traitInfluence: "brutal",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.kingdom.power.nobleRevolt.option2.text",
            shortTermEffect: "decisions.kingdom.power.nobleRevolt.option2.effect",
            longTermHint: "decisions.kingdom.power.nobleRevolt.option2.hint",
            statChanges: { stability: 6, influence: -4 },
            traitInfluence: "diplomatic",
            flagInfluence: "decentralized",
          },
        ],
      },
      {
        title: "decisions.kingdom.power.successionCrisis.title",
        description: "decisions.kingdom.power.successionCrisis.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.kingdom.power.successionCrisis.option1.text",
            shortTermEffect: "decisions.kingdom.power.successionCrisis.option1.effect",
            longTermHint: "decisions.kingdom.power.successionCrisis.option1.hint",
            statChanges: { stability: 7, influence: 2 },
            traitInfluence: "traditional",
          },
          {
            id: "",
            text: "decisions.kingdom.power.successionCrisis.option2.text",
            shortTermEffect: "decisions.kingdom.power.successionCrisis.option2.effect",
            longTermHint: "decisions.kingdom.power.successionCrisis.option2.hint",
            statChanges: { knowledge: 4, stability: -5, influence: 5 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
        ],
      },
    ],
    culture: [
      {
        title: "decisions.kingdom.culture.royalPatronage.title",
        description: "decisions.kingdom.culture.royalPatronage.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.kingdom.culture.royalPatronage.option1.text",
            shortTermEffect: "decisions.kingdom.culture.royalPatronage.option1.effect",
            longTermHint: "decisions.kingdom.culture.royalPatronage.option1.hint",
            statChanges: { influence: 7, knowledge: 4, prosperity: -5 },
            traitInfluence: "innovative",
          },
          {
            id: "",
            text: "decisions.kingdom.culture.royalPatronage.option2.text",
            shortTermEffect: "decisions.kingdom.culture.royalPatronage.option2.effect",
            longTermHint: "decisions.kingdom.culture.royalPatronage.option2.hint",
            statChanges: { prosperity: 5, stability: 3 },
            traitInfluence: "mercantile",
          },
        ],
      },
      {
        title: "decisions.kingdom.culture.religiousReform.title",
        description: "decisions.kingdom.culture.religiousReform.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.kingdom.culture.religiousReform.option1.text",
            shortTermEffect: "decisions.kingdom.culture.religiousReform.option1.effect",
            longTermHint: "decisions.kingdom.culture.religiousReform.option1.hint",
            statChanges: { knowledge: 6, stability: -7, influence: 4 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
          {
            id: "",
            text: "decisions.kingdom.culture.religiousReform.option2.text",
            shortTermEffect: "decisions.kingdom.culture.religiousReform.option2.effect",
            longTermHint: "decisions.kingdom.culture.religiousReform.option2.hint",
            statChanges: { stability: 8, knowledge: -2 },
            traitInfluence: "traditional",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
  },
  empire: {
    knowledge: [
      {
        title: "decisions.empire.knowledge.imperialUniversity.title",
        description: "decisions.empire.knowledge.imperialUniversity.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.empire.knowledge.imperialUniversity.option1.text",
            shortTermEffect: "decisions.empire.knowledge.imperialUniversity.option1.effect",
            longTermHint: "decisions.empire.knowledge.imperialUniversity.option1.hint",
            statChanges: { knowledge: 12, prosperity: -8 },
            traitInfluence: "rational",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.empire.knowledge.imperialUniversity.option2.text",
            shortTermEffect: "decisions.empire.knowledge.imperialUniversity.option2.effect",
            longTermHint: "decisions.empire.knowledge.imperialUniversity.option2.hint",
            statChanges: { knowledge: 6, stability: 4, prosperity: -3 },
            traitInfluence: "diplomatic",
            flagInfluence: "decentralized",
          },
        ],
      },
      {
        title: "decisions.empire.knowledge.provincialSchools.title",
        description: "decisions.empire.knowledge.provincialSchools.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.empire.knowledge.provincialSchools.option1.text",
            shortTermEffect: "decisions.empire.knowledge.provincialSchools.option1.effect",
            longTermHint: "decisions.empire.knowledge.provincialSchools.option1.hint",
            statChanges: { knowledge: 8, stability: 5, prosperity: -6 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.empire.knowledge.provincialSchools.option2.text",
            shortTermEffect: "decisions.empire.knowledge.provincialSchools.option2.effect",
            longTermHint: "decisions.empire.knowledge.provincialSchools.option2.hint",
            statChanges: { influence: 6, stability: -4 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    trade: [
      {
        title: "decisions.empire.trade.imperialTrade.title",
        description: "decisions.empire.trade.imperialTrade.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.empire.trade.imperialTrade.option1.text",
            shortTermEffect: "decisions.empire.trade.imperialTrade.option1.effect",
            longTermHint: "decisions.empire.trade.imperialTrade.option1.hint",
            statChanges: { prosperity: 12, influence: 5, stability: -6 },
            traitInfluence: "mercantile",
            flagInfluence: "expansionist",
          },
          {
            id: "",
            text: "decisions.empire.trade.imperialTrade.option2.text",
            shortTermEffect: "decisions.empire.trade.imperialTrade.option2.effect",
            longTermHint: "decisions.empire.trade.imperialTrade.option2.hint",
            statChanges: { stability: 6, prosperity: 4 },
            traitInfluence: "traditional",
          },
        ],
      },
      {
        title: "decisions.empire.trade.taxReform.title",
        description: "decisions.empire.trade.taxReform.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.empire.trade.taxReform.option1.text",
            shortTermEffect: "decisions.empire.trade.taxReform.option1.effect",
            longTermHint: "decisions.empire.trade.taxReform.option1.hint",
            statChanges: { prosperity: 8, stability: -5 },
            traitInfluence: "mercantile",
            flagInfluence: "decentralized",
          },
          {
            id: "",
            text: "decisions.empire.trade.taxReform.option2.text",
            shortTermEffect: "decisions.empire.trade.taxReform.option2.effect",
            longTermHint: "decisions.empire.trade.taxReform.option2.hint",
            statChanges: { stability: 7, influence: 4 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    power: [
      {
        title: "decisions.empire.power.provincialRevolt.title",
        description: "decisions.empire.power.provincialRevolt.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.empire.power.provincialRevolt.option1.text",
            shortTermEffect: "decisions.empire.power.provincialRevolt.option1.effect",
            longTermHint: "decisions.empire.power.provincialRevolt.option1.hint",
            statChanges: { influence: 10, stability: -10, prosperity: -8 },
            traitInfluence: "brutal",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.empire.power.provincialRevolt.option2.text",
            shortTermEffect: "decisions.empire.power.provincialRevolt.option2.effect",
            longTermHint: "decisions.empire.power.provincialRevolt.option2.hint",
            statChanges: { stability: 8, influence: -6 },
            traitInfluence: "diplomatic",
            flagInfluence: "decentralized",
          },
        ],
      },
      {
        title: "decisions.empire.power.militaryExpansion.title",
        description: "decisions.empire.power.militaryExpansion.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.empire.power.militaryExpansion.option1.text",
            shortTermEffect: "decisions.empire.power.militaryExpansion.option1.effect",
            longTermHint: "decisions.empire.power.militaryExpansion.option1.hint",
            statChanges: { influence: 15, prosperity: -10, stability: -5 },
            traitInfluence: "brutal",
            flagInfluence: "expansionist",
          },
          {
            id: "",
            text: "decisions.empire.power.militaryExpansion.option2.text",
            shortTermEffect: "decisions.empire.power.militaryExpansion.option2.effect",
            longTermHint: "decisions.empire.power.militaryExpansion.option2.hint",
            statChanges: { stability: 6, prosperity: 5, influence: 3 },
            traitInfluence: "diplomatic",
          },
        ],
      },
    ],
    culture: [
      {
        title: "decisions.empire.culture.imperialCult.title",
        description: "decisions.empire.culture.imperialCult.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.empire.culture.imperialCult.option1.text",
            shortTermEffect: "decisions.empire.culture.imperialCult.option1.effect",
            longTermHint: "decisions.empire.culture.imperialCult.option1.hint",
            statChanges: { stability: 10, influence: 5, knowledge: -4 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.empire.culture.imperialCult.option2.text",
            shortTermEffect: "decisions.empire.culture.imperialCult.option2.effect",
            longTermHint: "decisions.empire.culture.imperialCult.option2.hint",
            statChanges: { knowledge: 6, stability: -5 },
            traitInfluence: "rational",
            flagInfluence: "fragile_unity",
          },
        ],
      },
      {
        title: "decisions.empire.culture.culturalAssimilation.title",
        description: "decisions.empire.culture.culturalAssimilation.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.empire.culture.culturalAssimilation.option1.text",
            shortTermEffect: "decisions.empire.culture.culturalAssimilation.option1.effect",
            longTermHint: "decisions.empire.culture.culturalAssimilation.option1.hint",
            statChanges: { stability: 8, influence: 4, knowledge: -3 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.empire.culture.culturalAssimilation.option2.text",
            shortTermEffect: "decisions.empire.culture.culturalAssimilation.option2.effect",
            longTermHint: "decisions.empire.culture.culturalAssimilation.option2.hint",
            statChanges: { knowledge: 5, influence: 6, stability: -4 },
            traitInfluence: "innovative",
          },
        ],
      },
    ],
  },
  industrial: {
    knowledge: [
      {
        title: "decisions.industrial.knowledge.researchFunding.title",
        description: "decisions.industrial.knowledge.researchFunding.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.industrial.knowledge.researchFunding.option1.text",
            shortTermEffect: "decisions.industrial.knowledge.researchFunding.option1.effect",
            longTermHint: "decisions.industrial.knowledge.researchFunding.option1.hint",
            statChanges: { knowledge: 15, prosperity: -10 },
            traitInfluence: "innovative",
          },
          {
            id: "",
            text: "decisions.industrial.knowledge.researchFunding.option2.text",
            shortTermEffect: "decisions.industrial.knowledge.researchFunding.option2.effect",
            longTermHint: "decisions.industrial.knowledge.researchFunding.option2.hint",
            statChanges: { prosperity: 8, knowledge: 5 },
            traitInfluence: "mercantile",
          },
        ],
      },
      {
        title: "decisions.industrial.knowledge.educationReform.title",
        description: "decisions.industrial.knowledge.educationReform.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.industrial.knowledge.educationReform.option1.text",
            shortTermEffect: "decisions.industrial.knowledge.educationReform.option1.effect",
            longTermHint: "decisions.industrial.knowledge.educationReform.option1.hint",
            statChanges: { knowledge: 12, stability: 6, prosperity: -8 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.industrial.knowledge.educationReform.option2.text",
            shortTermEffect: "decisions.industrial.knowledge.educationReform.option2.effect",
            longTermHint: "decisions.industrial.knowledge.educationReform.option2.hint",
            statChanges: { knowledge: 8, influence: 4 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    trade: [
      {
        title: "decisions.industrial.trade.factoryRegulation.title",
        description: "decisions.industrial.trade.factoryRegulation.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.industrial.trade.factoryRegulation.option1.text",
            shortTermEffect: "decisions.industrial.trade.factoryRegulation.option1.effect",
            longTermHint: "decisions.industrial.trade.factoryRegulation.option1.hint",
            statChanges: { stability: 8, prosperity: -6 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.industrial.trade.factoryRegulation.option2.text",
            shortTermEffect: "decisions.industrial.trade.factoryRegulation.option2.effect",
            longTermHint: "decisions.industrial.trade.factoryRegulation.option2.hint",
            statChanges: { prosperity: 12, stability: -8 },
            traitInfluence: "mercantile",
            flagInfluence: "low_trust",
          },
        ],
      },
      {
        title: "decisions.industrial.trade.railwayExpansion.title",
        description: "decisions.industrial.trade.railwayExpansion.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.industrial.trade.railwayExpansion.option1.text",
            shortTermEffect: "decisions.industrial.trade.railwayExpansion.option1.effect",
            longTermHint: "decisions.industrial.trade.railwayExpansion.option1.hint",
            statChanges: { prosperity: 10, influence: 6, stability: -4 },
            traitInfluence: "innovative",
            flagInfluence: "expansionist",
          },
          {
            id: "",
            text: "decisions.industrial.trade.railwayExpansion.option2.text",
            shortTermEffect: "decisions.industrial.trade.railwayExpansion.option2.effect",
            longTermHint: "decisions.industrial.trade.railwayExpansion.option2.hint",
            statChanges: { stability: 5, prosperity: 4 },
            traitInfluence: "traditional",
          },
        ],
      },
    ],
    power: [
      {
        title: "decisions.industrial.power.laborMovement.title",
        description: "decisions.industrial.power.laborMovement.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.industrial.power.laborMovement.option1.text",
            shortTermEffect: "decisions.industrial.power.laborMovement.option1.effect",
            longTermHint: "decisions.industrial.power.laborMovement.option1.hint",
            statChanges: { stability: 10, prosperity: -8, influence: -4 },
            traitInfluence: "diplomatic",
          },
          {
            id: "",
            text: "decisions.industrial.power.laborMovement.option2.text",
            shortTermEffect: "decisions.industrial.power.laborMovement.option2.effect",
            longTermHint: "decisions.industrial.power.laborMovement.option2.hint",
            statChanges: { prosperity: 8, stability: -10 },
            traitInfluence: "brutal",
            flagInfluence: "low_trust",
          },
        ],
      },
      {
        title: "decisions.industrial.power.colonialPolicy.title",
        description: "decisions.industrial.power.colonialPolicy.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.industrial.power.colonialPolicy.option1.text",
            shortTermEffect: "decisions.industrial.power.colonialPolicy.option1.effect",
            longTermHint: "decisions.industrial.power.colonialPolicy.option1.hint",
            statChanges: { influence: 12, prosperity: 8, stability: -6 },
            traitInfluence: "brutal",
            flagInfluence: "expansionist",
          },
          {
            id: "",
            text: "decisions.industrial.power.colonialPolicy.option2.text",
            shortTermEffect: "decisions.industrial.power.colonialPolicy.option2.effect",
            longTermHint: "decisions.industrial.power.colonialPolicy.option2.hint",
            statChanges: { stability: 6, knowledge: 4, influence: -5 },
            traitInfluence: "diplomatic",
          },
        ],
      },
    ],
    culture: [
      {
        title: "decisions.industrial.culture.urbanization.title",
        description: "decisions.industrial.culture.urbanization.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.industrial.culture.urbanization.option1.text",
            shortTermEffect: "decisions.industrial.culture.urbanization.option1.effect",
            longTermHint: "decisions.industrial.culture.urbanization.option1.hint",
            statChanges: { prosperity: 10, knowledge: 5, stability: -7 },
            traitInfluence: "innovative",
          },
          {
            id: "",
            text: "decisions.industrial.culture.urbanization.option2.text",
            shortTermEffect: "decisions.industrial.culture.urbanization.option2.effect",
            longTermHint: "decisions.industrial.culture.urbanization.option2.hint",
            statChanges: { stability: 6, prosperity: 3 },
            traitInfluence: "traditional",
          },
        ],
      },
      {
        title: "decisions.industrial.culture.nationalIdentity.title",
        description: "decisions.industrial.culture.nationalIdentity.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.industrial.culture.nationalIdentity.option1.text",
            shortTermEffect: "decisions.industrial.culture.nationalIdentity.option1.effect",
            longTermHint: "decisions.industrial.culture.nationalIdentity.option1.hint",
            statChanges: { stability: 10, influence: 6, knowledge: -4 },
            traitInfluence: "traditional",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.industrial.culture.nationalIdentity.option2.text",
            shortTermEffect: "decisions.industrial.culture.nationalIdentity.option2.effect",
            longTermHint: "decisions.industrial.culture.nationalIdentity.option2.hint",
            statChanges: { knowledge: 6, influence: 4, stability: -5 },
            traitInfluence: "innovative",
          },
        ],
      },
    ],
  },
  digital_nation: {
    knowledge: [
      {
        title: "decisions.digital.knowledge.aiDevelopment.title",
        description: "decisions.digital.knowledge.aiDevelopment.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.digital.knowledge.aiDevelopment.option1.text",
            shortTermEffect: "decisions.digital.knowledge.aiDevelopment.option1.effect",
            longTermHint: "decisions.digital.knowledge.aiDevelopment.option1.hint",
            statChanges: { knowledge: 18, prosperity: -12, stability: -6 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
          {
            id: "",
            text: "decisions.digital.knowledge.aiDevelopment.option2.text",
            shortTermEffect: "decisions.digital.knowledge.aiDevelopment.option2.effect",
            longTermHint: "decisions.digital.knowledge.aiDevelopment.option2.hint",
            statChanges: { knowledge: 10, stability: 5, prosperity: -5 },
            traitInfluence: "rational",
          },
        ],
      },
      {
        title: "decisions.digital.knowledge.openSource.title",
        description: "decisions.digital.knowledge.openSource.description",
        axis: "knowledge",
        options: [
          {
            id: "",
            text: "decisions.digital.knowledge.openSource.option1.text",
            shortTermEffect: "decisions.digital.knowledge.openSource.option1.effect",
            longTermHint: "decisions.digital.knowledge.openSource.option1.hint",
            statChanges: { knowledge: 12, influence: 8, prosperity: -6 },
            traitInfluence: "innovative",
            flagInfluence: "decentralized",
          },
          {
            id: "",
            text: "decisions.digital.knowledge.openSource.option2.text",
            shortTermEffect: "decisions.digital.knowledge.openSource.option2.effect",
            longTermHint: "decisions.digital.knowledge.openSource.option2.hint",
            statChanges: { prosperity: 10, influence: -4 },
            traitInfluence: "mercantile",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    trade: [
      {
        title: "decisions.digital.trade.cryptoRegulation.title",
        description: "decisions.digital.trade.cryptoRegulation.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.digital.trade.cryptoRegulation.option1.text",
            shortTermEffect: "decisions.digital.trade.cryptoRegulation.option1.effect",
            longTermHint: "decisions.digital.trade.cryptoRegulation.option1.hint",
            statChanges: { stability: 8, prosperity: 4, influence: 3 },
            traitInfluence: "rational",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.digital.trade.cryptoRegulation.option2.text",
            shortTermEffect: "decisions.digital.trade.cryptoRegulation.option2.effect",
            longTermHint: "decisions.digital.trade.cryptoRegulation.option2.hint",
            statChanges: { prosperity: 12, stability: -8, influence: 5 },
            traitInfluence: "innovative",
            flagInfluence: "decentralized",
          },
        ],
      },
      {
        title: "decisions.digital.trade.platformMonopoly.title",
        description: "decisions.digital.trade.platformMonopoly.description",
        axis: "trade",
        options: [
          {
            id: "",
            text: "decisions.digital.trade.platformMonopoly.option1.text",
            shortTermEffect: "decisions.digital.trade.platformMonopoly.option1.effect",
            longTermHint: "decisions.digital.trade.platformMonopoly.option1.hint",
            statChanges: { stability: 6, influence: 4, prosperity: -5 },
            traitInfluence: "diplomatic",
            flagInfluence: "decentralized",
          },
          {
            id: "",
            text: "decisions.digital.trade.platformMonopoly.option2.text",
            shortTermEffect: "decisions.digital.trade.platformMonopoly.option2.effect",
            longTermHint: "decisions.digital.trade.platformMonopoly.option2.hint",
            statChanges: { prosperity: 10, knowledge: 5, stability: -6 },
            traitInfluence: "mercantile",
            flagInfluence: "centralized_power",
          },
        ],
      },
    ],
    power: [
      {
        title: "decisions.digital.power.cyberWarfare.title",
        description: "decisions.digital.power.cyberWarfare.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.digital.power.cyberWarfare.option1.text",
            shortTermEffect: "decisions.digital.power.cyberWarfare.option1.effect",
            longTermHint: "decisions.digital.power.cyberWarfare.option1.hint",
            statChanges: { influence: 12, knowledge: 8, stability: -8 },
            traitInfluence: "brutal",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.digital.power.cyberWarfare.option2.text",
            shortTermEffect: "decisions.digital.power.cyberWarfare.option2.effect",
            longTermHint: "decisions.digital.power.cyberWarfare.option2.hint",
            statChanges: { stability: 8, influence: 6 },
            traitInfluence: "diplomatic",
          },
        ],
      },
      {
        title: "decisions.digital.power.surveillance.title",
        description: "decisions.digital.power.surveillance.description",
        axis: "power",
        options: [
          {
            id: "",
            text: "decisions.digital.power.surveillance.option1.text",
            shortTermEffect: "decisions.digital.power.surveillance.option1.effect",
            longTermHint: "decisions.digital.power.surveillance.option1.hint",
            statChanges: { stability: 12, influence: 6, knowledge: -5 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.digital.power.surveillance.option2.text",
            shortTermEffect: "decisions.digital.power.surveillance.option2.effect",
            longTermHint: "decisions.digital.power.surveillance.option2.hint",
            statChanges: { knowledge: 8, stability: -6, influence: 4 },
            traitInfluence: "innovative",
            flagInfluence: "fragile_unity",
          },
        ],
      },
    ],
    culture: [
      {
        title: "decisions.digital.culture.virtualReality.title",
        description: "decisions.digital.culture.virtualReality.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.digital.culture.virtualReality.option1.text",
            shortTermEffect: "decisions.digital.culture.virtualReality.option1.effect",
            longTermHint: "decisions.digital.culture.virtualReality.option1.hint",
            statChanges: { knowledge: 10, prosperity: 8, stability: -7 },
            traitInfluence: "innovative",
          },
          {
            id: "",
            text: "decisions.digital.culture.virtualReality.option2.text",
            shortTermEffect: "decisions.digital.culture.virtualReality.option2.effect",
            longTermHint: "decisions.digital.culture.virtualReality.option2.hint",
            statChanges: { stability: 6, knowledge: 4 },
            traitInfluence: "traditional",
          },
        ],
      },
      {
        title: "decisions.digital.culture.digitalIdentity.title",
        description: "decisions.digital.culture.digitalIdentity.description",
        axis: "culture",
        options: [
          {
            id: "",
            text: "decisions.digital.culture.digitalIdentity.option1.text",
            shortTermEffect: "decisions.digital.culture.digitalIdentity.option1.effect",
            longTermHint: "decisions.digital.culture.digitalIdentity.option1.hint",
            statChanges: { stability: 10, influence: 6, knowledge: -4 },
            traitInfluence: "elitist",
            flagInfluence: "centralized_power",
          },
          {
            id: "",
            text: "decisions.digital.culture.digitalIdentity.option2.text",
            shortTermEffect: "decisions.digital.culture.digitalIdentity.option2.effect",
            longTermHint: "decisions.digital.culture.digitalIdentity.option2.hint",
            statChanges: { knowledge: 8, influence: 5, stability: -6 },
            traitInfluence: "chaotic",
            flagInfluence: "decentralized",
          },
        ],
      },
    ],
  },
};

export function getWeightedAxis(worldState: { globalTrust: number; globalConflict: number; globalInnovation: number; globalCentralization: number }): string {
  const weights: Record<string, number> = {
    knowledge: 25,
    trade: 25,
    power: 25,
    culture: 25,
  };

  if (worldState.globalConflict > 60) {
    weights.power += 20;
    weights.trade -= 10;
  }
  if (worldState.globalTrust < 40) {
    weights.culture += 15;
    weights.power += 10;
  }
  if (worldState.globalInnovation > 70) {
    weights.knowledge += 20;
    weights.culture -= 10;
  }
  if (worldState.globalCentralization > 60) {
    weights.power += 15;
    weights.trade -= 5;
  }
  if (worldState.globalCentralization < 40) {
    weights.trade += 15;
    weights.culture += 10;
  }

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  let random = Math.random() * totalWeight;

  for (const [axis, weight] of Object.entries(weights)) {
    random -= weight;
    if (random <= 0) {
      return axis;
    }
  }

  return "knowledge";
}
