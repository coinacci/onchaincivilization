import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      // Landing page
      hero: {
        badge: "Onchain Strategy Game",
        title1: "Onchain",
        title2: "Civilization",
        subtitle: "Shape history through decisive moments. One decision every 6 hours. No farming. No grinding. Just the weight of consequence.",
        startButton: "Begin Your Legacy",
        continueButton: "Continue Your Legacy",
        newGameButton: "Start New Legacy",
        learnMore: "Learn More",
      },
      features: {
        title: "A New Kind of Strategy",
        subtitle: "You are not a character. You are not a builder. You are the invisible hand guiding your civilization through time.",
        decision: {
          title: "6-Hour Decisions",
          description: "Every 6 hours, you face one meaningful choice. Decisions are irreversible and shape your civilization's destiny.",
        },
        noGrind: {
          title: "No Grinding",
          description: "No farming, no reflexes, no endless clicking. Just careful thought and the patience to see consequences unfold.",
        },
        sharedWorld: {
          title: "Shared World",
          description: "All civilizations share a single world state. Your actions affect global trends that ripple through history.",
        },
        history: {
          title: "Living History",
          description: "Your civilization NFT is a living record - every decision, every era, every rise and fall preserved onchain.",
        },
        globalEvents: {
          title: "Global Events",
          description: "When collective behavior reaches thresholds, world-altering events emerge - from Knowledge Explosions to Ages of Empire.",
        },
        eternal: {
          title: "Eternal Civilizations",
          description: "Civilizations never die. They may collapse, enter dark ages, but their history and potential remain forever.",
        },
      },
      stats: {
        title: "Four Pillars of Power",
        subtitle: "Every civilization is defined by four core attributes, shaped solely by the decisions you make.",
        stability: {
          name: "Stability",
          description: "Internal cohesion and resistance to chaos",
        },
        influence: {
          name: "Influence",
          description: "Soft power and diplomatic weight",
        },
        knowledge: {
          name: "Knowledge",
          description: "Scientific and cultural advancement",
        },
        prosperity: {
          name: "Prosperity",
          description: "Economic wealth and resources",
        },
      },
      cta: {
        title: "Ready to Shape History?",
        subtitle: "Found your civilization today. Your first decision awaits.",
        button: "Found Your Civilization",
      },
      footer: {
        text: "Onchain Civilization - A Farcaster Native Strategy Game",
      },
      // Create civilization
      create: {
        title: "Found Your Civilization",
        subtitle: "Name your civilization and begin your journey through the ages. Your decisions will shape history.",
        nameLabel: "Civilization Name",
        namePlaceholder: "e.g., The Eternal Empire",
        nameDescription: "Choose a name that will echo through the ages",
        mottoLabel: "Civilization Motto",
        mottoOptional: "(optional)",
        mottoPlaceholder: "e.g., Through knowledge, we prevail",
        mottoDescription: "A guiding principle for your people",
        submitButton: "Found Civilization",
        submitting: "Founding...",
        startingStats: "Starting Stats: 50 Stability, 50 Influence, 50 Knowledge, 50 Prosperity",
        startingEra: "Era: Nomadic Era",
      },
      // Game
      game: {
        decisionAvailable: "Decision Available",
        nextDecision: "Next decision",
        founded: "Founded",
        traits: "Traits",
        noTraits: "No traits developed yet",
        hiddenAspects: "Hidden Aspects",
        worldState: "World State",
        civilizations: "Civilizations in the World",
        viewAllCivilizations: "View All Civilizations",
        noCivilizations: "No civilizations have been founded yet",
        decisionsCount: "Decisions Made",
        closeModal: "Close",
        activeGlobalEvents: "Active Global Events",
        decisionHistory: "Decision History",
        noDecisions: "No decisions made yet",
        historyRecorded: "Your civilization's history will be recorded here",
        total: "total",
        recentEvents: "Recent Events",
        menu: {
          civilization: "Civilization",
          decision: "Decision",
          history: "History",
          world: "World",
          events: "Events",
        },
        noEvents: "No recent events",
        eventsAppear: "Events affecting your civilization will appear here",
        global: "Global",
        personal: "Personal",
        waitingTitle: "Awaiting Next Decision",
        waitingText: "The wheels of history turn slowly. Your next opportunity to shape your civilization's destiny will arrive soon.",
        waitingPatience: "Time flows, empires rise and fall. Be patient, leader.",
        confirmDecision: "Confirm This Decision",
        confirmOnChain: "Confirm On-Chain",
        processing: "Processing...",
        cancel: "Cancel",
        decisionIrreversible: "Decisions are irreversible and shape your civilization's destiny",
        viewOnChain: "View on Base",
        speedUp: "Speed Up",
        speedingUp: "Processing...",
        speedUpHint: "Pay to skip the waiting time and get your next decision immediately",
        speedUpSuccess: "Speed Up Successful",
        newDecisionReady: "Your next decision is ready!",
      },
      wallet: {
        signing: "Signing...",
        txRejected: "Transaction rejected",
        switchToBase: "Please switch to Base network",
      },
      // Global trends
      trends: {
        globalTrust: "Global Trust",
        conflictLevel: "Conflict Level",
        innovation: "Innovation",
        centralization: "Centralization",
        low: "Low",
        moderate: "Moderate",
        high: "High",
        extreme: "Extreme",
      },
      // Eras
      eras: {
        nomadic: "Nomadic Era",
        city_state: "City-State Era",
        kingdom: "Kingdom Era",
        empire: "Empire Era",
        industrial: "Industrial Era",
        digital_nation: "Digital Nation Era",
      },
      // Cross-civilization impact events
      crossCiv: {
        knowledge: {
          title: "{{actorName}} Attracts Scholars",
          description: "Scholars are leaving to join {{actorName}}'s academies. Your {{stat}} decreased by {{impact}}.",
        },
        trade: {
          title: "{{actorName}} Dominates Trade",
          description: "Trade routes are shifting toward {{actorName}}. Your {{stat}} decreased by {{impact}}.",
        },
        power: {
          title: "{{actorName}} Projects Power",
          description: "{{actorName}}'s military expansion threatens your borders. Your {{stat}} decreased by {{impact}}.",
        },
        culture: {
          title: "{{actorName}}'s Cultural Influence",
          description: "{{actorName}}'s cultural exports are overwhelming local traditions. Your {{stat}} decreased by {{impact}}.",
        },
      },
      // Era change events
      eraChange: {
        advance: {
          title: "Era Advancement",
          description: "Your civilization has advanced to a new era: {{stat}}",
        },
        decline: {
          title: "Era Regression",
          description: "Knowledge loss has pushed your civilization back to: {{stat}}",
        },
      },
      // Axes
      axes: {
        knowledge: "Knowledge",
        trade: "Trade",
        power: "Power",
        culture: "Culture",
      },
      // Era-based Decisions
      decisions: {
        nomadic: {
          knowledge: {
            oralTraditions: {
              title: "Oral Traditions",
              description: "The elders debate how to preserve knowledge. Memory is fragile, but sacred.",
              option1: { text: "Maintain strict oral traditions", effect: "+4 Knowledge, +2 Stability", hint: "Wisdom passed through generations" },
              option2: { text: "Develop symbolic markings on stones", effect: "+6 Knowledge, -3 Stability", hint: "Innovation brings change" },
            },
            starReading: {
              title: "Reading the Stars",
              description: "Some claim the stars guide migration paths. Others rely on instinct.",
              option1: { text: "Trust the star readers", effect: "+5 Knowledge, +2 Influence", hint: "The heavens may guide us" },
              option2: { text: "Follow traditional routes", effect: "+4 Stability, +2 Prosperity", hint: "Proven paths are safe paths" },
            },
          },
          trade: {
            tribalExchange: {
              title: "Tribal Exchange",
              description: "A neighboring tribe offers to trade furs for your flint tools.",
              option1: { text: "Accept the trade", effect: "+5 Prosperity, +3 Influence", hint: "Trade builds bridges" },
              option2: { text: "Refuse, keep resources for tribe", effect: "+4 Stability, -2 Prosperity", hint: "Self-reliance has value" },
            },
            resourceSharing: {
              title: "Resource Sharing",
              description: "A harsh winter approaches. Do you share your stored food with weaker members?",
              option1: { text: "Share equally with all", effect: "+5 Stability, +3 Prosperity", hint: "Unity through sacrifice" },
              option2: { text: "Prioritize the strongest", effect: "+6 Prosperity, -4 Stability", hint: "Survival of the fittest" },
            },
          },
          power: {
            chieftainChallenge: {
              title: "Chieftain's Challenge",
              description: "A young warrior challenges the aging chieftain for leadership.",
              option1: { text: "Let them fight for dominance", effect: "+6 Influence, -5 Stability", hint: "Strength must be proven" },
              option2: { text: "Mediate a peaceful transition", effect: "+5 Stability, +2 Influence", hint: "Wisdom over strength" },
            },
            territoryDispute: {
              title: "Territory Dispute",
              description: "Another tribe encroaches on your hunting grounds.",
              option1: { text: "Drive them away by force", effect: "+8 Influence, -4 Prosperity, -3 Stability", hint: "Territory must be defended" },
              option2: { text: "Seek a boundary agreement", effect: "+4 Stability, +2 Knowledge", hint: "Cooperation over conflict" },
            },
          },
          culture: {
            ritualPractice: {
              title: "Ritual Practice",
              description: "The shaman proposes new rituals that differ from ancestral ways.",
              option1: { text: "Maintain ancient rituals", effect: "+6 Stability, -2 Knowledge", hint: "Ancestors guide us" },
              option2: { text: "Embrace new spiritual practices", effect: "+4 Knowledge, +3 Influence, -3 Stability", hint: "Spirits evolve with us" },
            },
            tribalUnity: {
              title: "Tribal Unity",
              description: "Disagreements arise about the tribe's future direction.",
              option1: { text: "Hold a council to build consensus", effect: "+7 Stability, +2 Prosperity", hint: "Together we are stronger" },
              option2: { text: "Let factions pursue their own paths", effect: "+5 Influence, -4 Stability", hint: "Freedom breeds innovation" },
            },
          },
        },
        cityState: {
          knowledge: {
            libraryFunding: {
              title: "Library Funding",
              description: "Scholars request funds to build a great library. Merchants want the money for trade.",
              option1: { text: "Build the library", effect: "+8 Knowledge, -5 Prosperity", hint: "Knowledge is eternal wealth" },
              option2: { text: "Invest in trade infrastructure", effect: "+4 Prosperity, +2 Stability", hint: "Commerce fuels growth" },
            },
            foreignScholars: {
              title: "Foreign Scholars",
              description: "Learned men from distant lands seek to study in your city.",
              option1: { text: "Welcome them warmly", effect: "+7 Knowledge, +3 Influence, -4 Stability", hint: "New perspectives enrich us" },
              option2: { text: "Limit their access politely", effect: "+5 Stability, +2 Knowledge", hint: "Protect our secrets" },
            },
          },
          trade: {
            marketRegulation: {
              title: "Market Regulation",
              description: "Should the city council control market prices or let traders set them freely?",
              option1: { text: "Establish price controls", effect: "+6 Stability, +3 Prosperity", hint: "Order brings predictability" },
              option2: { text: "Allow free market trading", effect: "+8 Prosperity, -5 Stability", hint: "Competition drives innovation" },
            },
            tradeTreaty: {
              title: "Trade Treaty",
              description: "A rival city proposes a mutual trade agreement.",
              option1: { text: "Sign the treaty", effect: "+6 Prosperity, +4 Influence", hint: "Allies in commerce" },
              option2: { text: "Maintain independent trading", effect: "+3 Prosperity, +4 Stability", hint: "Self-reliance is strength" },
            },
          },
          power: {
            wallConstruction: {
              title: "Wall Construction",
              description: "Engineers propose massive defensive walls. The cost would be enormous.",
              option1: { text: "Build the walls", effect: "+7 Stability, -6 Prosperity, +3 Influence", hint: "Security has its price" },
              option2: { text: "Invest in diplomacy instead", effect: "+4 Prosperity, +5 Influence", hint: "Friends are better than walls" },
            },
            councilPower: {
              title: "Council Power",
              description: "The citizen council demands more authority. The archon resists.",
              option1: { text: "Expand council powers", effect: "+5 Stability, -3 Influence", hint: "Shared power is stable power" },
              option2: { text: "Strengthen the archon", effect: "+6 Influence, -4 Stability", hint: "Strong leadership guides" },
            },
          },
          culture: {
            publicFestival: {
              title: "Public Festival",
              description: "The people request a grand festival. Treasury is tight.",
              option1: { text: "Hold a magnificent celebration", effect: "+6 Stability, -4 Prosperity, +3 Influence", hint: "Joy binds the people" },
              option2: { text: "Hold a modest gathering", effect: "+5 Prosperity, -2 Stability", hint: "Prudence over pleasure" },
            },
            templeBuilding: {
              title: "Temple Building",
              description: "Priests request a grand temple. Philosophers argue for an academy instead.",
              option1: { text: "Build the temple", effect: "+8 Stability, +2 Knowledge, -5 Prosperity", hint: "Faith unites the people" },
              option2: { text: "Build the academy", effect: "+6 Prosperity, -3 Stability", hint: "Reason over faith" },
            },
          },
        },
        kingdom: {
          knowledge: {
            royalAcademy: {
              title: "Royal Academy",
              description: "Should the crown establish a royal academy for the elite or spread education wider?",
              option1: { text: "Establish an elite academy", effect: "+10 Knowledge, -7 Prosperity", hint: "Excellence requires focus" },
              option2: { text: "Spread learning to the people", effect: "+5 Knowledge, +3 Stability, -2 Prosperity", hint: "Knowledge for all" },
            },
            hereticalTexts: {
              title: "Heretical Texts",
              description: "Banned books circulate among scholars. The church demands action.",
              option1: { text: "Allow scholarly study secretly", effect: "+8 Knowledge, -6 Stability", hint: "Truth cannot be suppressed" },
              option2: { text: "Burn the books publicly", effect: "+6 Stability, -3 Knowledge", hint: "Order must be maintained" },
            },
          },
          trade: {
            guildSystem: {
              title: "Guild System",
              description: "Craftsmen want to form powerful guilds. Nobles fear their influence.",
              option1: { text: "Allow guilds to organize", effect: "+7 Prosperity, +4 Stability", hint: "Organized labor prospers" },
              option2: { text: "Keep crafts under noble control", effect: "+5 Influence, +3 Prosperity", hint: "Hierarchy maintains order" },
            },
            royalMonopoly: {
              title: "Royal Monopoly",
              description: "The crown considers taking control of salt trade.",
              option1: { text: "Establish the monopoly", effect: "+10 Prosperity, -6 Stability", hint: "Crown coffers swell" },
              option2: { text: "Allow free trade to continue", effect: "+5 Stability, +3 Influence", hint: "Happy merchants, happy realm" },
            },
          },
          power: {
            nobleRevolt: {
              title: "Noble Revolt",
              description: "Powerful lords refuse to pay taxes. They have armies.",
              option1: { text: "Crush them militarily", effect: "+8 Influence, -8 Stability, -5 Prosperity", hint: "Examples must be made" },
              option2: { text: "Negotiate concessions", effect: "+6 Stability, -4 Influence", hint: "Compromise preserves peace" },
            },
            successionCrisis: {
              title: "Succession Crisis",
              description: "The king has no clear heir. Multiple claimants emerge.",
              option1: { text: "Follow traditional succession", effect: "+7 Stability, +2 Influence", hint: "Tradition provides clarity" },
              option2: { text: "Choose the most capable", effect: "+4 Knowledge, -5 Stability, +5 Influence", hint: "Merit over blood" },
            },
          },
          culture: {
            royalPatronage: {
              title: "Royal Patronage",
              description: "Artists seek the crown's support. Others want military spending.",
              option1: { text: "Fund the arts generously", effect: "+7 Influence, +4 Knowledge, -5 Prosperity", hint: "Culture defines civilization" },
              option2: { text: "Focus on practical needs", effect: "+5 Prosperity, +3 Stability", hint: "Security before beauty" },
            },
            religiousReform: {
              title: "Religious Reform",
              description: "Reformers challenge the established church. Tensions rise.",
              option1: { text: "Support the reformers", effect: "+6 Knowledge, -7 Stability, +4 Influence", hint: "Change brings progress" },
              option2: { text: "Defend the old faith", effect: "+8 Stability, -2 Knowledge", hint: "Unity through tradition" },
            },
          },
        },
        empire: {
          knowledge: {
            imperialUniversity: {
              title: "Imperial University",
              description: "Should the empire centralize learning in one great institution?",
              option1: { text: "Establish imperial university", effect: "+12 Knowledge, -8 Prosperity", hint: "Centralized excellence" },
              option2: { text: "Support regional academies", effect: "+6 Knowledge, +4 Stability, -3 Prosperity", hint: "Distributed wisdom" },
            },
            provincialSchools: {
              title: "Provincial Schools",
              description: "Remote provinces lack education. Building schools is expensive.",
              option1: { text: "Build schools everywhere", effect: "+8 Knowledge, +5 Stability, -6 Prosperity", hint: "Education unifies the empire" },
              option2: { text: "Focus resources on the capital", effect: "+6 Influence, -4 Stability", hint: "Excellence over equality" },
            },
          },
          trade: {
            imperialTrade: {
              title: "Imperial Trade Routes",
              description: "New trade routes could bring immense wealth but require military protection.",
              option1: { text: "Establish protected trade routes", effect: "+12 Prosperity, +5 Influence, -6 Stability", hint: "Commerce is power" },
              option2: { text: "Consolidate existing routes", effect: "+6 Stability, +4 Prosperity", hint: "Security in what we have" },
            },
            taxReform: {
              title: "Tax Reform",
              description: "Provinces complain of unfair taxation. Reform could help or hurt.",
              option1: { text: "Allow regional tax flexibility", effect: "+8 Prosperity, -5 Stability", hint: "Local needs vary" },
              option2: { text: "Maintain uniform taxation", effect: "+7 Stability, +4 Influence", hint: "Empire means unity" },
            },
          },
          power: {
            provincialRevolt: {
              title: "Provincial Revolt",
              description: "A distant province declares independence. Response will define your reign.",
              option1: { text: "Crush the rebellion utterly", effect: "+10 Influence, -10 Stability, -8 Prosperity", hint: "Fear maintains order" },
              option2: { text: "Negotiate autonomy", effect: "+8 Stability, -6 Influence", hint: "Flexible empires endure" },
            },
            militaryExpansion: {
              title: "Military Expansion",
              description: "Generals urge conquest of wealthy neighbors. The army is ready.",
              option1: { text: "Launch the campaign", effect: "+15 Influence, -10 Prosperity, -5 Stability", hint: "Empire must grow" },
              option2: { text: "Focus on internal development", effect: "+6 Stability, +5 Prosperity, +3 Influence", hint: "Strength through prosperity" },
            },
          },
          culture: {
            imperialCult: {
              title: "Imperial Cult",
              description: "Advisors suggest elevating the emperor to divine status.",
              option1: { text: "Establish the imperial cult", effect: "+10 Stability, +5 Influence, -4 Knowledge", hint: "Divinity commands obedience" },
              option2: { text: "Remain a mortal ruler", effect: "+6 Knowledge, -5 Stability", hint: "Humility has its rewards" },
            },
            culturalAssimilation: {
              title: "Cultural Assimilation",
              description: "Should conquered peoples adopt imperial culture or keep their traditions?",
              option1: { text: "Enforce cultural unity", effect: "+8 Stability, +4 Influence, -3 Knowledge", hint: "One empire, one culture" },
              option2: { text: "Allow cultural diversity", effect: "+5 Knowledge, +6 Influence, -4 Stability", hint: "Many flowers in one garden" },
            },
          },
        },
        industrial: {
          knowledge: {
            researchFunding: {
              title: "Research Funding",
              description: "Scientists request massive funding for ambitious research programs.",
              option1: { text: "Fund cutting-edge research", effect: "+15 Knowledge, -10 Prosperity", hint: "Innovation requires investment" },
              option2: { text: "Focus on applied sciences", effect: "+8 Prosperity, +5 Knowledge", hint: "Practical progress" },
            },
            educationReform: {
              title: "Education Reform",
              description: "Should education be universal or focused on producing skilled workers?",
              option1: { text: "Universal public education", effect: "+12 Knowledge, +6 Stability, -8 Prosperity", hint: "Educated citizens build nations" },
              option2: { text: "Vocational training focus", effect: "+8 Knowledge, +4 Influence", hint: "Skills drive industry" },
            },
          },
          trade: {
            factoryRegulation: {
              title: "Factory Regulation",
              description: "Workers demand better conditions. Factory owners threaten to leave.",
              option1: { text: "Implement worker protections", effect: "+8 Stability, -6 Prosperity", hint: "Happy workers are productive" },
              option2: { text: "Maintain business freedom", effect: "+12 Prosperity, -8 Stability", hint: "Industry must grow" },
            },
            railwayExpansion: {
              title: "Railway Expansion",
              description: "Railways could connect the nation but require enormous investment.",
              option1: { text: "Build a national railway", effect: "+10 Prosperity, +6 Influence, -4 Stability", hint: "Connection is power" },
              option2: { text: "Let private companies build", effect: "+5 Stability, +4 Prosperity", hint: "Market solutions work" },
            },
          },
          power: {
            laborMovement: {
              title: "Labor Movement",
              description: "Workers organize unions and demand rights. Industrialists are alarmed.",
              option1: { text: "Recognize union rights", effect: "+10 Stability, -8 Prosperity, -4 Influence", hint: "Social peace has value" },
              option2: { text: "Suppress the movement", effect: "+8 Prosperity, -10 Stability", hint: "Order through control" },
            },
            colonialPolicy: {
              title: "Colonial Policy",
              description: "Overseas territories offer resources but require administration.",
              option1: { text: "Expand colonial holdings", effect: "+12 Influence, +8 Prosperity, -6 Stability", hint: "Empire brings wealth" },
              option2: { text: "Focus on domestic development", effect: "+6 Stability, +4 Knowledge, -5 Influence", hint: "Home first" },
            },
          },
          culture: {
            urbanization: {
              title: "Urbanization",
              description: "Cities grow rapidly. Rural traditions fade. Progress or loss?",
              option1: { text: "Embrace urban growth", effect: "+10 Prosperity, +5 Knowledge, -7 Stability", hint: "Cities are the future" },
              option2: { text: "Preserve rural communities", effect: "+6 Stability, +3 Prosperity", hint: "Roots matter" },
            },
            nationalIdentity: {
              title: "National Identity",
              description: "How should the nation define itself in this new industrial age?",
              option1: { text: "Emphasize shared heritage", effect: "+10 Stability, +6 Influence, -4 Knowledge", hint: "Unity through history" },
              option2: { text: "Embrace progressive values", effect: "+6 Knowledge, +4 Influence, -5 Stability", hint: "Forward, not backward" },
            },
          },
        },
        digital: {
          knowledge: {
            aiDevelopment: {
              title: "AI Development",
              description: "Artificial intelligence promises transformation. Risks are unknown.",
              option1: { text: "Pursue aggressive AI development", effect: "+18 Knowledge, -12 Prosperity, -6 Stability", hint: "Lead or be left behind" },
              option2: { text: "Develop AI cautiously with regulations", effect: "+10 Knowledge, +5 Stability, -5 Prosperity", hint: "Careful progress" },
            },
            openSource: {
              title: "Open Source Movement",
              description: "Should technology be shared freely or protected as property?",
              option1: { text: "Support open source initiatives", effect: "+12 Knowledge, +8 Influence, -6 Prosperity", hint: "Sharing accelerates progress" },
              option2: { text: "Protect intellectual property", effect: "+10 Prosperity, -4 Influence", hint: "Innovation needs incentives" },
            },
          },
          trade: {
            cryptoRegulation: {
              title: "Cryptocurrency Regulation",
              description: "Digital currencies challenge traditional finance. How to respond?",
              option1: { text: "Regulate and integrate crypto", effect: "+8 Stability, +4 Prosperity, +3 Influence", hint: "Controlled innovation" },
              option2: { text: "Allow free crypto markets", effect: "+12 Prosperity, -8 Stability, +5 Influence", hint: "Let the market decide" },
            },
            platformMonopoly: {
              title: "Platform Monopoly",
              description: "Tech giants dominate the digital economy. Should they be broken up?",
              option1: { text: "Break up the monopolies", effect: "+6 Stability, +4 Influence, -5 Prosperity", hint: "Competition is healthy" },
              option2: { text: "Allow champions to grow", effect: "+10 Prosperity, +5 Knowledge, -6 Stability", hint: "Scale creates efficiency" },
            },
          },
          power: {
            cyberWarfare: {
              title: "Cyber Warfare",
              description: "Digital attacks threaten infrastructure. How should we respond?",
              option1: { text: "Build offensive cyber capabilities", effect: "+12 Influence, +8 Knowledge, -8 Stability", hint: "Attack is the best defense" },
              option2: { text: "Focus on cyber defense", effect: "+8 Stability, +6 Influence", hint: "Protection first" },
            },
            surveillance: {
              title: "Digital Surveillance",
              description: "Technology enables unprecedented monitoring of citizens.",
              option1: { text: "Expand surveillance programs", effect: "+12 Stability, +6 Influence, -5 Knowledge", hint: "Security through monitoring" },
              option2: { text: "Protect digital privacy", effect: "+8 Knowledge, -6 Stability, +4 Influence", hint: "Freedom requires privacy" },
            },
          },
          culture: {
            virtualReality: {
              title: "Virtual Reality",
              description: "VR worlds offer escape but blur reality. Embrace or limit?",
              option1: { text: "Embrace virtual experiences", effect: "+10 Knowledge, +8 Prosperity, -7 Stability", hint: "New frontiers await" },
              option2: { text: "Promote real-world engagement", effect: "+6 Stability, +4 Knowledge", hint: "Reality matters" },
            },
            digitalIdentity: {
              title: "Digital Identity",
              description: "Should citizens have unified digital identities controlled by the state?",
              option1: { text: "Implement digital IDs", effect: "+10 Stability, +6 Influence, -4 Knowledge", hint: "Efficiency and security" },
              option2: { text: "Allow decentralized identity", effect: "+8 Knowledge, +5 Influence, -6 Stability", hint: "Individual control" },
            },
          },
        },
        // Legacy format (era-less) for backward compatibility with existing decision history
        knowledge: {
          scholarsDilemma: { title: "The Scholar's Dilemma", description: "Your kingdom's brightest minds propose two paths of research.", option1: { text: "Fund theoretical research into natural philosophy", effect: "+5 Knowledge, -3 Prosperity", hint: "May unlock future innovations" }, option2: { text: "Focus on practical applications for agriculture", effect: "+3 Prosperity, +2 Knowledge", hint: "Immediate gains" } },
          foreignTexts: { title: "Foreign Texts Discovered", description: "Traders bring ancient manuscripts from distant lands.", option1: { text: "Embrace the new knowledge openly", effect: "+8 Knowledge, -5 Stability", hint: "Progress often comes with growing pains" }, option2: { text: "Study secretly while maintaining traditions publicly", effect: "+4 Knowledge, +2 Stability", hint: "Hidden knowledge breeds hidden powers" } },
        },
        trade: {
          merchantProposal: { title: "The Merchant's Proposal", description: "A wealthy merchant guild offers exclusive trade rights in exchange for political influence.", option1: { text: "Accept the deal for immediate wealth", effect: "+8 Prosperity, -4 Stability", hint: "Gold speaks, but who controls the voice?" }, option2: { text: "Reject and maintain state control of trade", effect: "+4 Stability, -2 Prosperity", hint: "Control has its own currency" } },
          distantMarkets: { title: "The Distant Markets", description: "Explorers report rich trade opportunities across treacherous waters.", option1: { text: "Fund the expedition with state resources", effect: "+2 Influence, Risk of -10 or +15 Prosperity", hint: "Fortune favors the bold" }, option2: { text: "Let private merchants bear the risk", effect: "+3 Stability, potential +5 Prosperity later", hint: "Safe paths rarely lead to greatness" } },
        },
        power: {
          borderDispute: { title: "The Border Dispute", description: "A neighboring territory disputes your border claims.", option1: { text: "March with overwhelming force", effect: "+10 Influence, -8 Stability, -5 Prosperity", hint: "Victory writes history" }, option2: { text: "Negotiate from a position of strength", effect: "+5 Influence, +3 Stability", hint: "Diplomacy is war by other means" } },
          generalAmbition: { title: "The General's Ambition", description: "Your most successful general grows popular with the troops.", option1: { text: "Promote him to a position of honor - and surveillance", effect: "+4 Influence, +2 Stability", hint: "Keep friends close, but rivals closer" }, option2: { text: "Strip him of command before he becomes a threat", effect: "-6 Influence, +5 Stability", hint: "Paranoia is just another word for foresight" } },
        },
        culture: {
          festivalQuestion: { title: "The Festival Question", description: "The ancient harvest festival approaches.", option1: { text: "Modernize the celebrations to appeal to youth", effect: "+4 Knowledge, -3 Stability", hint: "Change is the only constant" }, option2: { text: "Preserve ancient traditions strictly", effect: "+5 Stability, -2 Knowledge", hint: "The old ways have their own wisdom" } },
          foreignArtists: { title: "The Foreign Artists", description: "Renowned artists from a rival civilization seek sanctuary in your lands.", option1: { text: "Welcome them and their controversial art", effect: "+6 Influence, +3 Knowledge, -4 Stability", hint: "Art is the mirror of society" }, option2: { text: "Politely decline, protecting cultural purity", effect: "+4 Stability, -3 Influence", hint: "Walls protect, but also isolate" } },
        },
      },
      // Events
      events: {
        bountifulHarvest: {
          title: "Bountiful Harvest",
          description: "Favorable weather has blessed your lands with abundant crops.",
        },
        plagueOutbreak: {
          title: "Plague Outbreak",
          description: "A mysterious illness spreads through your cities.",
        },
        scholarsBreakthrough: {
          title: "Scholar's Breakthrough",
          description: "One of your scholars makes an important discovery.",
        },
        politicalIntrigue: {
          title: "Political Intrigue",
          description: "Rumors of conspiracy circulate in the court.",
        },
        culturalRenaissance: {
          title: "Cultural Renaissance",
          description: "Your civilization experiences a flowering of arts and ideas.",
        },
        ageOfDiscovery: {
          title: "Age of Discovery",
          description: "New lands and peoples are being discovered across the world.",
        },
        greatConflict: {
          title: "Great Conflict",
          description: "Wars rage across multiple regions, disrupting trade and stability.",
        },
        goldenAgeOfTrade: {
          title: "Golden Age of Trade",
          description: "Prosperity spreads as new trade routes open across civilizations.",
        },
      },
      // Stat names for display
      statNames: {
        stability: "Stability",
        influence: "Influence",
        knowledge: "Knowledge",
        prosperity: "Prosperity",
      },
      // Header
      header: {
        language: "Language",
        theme: "Theme",
        light: "Light",
        dark: "Dark",
      },
      // Errors
      errors: {
        loadFailed: "Failed to Load Game",
        tryAgain: "Try Again",
        civilizationFounded: "Civilization Founded!",
        journeyBegins: "Your journey through history begins now.",
        foundFailed: "Failed to Found Civilization",
        decisionMade: "Decision Made",
        historyAltered: "The course of history has been altered.",
        decisionFailed: "Failed to Make Decision",
        speedUpFailed: "Failed to Speed Up",
      },
    },
  },
  tr: {
    translation: {
      // Landing page
      hero: {
        badge: "Onchain Strateji Oyunu",
        title1: "Onchain",
        title2: "Medeniyet",
        subtitle: "Tarihi belirleyici anlarla şekillendir. Her 6 saatte bir karar. Farming yok. Grinding yok. Sadece sonuçların ağırlığı.",
        startButton: "Mirasını Başlat",
        continueButton: "Mirasını Devam Ettir",
        newGameButton: "Yeni Miras Başlat",
        learnMore: "Daha Fazla Bilgi",
      },
      features: {
        title: "Yeni Bir Strateji Türü",
        subtitle: "Sen bir karakter değilsin. Sen bir inşaatçı değilsin. Sen medeniyetini zaman içinde yönlendiren görünmez elsin.",
        decision: {
          title: "6 Saatlik Kararlar",
          description: "Her 6 saatte bir anlamlı bir seçimle karşılaşırsın. Kararlar geri alınamaz ve medeniyetinin kaderini şekillendirir.",
        },
        noGrind: {
          title: "Grinding Yok",
          description: "Farming yok, refleks yok, sonsuz tıklama yok. Sadece dikkatli düşünce ve sonuçların ortaya çıkmasını izleme sabrı.",
        },
        sharedWorld: {
          title: "Ortak Dünya",
          description: "Tüm medeniyetler tek bir dünya durumunu paylaşır. Eylemlerin tarih boyunca dalgalanan küresel eğilimleri etkiler.",
        },
        history: {
          title: "Yaşayan Tarih",
          description: "Medeniyet NFT'in yaşayan bir kayıttır - her karar, her çağ, her yükseliş ve düşüş zincir üzerinde korunur.",
        },
        globalEvents: {
          title: "Küresel Olaylar",
          description: "Kolektif davranış eşiklere ulaştığında, dünyayı değiştiren olaylar ortaya çıkar - Bilgi Patlamalarından İmparatorluk Çağlarına.",
        },
        eternal: {
          title: "Ebedi Medeniyetler",
          description: "Medeniyetler asla ölmez. Çökebilir, karanlık çağlara girebilir, ama tarihleri ve potansiyelleri sonsuza kadar kalır.",
        },
      },
      stats: {
        title: "Gücün Dört Sütunu",
        subtitle: "Her medeniyet, yalnızca aldığın kararlarla şekillenen dört temel özellikle tanımlanır.",
        stability: {
          name: "İstikrar",
          description: "İç tutarlılık ve kaosa direnç",
        },
        influence: {
          name: "Etki",
          description: "Yumuşak güç ve diplomatik ağırlık",
        },
        knowledge: {
          name: "Bilgi",
          description: "Bilimsel ve kültürel ilerleme",
        },
        prosperity: {
          name: "Refah",
          description: "Ekonomik zenginlik ve kaynaklar",
        },
      },
      cta: {
        title: "Tarihi Şekillendirmeye Hazır mısın?",
        subtitle: "Medeniyetini bugün kur. İlk kararın seni bekliyor.",
        button: "Medeniyetini Kur",
      },
      footer: {
        text: "Onchain Medeniyet - Farcaster Native Strateji Oyunu",
      },
      // Create civilization
      create: {
        title: "Medeniyetini Kur",
        subtitle: "Medeniyetine bir isim ver ve çağlar boyunca yolculuğuna başla. Kararların tarihi şekillendirecek.",
        nameLabel: "Medeniyet Adı",
        namePlaceholder: "örn. Ebedi İmparatorluk",
        nameDescription: "Çağlar boyunca yankılanacak bir isim seç",
        mottoLabel: "Medeniyet Sloganı",
        mottoOptional: "(isteğe bağlı)",
        mottoPlaceholder: "örn. Bilgiyle zafere ulaşırız",
        mottoDescription: "Halkın için bir yol gösterici ilke",
        submitButton: "Medeniyeti Kur",
        submitting: "Kuruluyor...",
        startingStats: "Başlangıç İstatistikleri: 50 İstikrar, 50 Etki, 50 Bilgi, 50 Refah",
        startingEra: "Çağ: Göçebe Çağı",
      },
      // Game
      game: {
        decisionAvailable: "Karar Mevcut",
        nextDecision: "Sonraki karar",
        founded: "Kuruldu",
        traits: "Özellikler",
        noTraits: "Henüz gelişmiş özellik yok",
        hiddenAspects: "Gizli Yönler",
        worldState: "Dünya Durumu",
        civilizations: "Dünyadaki Medeniyetler",
        viewAllCivilizations: "Tüm Medeniyetleri Görüntüle",
        noCivilizations: "Henüz kurulmuş medeniyet yok",
        decisionsCount: "Alınan Kararlar",
        closeModal: "Kapat",
        activeGlobalEvents: "Aktif Küresel Olaylar",
        decisionHistory: "Karar Geçmişi",
        noDecisions: "Henüz karar alınmadı",
        historyRecorded: "Medeniyetinin tarihi burada kaydedilecek",
        total: "toplam",
        recentEvents: "Son Olaylar",
        menu: {
          civilization: "Medeniyet",
          decision: "Karar",
          history: "Geçmiş",
          world: "Dünya",
          events: "Olaylar",
        },
        noEvents: "Son olay yok",
        eventsAppear: "Medeniyetini etkileyen olaylar burada görünecek",
        global: "Küresel",
        personal: "Kişisel",
        waitingTitle: "Sonraki Karar Bekleniyor",
        waitingText: "Tarihin çarkları yavaş döner. Medeniyetinin kaderini şekillendirme fırsatın yakında gelecek.",
        waitingPatience: "Zaman akar, imparatorluklar yükselir ve düşer. Sabırlı ol, lider.",
        confirmOnChain: "Zincir Üzerinde Onayla",
        processing: "İşleniyor...",
        viewOnChain: "Base'de Görüntüle",
        speedUp: "Hızlandır",
        speedingUp: "İşleniyor...",
        speedUpHint: "Bekleme süresini atlamak ve sonraki kararınızı hemen almak için ödeme yapın",
        speedUpSuccess: "Hızlandırma Başarılı",
        newDecisionReady: "Sonraki kararınız hazır!",
      },
      // Global trends
      trends: {
        globalTrust: "Küresel Güven",
        conflictLevel: "Çatışma Seviyesi",
        innovation: "İnovasyon",
        centralization: "Merkezileşme",
        low: "Düşük",
        moderate: "Orta",
        high: "Yüksek",
        extreme: "Aşırı",
      },
      // Eras
      eras: {
        nomadic: "Göçebe Çağı",
        city_state: "Şehir-Devlet Çağı",
        kingdom: "Krallık Çağı",
        empire: "İmparatorluk Çağı",
        industrial: "Sanayi Çağı",
        digital_nation: "Dijital Ulus Çağı",
      },
      // Cross-civilization impact events
      crossCiv: {
        knowledge: {
          title: "{{actorName}} Alimleri Çekiyor",
          description: "Alimler {{actorName}}'nin akademilerine katılmak için ayrılıyor. {{stat}} {{impact}} azaldı.",
        },
        trade: {
          title: "{{actorName}} Ticarete Hakim",
          description: "Ticaret yolları {{actorName}}'ye doğru kayıyor. {{stat}} {{impact}} azaldı.",
        },
        power: {
          title: "{{actorName}} Güç Yansıtıyor",
          description: "{{actorName}}'nin askeri genişlemesi sınırlarınızı tehdit ediyor. {{stat}} {{impact}} azaldı.",
        },
        culture: {
          title: "{{actorName}}'nin Kültürel Etkisi",
          description: "{{actorName}}'nin kültürel ihracatı yerel gelenekleri bastırıyor. {{stat}} {{impact}} azaldı.",
        },
      },
      // Era change events
      eraChange: {
        advance: {
          title: "Çağ İlerlemesi",
          description: "Medeniyetiniz yeni bir çağa ilerledi: {{stat}}",
        },
        decline: {
          title: "Çağ Gerilemesi",
          description: "Bilgi kaybı medeniyetinizi geriye itti: {{stat}}",
        },
      },
      // Axes
      axes: {
        knowledge: "Bilgi",
        trade: "Ticaret",
        power: "Güç",
        culture: "Kültür",
      },
      // Era-based Decisions
      decisions: {
        nomadic: {
          knowledge: {
            oralTraditions: { title: "Sözlü Gelenekler", description: "Yaşlılar bilgiyi nasıl koruyacağını tartışıyor.", option1: { text: "Katı sözlü gelenekleri sürdür", effect: "+4 Bilgi, +2 İstikrar", hint: "Nesillerden geçen bilgelik" }, option2: { text: "Taşlara sembolik işaretler geliştir", effect: "+6 Bilgi, -3 İstikrar", hint: "Yenilik değişim getirir" } },
            starReading: { title: "Yıldızları Okumak", description: "Bazıları yıldızların göç yollarını gösterdiğini iddia ediyor.", option1: { text: "Yıldız okuyuculara güven", effect: "+5 Bilgi, +2 Etki", hint: "Gökler bize yol gösterebilir" }, option2: { text: "Geleneksel rotaları takip et", effect: "+4 İstikrar, +2 Refah", hint: "Kanıtlanmış yollar güvenlidir" } },
          },
          trade: {
            tribalExchange: { title: "Kabile Takası", description: "Komşu kabile kürk karşılığında çakmaktaş aletler teklif ediyor.", option1: { text: "Takası kabul et", effect: "+5 Refah, +3 Etki", hint: "Ticaret köprüler kurar" }, option2: { text: "Reddet, kaynakları kabile için sakla", effect: "+4 İstikrar, -2 Refah", hint: "Öz yeterlilik değerlidir" } },
            resourceSharing: { title: "Kaynak Paylaşımı", description: "Sert bir kış yaklaşıyor. Depolanan yiyeceği zayıflarla paylaşır mısın?", option1: { text: "Herkesle eşit paylaş", effect: "+5 İstikrar, +3 Refah", hint: "Fedakarlıkla birlik" }, option2: { text: "En güçlülere öncelik ver", effect: "+6 Refah, -4 İstikrar", hint: "En güçlünün hayatta kalması" } },
          },
          power: {
            chieftainChallenge: { title: "Şefin Meydan Okuması", description: "Genç bir savaşçı yaşlanan şefe liderlik için meydan okuyor.", option1: { text: "Hakimiyet için savaşmalarına izin ver", effect: "+6 Etki, -5 İstikrar", hint: "Güç kanıtlanmalı" }, option2: { text: "Barışçıl bir geçiş için arabuluculuk yap", effect: "+5 İstikrar, +2 Etki", hint: "Güçten bilgelik" } },
            territoryDispute: { title: "Bölge Anlaşmazlığı", description: "Başka bir kabile avlanma alanlarınıza tecavüz ediyor.", option1: { text: "Zorla uzaklaştır", effect: "+8 Etki, -4 Refah, -3 İstikrar", hint: "Bölge savunulmalı" }, option2: { text: "Sınır anlaşması ara", effect: "+4 İstikrar, +2 Bilgi", hint: "Çatışma yerine işbirliği" } },
          },
          culture: {
            ritualPractice: { title: "Ritüel Uygulaması", description: "Şaman atalardan farklı yeni ritüeller öneriyor.", option1: { text: "Antik ritüelleri sürdür", effect: "+6 İstikrar, -2 Bilgi", hint: "Atalar bize rehberlik eder" }, option2: { text: "Yeni ruhani uygulamaları benimse", effect: "+4 Bilgi, +3 Etki, -3 İstikrar", hint: "Ruhlar bizimle evrimleşir" } },
            tribalUnity: { title: "Kabile Birliği", description: "Kabilenin geleceği hakkında anlaşmazlıklar ortaya çıkıyor.", option1: { text: "Uzlaşı için konsey topla", effect: "+7 İstikrar, +2 Refah", hint: "Birlikte daha güçlüyüz" }, option2: { text: "Grupların kendi yollarını izlemesine izin ver", effect: "+5 Etki, -4 İstikrar", hint: "Özgürlük yenilik doğurur" } },
          },
        },
        cityState: {
          knowledge: {
            libraryFunding: { title: "Kütüphane Finansmanı", description: "Bilginler büyük bir kütüphane inşa etmek için fon istiyor.", option1: { text: "Kütüphaneyi inşa et", effect: "+8 Bilgi, -5 Refah", hint: "Bilgi sonsuz zenginliktir" }, option2: { text: "Ticaret altyapısına yatırım yap", effect: "+4 Refah, +2 İstikrar", hint: "Ticaret büyümeyi besler" } },
            foreignScholars: { title: "Yabancı Bilginler", description: "Uzak diyarlardan öğrenmiş adamlar şehrinizde çalışmak istiyor.", option1: { text: "Sıcak karşıla", effect: "+7 Bilgi, +3 Etki, -4 İstikrar", hint: "Yeni bakış açıları zenginleştirir" }, option2: { text: "Erişimlerini nazikçe sınırla", effect: "+5 İstikrar, +2 Bilgi", hint: "Sırlarımızı koru" } },
          },
          trade: {
            marketRegulation: { title: "Pazar Düzenlemesi", description: "Şehir meclisi fiyatları kontrol etmeli mi yoksa tüccarlara bırakmalı mı?", option1: { text: "Fiyat kontrolleri koy", effect: "+6 İstikrar, +3 Refah", hint: "Düzen öngörülebilirlik getirir" }, option2: { text: "Serbest piyasa ticaretine izin ver", effect: "+8 Refah, -5 İstikrar", hint: "Rekabet yeniliği yönlendirir" } },
            tradeTreaty: { title: "Ticaret Anlaşması", description: "Rakip bir şehir karşılıklı ticaret anlaşması öneriyor.", option1: { text: "Anlaşmayı imzala", effect: "+6 Refah, +4 Etki", hint: "Ticarette müttefikler" }, option2: { text: "Bağımsız ticareti sürdür", effect: "+3 Refah, +4 İstikrar", hint: "Öz yeterlilik güçtür" } },
          },
          power: {
            wallConstruction: { title: "Sur İnşaatı", description: "Mühendisler devasa savunma surları öneriyor. Maliyet çok büyük.", option1: { text: "Surları inşa et", effect: "+7 İstikrar, -6 Refah, +3 Etki", hint: "Güvenliğin bedeli var" }, option2: { text: "Diplomasiye yatırım yap", effect: "+4 Refah, +5 Etki", hint: "Dostlar duvarlardan iyidir" } },
            councilPower: { title: "Meclis Gücü", description: "Vatandaş meclisi daha fazla yetki talep ediyor. Arhon direniyor.", option1: { text: "Meclis yetkilerini genişlet", effect: "+5 İstikrar, -3 Etki", hint: "Paylaşılan güç istikrarlı güçtür" }, option2: { text: "Arhonu güçlendir", effect: "+6 Etki, -4 İstikrar", hint: "Güçlü liderlik yol gösterir" } },
          },
          culture: {
            publicFestival: { title: "Halk Festivali", description: "Halk büyük bir festival istiyor. Hazine dar.", option1: { text: "Muhteşem bir kutlama yap", effect: "+6 İstikrar, -4 Refah, +3 Etki", hint: "Neşe halkı birleştirir" }, option2: { text: "Mütevazı bir toplantı yap", effect: "+5 Refah, -2 İstikrar", hint: "Zevk yerine ihtiyat" } },
            templeBuilding: { title: "Tapınak İnşaatı", description: "Rahipler büyük tapınak istiyor. Filozoflar akademi tercih ediyor.", option1: { text: "Tapınağı inşa et", effect: "+8 İstikrar, +2 Bilgi, -5 Refah", hint: "İnanç halkı birleştirir" }, option2: { text: "Akademiyi inşa et", effect: "+6 Refah, -3 İstikrar", hint: "İnançtan akıl" } },
          },
        },
        kingdom: {
          knowledge: {
            royalAcademy: { title: "Kraliyet Akademisi", description: "Taç elit için mi yoksa halka mı eğitim yaymalı?", option1: { text: "Elit akademi kur", effect: "+10 Bilgi, -7 Refah", hint: "Mükemmellik odak gerektirir" }, option2: { text: "Öğrenimi halka yay", effect: "+5 Bilgi, +3 İstikrar, -2 Refah", hint: "Herkes için bilgi" } },
            hereticalTexts: { title: "Sapkın Metinler", description: "Yasaklı kitaplar bilginler arasında dolaşıyor. Kilise eylem talep ediyor.", option1: { text: "Gizlice akademik çalışmaya izin ver", effect: "+8 Bilgi, -6 İstikrar", hint: "Gerçek bastırılamaz" }, option2: { text: "Kitapları alenen yak", effect: "+6 İstikrar, -3 Bilgi", hint: "Düzen korunmalı" } },
          },
          trade: {
            guildSystem: { title: "Lonca Sistemi", description: "Zanaatkarlar güçlü loncalar kurmak istiyor. Soylular etkilerinden korkuyor.", option1: { text: "Loncaların örgütlenmesine izin ver", effect: "+7 Refah, +4 İstikrar", hint: "Örgütlü emek zenginleşir" }, option2: { text: "Zanaatları soylu kontrolünde tut", effect: "+5 Etki, +3 Refah", hint: "Hiyerarşi düzeni korur" } },
            royalMonopoly: { title: "Kraliyet Tekeli", description: "Taç tuz ticaretini ele almayı düşünüyor.", option1: { text: "Tekeli kur", effect: "+10 Refah, -6 İstikrar", hint: "Taç kasaları dolar" }, option2: { text: "Serbest ticaretin devamına izin ver", effect: "+5 İstikrar, +3 Etki", hint: "Mutlu tüccarlar, mutlu krallık" } },
          },
          power: {
            nobleRevolt: { title: "Soylu İsyanı", description: "Güçlü lordlar vergi ödemeyi reddediyor. Orduları var.", option1: { text: "Askeri olarak ez", effect: "+8 Etki, -8 İstikrar, -5 Refah", hint: "Örnekler verilmeli" }, option2: { text: "Tavizler için müzakere et", effect: "+6 İstikrar, -4 Etki", hint: "Uzlaşma barışı korur" } },
            successionCrisis: { title: "Veraset Krizi", description: "Kralın net varisi yok. Birden fazla talep eden ortaya çıkıyor.", option1: { text: "Geleneksel veraseti takip et", effect: "+7 İstikrar, +2 Etki", hint: "Gelenek netlik sağlar" }, option2: { text: "En yeteneklisini seç", effect: "+4 Bilgi, -5 İstikrar, +5 Etki", hint: "Kan yerine liyakat" } },
          },
          culture: {
            royalPatronage: { title: "Kraliyet Himayesi", description: "Sanatçılar taçın desteğini istiyor. Diğerleri askeri harcama istiyor.", option1: { text: "Sanatları cömertçe finanse et", effect: "+7 Etki, +4 Bilgi, -5 Refah", hint: "Kültür medeniyeti tanımlar" }, option2: { text: "Pratik ihtiyaçlara odaklan", effect: "+5 Refah, +3 İstikrar", hint: "Güzellikten önce güvenlik" } },
            religiousReform: { title: "Dini Reform", description: "Reformcular yerleşik kiliseye meydan okuyor. Gerilimler yükseliyor.", option1: { text: "Reformcuları destekle", effect: "+6 Bilgi, -7 İstikrar, +4 Etki", hint: "Değişim ilerleme getirir" }, option2: { text: "Eski inancı savun", effect: "+8 İstikrar, -2 Bilgi", hint: "Gelenek aracılığıyla birlik" } },
          },
        },
        empire: {
          knowledge: {
            imperialUniversity: { title: "İmparatorluk Üniversitesi", description: "İmparatorluk öğrenimi tek büyük kurumda merkezileştirmeli mi?", option1: { text: "İmparatorluk üniversitesi kur", effect: "+12 Bilgi, -8 Refah", hint: "Merkezileştirilmiş mükemmellik" }, option2: { text: "Bölgesel akademileri destekle", effect: "+6 Bilgi, +4 İstikrar, -3 Refah", hint: "Dağıtılmış bilgelik" } },
            provincialSchools: { title: "Eyalet Okulları", description: "Uzak eyaletlerde eğitim yok. Okul inşa etmek pahalı.", option1: { text: "Her yere okul inşa et", effect: "+8 Bilgi, +5 İstikrar, -6 Refah", hint: "Eğitim imparatorluğu birleştirir" }, option2: { text: "Kaynakları başkente odakla", effect: "+6 Etki, -4 İstikrar", hint: "Eşitlik yerine mükemmellik" } },
          },
          trade: {
            imperialTrade: { title: "İmparatorluk Ticaret Yolları", description: "Yeni ticaret yolları büyük servet getirebilir ama askeri koruma gerektirir.", option1: { text: "Korumalı ticaret yolları kur", effect: "+12 Refah, +5 Etki, -6 İstikrar", hint: "Ticaret güçtür" }, option2: { text: "Mevcut yolları pekiştir", effect: "+6 İstikrar, +4 Refah", hint: "Sahip olduğumuzda güvenlik" } },
            taxReform: { title: "Vergi Reformu", description: "Eyaletler adaletsiz vergilendirmeden şikayet ediyor.", option1: { text: "Bölgesel vergi esnekliğine izin ver", effect: "+8 Refah, -5 İstikrar", hint: "Yerel ihtiyaçlar farklıdır" }, option2: { text: "Tek tip vergilendirmeyi sürdür", effect: "+7 İstikrar, +4 Etki", hint: "İmparatorluk birlik demektir" } },
          },
          power: {
            provincialRevolt: { title: "Eyalet İsyanı", description: "Uzak bir eyalet bağımsızlık ilan ediyor. Tepki saltanatını tanımlayacak.", option1: { text: "İsyanı tamamen ez", effect: "+10 Etki, -10 İstikrar, -8 Refah", hint: "Korku düzeni korur" }, option2: { text: "Özerklik için müzakere et", effect: "+8 İstikrar, -6 Etki", hint: "Esnek imparatorluklar dayanır" } },
            militaryExpansion: { title: "Askeri Genişleme", description: "Generaller zengin komşuların fethini teşvik ediyor. Ordu hazır.", option1: { text: "Seferi başlat", effect: "+15 Etki, -10 Refah, -5 İstikrar", hint: "İmparatorluk büyümeli" }, option2: { text: "İç kalkınmaya odaklan", effect: "+6 İstikrar, +5 Refah, +3 Etki", hint: "Refah yoluyla güç" } },
          },
          culture: {
            imperialCult: { title: "İmparatorluk Kültü", description: "Danışmanlar imparatoru ilahi statüye yükseltmeyi öneriyor.", option1: { text: "İmparatorluk kültünü kur", effect: "+10 İstikrar, +5 Etki, -4 Bilgi", hint: "İlahilik itaat emreder" }, option2: { text: "Fani hükümdar kal", effect: "+6 Bilgi, -5 İstikrar", hint: "Alçakgönüllülüğün ödülleri var" } },
            culturalAssimilation: { title: "Kültürel Asimilasyon", description: "Fethedilen halklar imparatorluk kültürünü mü benimsemeli yoksa geleneklerini mi korumalı?", option1: { text: "Kültürel birliği zorla", effect: "+8 İstikrar, +4 Etki, -3 Bilgi", hint: "Bir imparatorluk, bir kültür" }, option2: { text: "Kültürel çeşitliliğe izin ver", effect: "+5 Bilgi, +6 Etki, -4 İstikrar", hint: "Bir bahçede çok çiçek" } },
          },
        },
        industrial: {
          knowledge: {
            researchFunding: { title: "Araştırma Finansmanı", description: "Bilim insanları iddialı araştırma programları için büyük fon istiyor.", option1: { text: "İleri araştırmayı finanse et", effect: "+15 Bilgi, -10 Refah", hint: "Yenilik yatırım gerektirir" }, option2: { text: "Uygulamalı bilimlere odaklan", effect: "+8 Refah, +5 Bilgi", hint: "Pratik ilerleme" } },
            educationReform: { title: "Eğitim Reformu", description: "Eğitim evrensel mi olmalı yoksa vasıflı işçi yetiştirmeye mi odaklanmalı?", option1: { text: "Evrensel kamu eğitimi", effect: "+12 Bilgi, +6 İstikrar, -8 Refah", hint: "Eğitimli vatandaşlar ulus inşa eder" }, option2: { text: "Mesleki eğitime odaklan", effect: "+8 Bilgi, +4 Etki", hint: "Beceriler sanayiyi yönlendirir" } },
          },
          trade: {
            factoryRegulation: { title: "Fabrika Düzenlemesi", description: "İşçiler daha iyi koşullar talep ediyor. Fabrika sahipleri ayrılmakla tehdit ediyor.", option1: { text: "İşçi korumalarını uygula", effect: "+8 İstikrar, -6 Refah", hint: "Mutlu işçiler verimlidir" }, option2: { text: "İş özgürlüğünü sürdür", effect: "+12 Refah, -8 İstikrar", hint: "Sanayi büyümeli" } },
            railwayExpansion: { title: "Demiryolu Genişlemesi", description: "Demiryolları ulusu birleştirebilir ama büyük yatırım gerektirir.", option1: { text: "Ulusal demiryolu inşa et", effect: "+10 Refah, +6 Etki, -4 İstikrar", hint: "Bağlantı güçtür" }, option2: { text: "Özel şirketlerin inşa etmesine izin ver", effect: "+5 İstikrar, +4 Refah", hint: "Piyasa çözümleri işler" } },
          },
          power: {
            laborMovement: { title: "İşçi Hareketi", description: "İşçiler sendikalar örgütlüyor ve haklar talep ediyor.", option1: { text: "Sendika haklarını tanı", effect: "+10 İstikrar, -8 Refah, -4 Etki", hint: "Toplumsal barışın değeri var" }, option2: { text: "Hareketi bastır", effect: "+8 Refah, -10 İstikrar", hint: "Kontrol yoluyla düzen" } },
            colonialPolicy: { title: "Sömürge Politikası", description: "Denizaşırı topraklar kaynak sunuyor ama yönetim gerektiriyor.", option1: { text: "Sömürge varlıklarını genişlet", effect: "+12 Etki, +8 Refah, -6 İstikrar", hint: "İmparatorluk zenginlik getirir" }, option2: { text: "Yurt içi kalkınmaya odaklan", effect: "+6 İstikrar, +4 Bilgi, -5 Etki", hint: "Önce vatan" } },
          },
          culture: {
            urbanization: { title: "Kentleşme", description: "Şehirler hızla büyüyor. Kırsal gelenekler soluyor.", option1: { text: "Kentsel büyümeyi benimse", effect: "+10 Refah, +5 Bilgi, -7 İstikrar", hint: "Şehirler gelecektir" }, option2: { text: "Kırsal toplulukları koru", effect: "+6 İstikrar, +3 Refah", hint: "Kökler önemlidir" } },
            nationalIdentity: { title: "Ulusal Kimlik", description: "Ulus bu yeni sanayi çağında kendini nasıl tanımlamalı?", option1: { text: "Ortak mirası vurgula", effect: "+10 İstikrar, +6 Etki, -4 Bilgi", hint: "Tarih aracılığıyla birlik" }, option2: { text: "İlerici değerleri benimse", effect: "+6 Bilgi, +4 Etki, -5 İstikrar", hint: "Geriye değil ileriye" } },
          },
        },
        digital: {
          knowledge: {
            aiDevelopment: { title: "Yapay Zeka Geliştirme", description: "Yapay zeka dönüşüm vaat ediyor. Riskler bilinmiyor.", option1: { text: "Agresif YZ geliştirmesi yap", effect: "+18 Bilgi, -12 Refah, -6 İstikrar", hint: "Liderlik et ya da geride kal" }, option2: { text: "Düzenlemelerle dikkatli YZ geliştir", effect: "+10 Bilgi, +5 İstikrar, -5 Refah", hint: "Dikkatli ilerleme" } },
            openSource: { title: "Açık Kaynak Hareketi", description: "Teknoloji özgürce mi paylaşılmalı yoksa mülk olarak mı korunmalı?", option1: { text: "Açık kaynak girişimlerini destekle", effect: "+12 Bilgi, +8 Etki, -6 Refah", hint: "Paylaşım ilerlemeyi hızlandırır" }, option2: { text: "Fikri mülkiyeti koru", effect: "+10 Refah, -4 Etki", hint: "Yenilik teşvik gerektirir" } },
          },
          trade: {
            cryptoRegulation: { title: "Kripto Para Düzenlemesi", description: "Dijital para birimleri geleneksel finansa meydan okuyor.", option1: { text: "Kriptoyu düzenle ve entegre et", effect: "+8 İstikrar, +4 Refah, +3 Etki", hint: "Kontrollü yenilik" }, option2: { text: "Serbest kripto piyasalarına izin ver", effect: "+12 Refah, -8 İstikrar, +5 Etki", hint: "Piyasa karar versin" } },
            platformMonopoly: { title: "Platform Tekeli", description: "Teknoloji devleri dijital ekonomiye hakim. Parçalanmalı mı?", option1: { text: "Tekelleri parçala", effect: "+6 İstikrar, +4 Etki, -5 Refah", hint: "Rekabet sağlıklıdır" }, option2: { text: "Şampiyonların büyümesine izin ver", effect: "+10 Refah, +5 Bilgi, -6 İstikrar", hint: "Ölçek verimlilik yaratır" } },
          },
          power: {
            cyberWarfare: { title: "Siber Savaş", description: "Dijital saldırılar altyapıyı tehdit ediyor. Nasıl yanıt vermeliyiz?", option1: { text: "Saldırı siber yetenekleri inşa et", effect: "+12 Etki, +8 Bilgi, -8 İstikrar", hint: "Saldırı en iyi savunmadır" }, option2: { text: "Siber savunmaya odaklan", effect: "+8 İstikrar, +6 Etki", hint: "Önce koruma" } },
            surveillance: { title: "Dijital Gözetim", description: "Teknoloji vatandaşların benzeri görülmemiş izlenmesini mümkün kılıyor.", option1: { text: "Gözetim programlarını genişlet", effect: "+12 İstikrar, +6 Etki, -5 Bilgi", hint: "İzleme yoluyla güvenlik" }, option2: { text: "Dijital gizliliği koru", effect: "+8 Bilgi, -6 İstikrar, +4 Etki", hint: "Özgürlük gizlilik gerektirir" } },
          },
          culture: {
            virtualReality: { title: "Sanal Gerçeklik", description: "VR dünyaları kaçış sunuyor ama gerçekliği bulanıklaştırıyor.", option1: { text: "Sanal deneyimleri benimse", effect: "+10 Bilgi, +8 Refah, -7 İstikrar", hint: "Yeni sınırlar bekliyor" }, option2: { text: "Gerçek dünya etkileşimini teşvik et", effect: "+6 İstikrar, +4 Bilgi", hint: "Gerçeklik önemlidir" } },
            digitalIdentity: { title: "Dijital Kimlik", description: "Vatandaşlar devlet kontrolünde birleşik dijital kimliklere sahip olmalı mı?", option1: { text: "Dijital kimlik uygula", effect: "+10 İstikrar, +6 Etki, -4 Bilgi", hint: "Verimlilik ve güvenlik" }, option2: { text: "Merkezi olmayan kimliğe izin ver", effect: "+8 Bilgi, +5 Etki, -6 İstikrar", hint: "Bireysel kontrol" } },
          },
        },
        // Legacy format (era-less) for backward compatibility
        knowledge: {
          scholarsDilemma: { title: "Bilginin İkilemi", description: "Krallığınızın en parlak zihinleri iki araştırma yolu öneriyor.", option1: { text: "Doğa felsefesi üzerine teorik araştırmayı finanse et", effect: "+5 Bilgi, -3 Refah", hint: "Gelecekteki yeniliklerin kilidini açabilir" }, option2: { text: "Tarım için pratik uygulamalara odaklan", effect: "+3 Refah, +2 Bilgi", hint: "Anlık kazanımlar" } },
          foreignTexts: { title: "Yabancı Metinler Keşfedildi", description: "Tüccarlar uzak diyarlardan antik el yazmaları getiriyor.", option1: { text: "Yeni bilgiyi açıkça benimse", effect: "+8 Bilgi, -5 İstikrar", hint: "İlerleme genellikle büyüme sancılarıyla gelir" }, option2: { text: "Gizlice çalış, kamuoyunda gelenekleri sürdür", effect: "+4 Bilgi, +2 İstikrar", hint: "Gizli bilgi, gizli güçler doğurur" } },
        },
        trade: {
          merchantProposal: { title: "Tüccarın Teklifi", description: "Zengin bir tüccar loncası, siyasi etki karşılığında özel ticaret hakları teklif ediyor.", option1: { text: "Anında zenginlik için anlaşmayı kabul et", effect: "+8 Refah, -4 İstikrar", hint: "Altın konuşur, ama sesi kim kontrol ediyor?" }, option2: { text: "Reddet ve ticaretin devlet kontrolünü sürdür", effect: "+4 İstikrar, -2 Refah", hint: "Kontrolün de kendi para birimi var" } },
          distantMarkets: { title: "Uzak Pazarlar", description: "Kaşifler tehlikeli suların ötesinde zengin ticaret fırsatları bildiriyor.", option1: { text: "Seferi devlet kaynaklarıyla finanse et", effect: "+2 Etki, -10 veya +15 Refah riski", hint: "Talih cesurların yanında" }, option2: { text: "Özel tüccarların riski üstlenmesine izin ver", effect: "+3 İstikrar, potansiyel +5 Refah sonra", hint: "Güvenli yollar nadiren büyüklüğe götürür" } },
        },
        power: {
          borderDispute: { title: "Sınır Anlaşmazlığı", description: "Komşu bir bölge sınır iddialarınıza itiraz ediyor.", option1: { text: "Ezici güçle yürü", effect: "+10 Etki, -8 İstikrar, -5 Refah", hint: "Zafer tarihi yazar" }, option2: { text: "Güçlü bir konumdan müzakere et", effect: "+5 Etki, +3 İstikrar", hint: "Diplomasi, başka araçlarla savaştır" } },
          generalAmbition: { title: "Generalin Hırsı", description: "En başarılı generaliniz askerler arasında popüler oluyor.", option1: { text: "Onu onur - ve gözetim - konumuna terfi ettir", effect: "+4 Etki, +2 İstikrar", hint: "Dostlarını yakın tut, rakiplerini daha yakın" }, option2: { text: "Tehdit olmadan komutanlığını elinden al", effect: "-6 Etki, +5 İstikrar", hint: "Paranoya, öngörünün başka bir adıdır" } },
        },
        culture: {
          festivalQuestion: { title: "Festival Sorusu", description: "Antik hasat festivali yaklaşıyor.", option1: { text: "Gençlere hitap etmek için kutlamaları modernleştir", effect: "+4 Bilgi, -3 İstikrar", hint: "Değişim tek sabittir" }, option2: { text: "Antik gelenekleri katı bir şekilde koru", effect: "+5 İstikrar, -2 Bilgi", hint: "Eski yolların kendi bilgeliği var" } },
          foreignArtists: { title: "Yabancı Sanatçılar", description: "Rakip bir medeniyetten ünlü sanatçılar topraklarınıza sığınmak istiyor.", option1: { text: "Onları ve tartışmalı sanatlarını karşıla", effect: "+6 Etki, +3 Bilgi, -4 İstikrar", hint: "Sanat toplumun aynasıdır" }, option2: { text: "Nazikçe reddet, kültürel saflığı koru", effect: "+4 İstikrar, -3 Etki", hint: "Duvarlar korur, ama aynı zamanda izole eder" } },
        },
      },
      // Wallet
      wallet: {
        connect: "Cüzdan Bağla",
        connected: "Bağlı",
        disconnect: "Bağlantıyı Kes",
        noWallet: "Cüzdan Bulunamadı",
        noWalletDesc: "Lütfen MetaMask veya başka bir Web3 cüzdan yükleyin",
        connectionFailed: "Bağlantı Başarısız",
        couldNotConnect: "Cüzdan bağlanamadı",
        copyAddress: "Adresi Kopyala",
        wrongNetwork: "Yanlış Ağ",
        switchToBase: "Lütfen Base ağına geçin",
        switchNetwork: "Base'e Geç",
        signing: "İmzalanıyor...",
        txRejected: "İşlem reddedildi",
      },
      // Events
      events: {
        bountifulHarvest: {
          title: "Bereketli Hasat",
          description: "Uygun hava koşulları topraklarınızı bol mahsulle kutsadı.",
        },
        plagueOutbreak: {
          title: "Veba Salgını",
          description: "Gizemli bir hastalık şehirlerinize yayılıyor.",
        },
        scholarsBreakthrough: {
          title: "Bilginin Keşfi",
          description: "Bilginlerinizden biri önemli bir keşif yaptı.",
        },
        politicalIntrigue: {
          title: "Siyasi Entrika",
          description: "Sarayda komplo söylentileri dolaşıyor.",
        },
        culturalRenaissance: {
          title: "Kültürel Rönesans",
          description: "Medeniyetiniz sanat ve fikirlerin çiçek açmasını yaşıyor.",
        },
        ageOfDiscovery: {
          title: "Keşifler Çağı",
          description: "Dünya genelinde yeni topraklar ve halklar keşfediliyor.",
        },
        greatConflict: {
          title: "Büyük Çatışma",
          description: "Birden fazla bölgede savaşlar sürüyor, ticaret ve istikrarı bozuyor.",
        },
        goldenAgeOfTrade: {
          title: "Ticaretin Altın Çağı",
          description: "Medeniyetler arası yeni ticaret yolları açıldıkça refah yayılıyor.",
        },
      },
      // Stat names for display
      statNames: {
        stability: "İstikrar",
        influence: "Etki",
        knowledge: "Bilgi",
        prosperity: "Refah",
      },
      // Header
      header: {
        language: "Dil",
        theme: "Tema",
        light: "Aydınlık",
        dark: "Karanlık",
      },
      // Errors
      errors: {
        loadFailed: "Oyun Yüklenemedi",
        tryAgain: "Tekrar Dene",
        civilizationFounded: "Medeniyet Kuruldu!",
        journeyBegins: "Tarih boyunca yolculuğun şimdi başlıyor.",
        foundFailed: "Medeniyet Kurulamadı",
        decisionMade: "Karar Verildi",
        historyAltered: "Tarihin akışı değiştirildi.",
        decisionFailed: "Karar Verilemedi",
        speedUpFailed: "Hızlandırma Başarısız",
      },
    },
  },
  es: {
    translation: {
      // Landing page
      hero: {
        badge: "Juego de Estrategia Onchain",
        title1: "Civilización",
        title2: "Onchain",
        subtitle: "Da forma a la historia a través de momentos decisivos. Una decisión cada 6 horas. Sin farming. Sin grinding. Solo el peso de las consecuencias.",
        startButton: "Comienza Tu Legado",
        continueButton: "Continúa Tu Legado",
        newGameButton: "Nuevo Legado",
        learnMore: "Más Información",
      },
      features: {
        title: "Un Nuevo Tipo de Estrategia",
        subtitle: "No eres un personaje. No eres un constructor. Eres la mano invisible que guía tu civilización a través del tiempo.",
        decision: {
          title: "Decisiones de 6 Horas",
          description: "Cada 6 horas, enfrentas una elección significativa. Las decisiones son irreversibles y dan forma al destino de tu civilización.",
        },
        noGrind: {
          title: "Sin Grinding",
          description: "Sin farming, sin reflejos, sin clics interminables. Solo pensamiento cuidadoso y paciencia para ver las consecuencias.",
        },
        sharedWorld: {
          title: "Mundo Compartido",
          description: "Todas las civilizaciones comparten un único estado mundial. Tus acciones afectan tendencias globales que resuenan en la historia.",
        },
        history: {
          title: "Historia Viva",
          description: "Tu NFT de civilización es un registro vivo - cada decisión, cada era, cada auge y caída preservados onchain.",
        },
        globalEvents: {
          title: "Eventos Globales",
          description: "Cuando el comportamiento colectivo alcanza umbrales, emergen eventos que alteran el mundo.",
        },
        eternal: {
          title: "Civilizaciones Eternas",
          description: "Las civilizaciones nunca mueren. Pueden colapsar, entrar en edades oscuras, pero su historia y potencial permanecen para siempre.",
        },
      },
      stats: {
        title: "Cuatro Pilares del Poder",
        subtitle: "Cada civilización está definida por cuatro atributos fundamentales, moldeados únicamente por las decisiones que tomas.",
        stability: {
          name: "Estabilidad",
          description: "Cohesión interna y resistencia al caos",
        },
        influence: {
          name: "Influencia",
          description: "Poder blando y peso diplomático",
        },
        knowledge: {
          name: "Conocimiento",
          description: "Avance científico y cultural",
        },
        prosperity: {
          name: "Prosperidad",
          description: "Riqueza económica y recursos",
        },
      },
      cta: {
        title: "¿Listo para Dar Forma a la Historia?",
        subtitle: "Funda tu civilización hoy. Tu primera decisión te espera.",
        button: "Funda Tu Civilización",
      },
      footer: {
        text: "Civilización Onchain - Un Juego de Estrategia Nativo de Farcaster",
      },
      // Create civilization
      create: {
        title: "Funda Tu Civilización",
        subtitle: "Nombra tu civilización y comienza tu viaje a través de las eras. Tus decisiones darán forma a la historia.",
        nameLabel: "Nombre de Civilización",
        namePlaceholder: "ej. El Imperio Eterno",
        nameDescription: "Elige un nombre que resuene a través de las eras",
        mottoLabel: "Lema de Civilización",
        mottoOptional: "(opcional)",
        mottoPlaceholder: "ej. A través del conocimiento, prevalecemos",
        mottoDescription: "Un principio guía para tu pueblo",
        submitButton: "Fundar Civilización",
        submitting: "Fundando...",
        startingStats: "Estadísticas Iniciales: 50 Estabilidad, 50 Influencia, 50 Conocimiento, 50 Prosperidad",
        startingEra: "Era: Era Nómada",
      },
      // Game
      game: {
        decisionAvailable: "Decisión Disponible",
        nextDecision: "Próxima decisión",
        founded: "Fundada",
        traits: "Rasgos",
        noTraits: "Sin rasgos desarrollados aún",
        hiddenAspects: "Aspectos Ocultos",
        worldState: "Estado Mundial",
        civilizations: "Civilizaciones en el Mundo",
        viewAllCivilizations: "Ver Todas las Civilizaciones",
        noCivilizations: "Aún no se han fundado civilizaciones",
        decisionsCount: "Decisiones Tomadas",
        closeModal: "Cerrar",
        activeGlobalEvents: "Eventos Globales Activos",
        decisionHistory: "Historial de Decisiones",
        noDecisions: "Sin decisiones tomadas aún",
        historyRecorded: "La historia de tu civilización se registrará aquí",
        total: "total",
        recentEvents: "Eventos Recientes",
        menu: {
          civilization: "Civilización",
          decision: "Decisión",
          history: "Historia",
          world: "Mundo",
          events: "Eventos",
        },
        noEvents: "Sin eventos recientes",
        eventsAppear: "Los eventos que afectan tu civilización aparecerán aquí",
        global: "Global",
        personal: "Personal",
        waitingTitle: "Esperando Próxima Decisión",
        waitingText: "Las ruedas de la historia giran lentamente. Tu próxima oportunidad de dar forma al destino de tu civilización llegará pronto.",
        waitingPatience: "El tiempo fluye, los imperios surgen y caen. Sé paciente, líder.",
        confirmDecision: "Confirmar Esta Decisión",
        confirmOnChain: "Confirmar En Cadena",
        processing: "Procesando...",
        cancel: "Cancelar",
        decisionIrreversible: "Las decisiones son irreversibles y dan forma al destino de tu civilización",
        viewOnChain: "Ver en Base",
        speedUp: "Acelerar",
        speedingUp: "Procesando...",
        speedUpHint: "Paga para saltarte el tiempo de espera y obtener tu próxima decisión inmediatamente",
        speedUpSuccess: "Aceleración Exitosa",
        newDecisionReady: "¡Tu próxima decisión está lista!",
      },
      wallet: {
        signing: "Firmando...",
        txRejected: "Transacción rechazada",
        switchToBase: "Por favor cambia a la red Base",
      },
      // Global trends
      trends: {
        globalTrust: "Confianza Global",
        conflictLevel: "Nivel de Conflicto",
        innovation: "Innovación",
        centralization: "Centralización",
        low: "Bajo",
        moderate: "Moderado",
        high: "Alto",
        extreme: "Extremo",
      },
      // Eras
      eras: {
        nomadic: "Era Nómada",
        city_state: "Era Ciudad-Estado",
        kingdom: "Era del Reino",
        empire: "Era del Imperio",
        industrial: "Era Industrial",
        digital_nation: "Era Nación Digital",
      },
      // Cross-civilization impact events
      crossCiv: {
        knowledge: {
          title: "{{actorName}} Atrae Eruditos",
          description: "Los eruditos se van para unirse a las academias de {{actorName}}. Tu {{stat}} disminuyó en {{impact}}.",
        },
        trade: {
          title: "{{actorName}} Domina el Comercio",
          description: "Las rutas comerciales se desplazan hacia {{actorName}}. Tu {{stat}} disminuyó en {{impact}}.",
        },
        power: {
          title: "{{actorName}} Proyecta Poder",
          description: "La expansión militar de {{actorName}} amenaza tus fronteras. Tu {{stat}} disminuyó en {{impact}}.",
        },
        culture: {
          title: "Influencia Cultural de {{actorName}}",
          description: "Las exportaciones culturales de {{actorName}} abruman las tradiciones locales. Tu {{stat}} disminuyó en {{impact}}.",
        },
      },
      // Era change events
      eraChange: {
        advance: {
          title: "Avance de Era",
          description: "Tu civilización ha avanzado a una nueva era: {{stat}}",
        },
        decline: {
          title: "Regresión de Era",
          description: "La pérdida de conocimiento ha empujado tu civilización de vuelta a: {{stat}}",
        },
      },
      // Axes
      axes: {
        knowledge: "Conocimiento",
        trade: "Comercio",
        power: "Poder",
        culture: "Cultura",
      },
      // Decisions
      // Era-based Decisions
      decisions: {
        nomadic: {
          knowledge: {
            oralTraditions: { title: "Tradiciones Orales", description: "Los ancianos debaten cómo preservar el conocimiento.", option1: { text: "Mantener tradiciones orales estrictas", effect: "+4 Conocimiento, +2 Estabilidad", hint: "Sabiduría transmitida por generaciones" }, option2: { text: "Desarrollar marcas simbólicas en piedras", effect: "+6 Conocimiento, -3 Estabilidad", hint: "La innovación trae cambio" } },
            starReading: { title: "Lectura de Estrellas", description: "Algunos afirman que las estrellas guían las rutas de migración.", option1: { text: "Confiar en los lectores de estrellas", effect: "+5 Conocimiento, +2 Influencia", hint: "Los cielos pueden guiarnos" }, option2: { text: "Seguir rutas tradicionales", effect: "+4 Estabilidad, +2 Prosperidad", hint: "Los caminos probados son seguros" } },
          },
          trade: {
            tribalExchange: { title: "Intercambio Tribal", description: "Una tribu vecina ofrece intercambiar pieles por herramientas de pedernal.", option1: { text: "Aceptar el intercambio", effect: "+5 Prosperidad, +3 Influencia", hint: "El comercio construye puentes" }, option2: { text: "Rechazar, mantener recursos para la tribu", effect: "+4 Estabilidad, -2 Prosperidad", hint: "La autosuficiencia tiene valor" } },
            resourceSharing: { title: "Compartir Recursos", description: "Se acerca un invierno duro. ¿Compartes la comida almacenada con los más débiles?", option1: { text: "Compartir igualmente con todos", effect: "+5 Estabilidad, +3 Prosperidad", hint: "Unidad a través del sacrificio" }, option2: { text: "Priorizar a los más fuertes", effect: "+6 Prosperidad, -4 Estabilidad", hint: "Supervivencia del más apto" } },
          },
          power: {
            chieftainChallenge: { title: "Desafío al Jefe", description: "Un joven guerrero desafía al jefe envejecido por el liderazgo.", option1: { text: "Dejar que luchen por el dominio", effect: "+6 Influencia, -5 Estabilidad", hint: "La fuerza debe probarse" }, option2: { text: "Mediar una transición pacífica", effect: "+5 Estabilidad, +2 Influencia", hint: "Sabiduría sobre fuerza" } },
            territoryDispute: { title: "Disputa Territorial", description: "Otra tribu invade tus terrenos de caza.", option1: { text: "Expulsarlos por la fuerza", effect: "+8 Influencia, -4 Prosperidad, -3 Estabilidad", hint: "El territorio debe defenderse" }, option2: { text: "Buscar un acuerdo de límites", effect: "+4 Estabilidad, +2 Conocimiento", hint: "Cooperación sobre conflicto" } },
          },
          culture: {
            ritualPractice: { title: "Práctica Ritual", description: "El chamán propone nuevos rituales diferentes a los ancestrales.", option1: { text: "Mantener rituales antiguos", effect: "+6 Estabilidad, -2 Conocimiento", hint: "Los ancestros nos guían" }, option2: { text: "Abrazar nuevas prácticas espirituales", effect: "+4 Conocimiento, +3 Influencia, -3 Estabilidad", hint: "Los espíritus evolucionan con nosotros" } },
            tribalUnity: { title: "Unidad Tribal", description: "Surgen desacuerdos sobre el futuro de la tribu.", option1: { text: "Convocar un consejo para consenso", effect: "+7 Estabilidad, +2 Prosperidad", hint: "Juntos somos más fuertes" }, option2: { text: "Dejar que las facciones sigan sus propios caminos", effect: "+5 Influencia, -4 Estabilidad", hint: "La libertad genera innovación" } },
          },
        },
        cityState: {
          knowledge: {
            libraryFunding: { title: "Financiamiento de Biblioteca", description: "Los eruditos piden fondos para construir una gran biblioteca.", option1: { text: "Construir la biblioteca", effect: "+8 Conocimiento, -5 Prosperidad", hint: "El conocimiento es riqueza eterna" }, option2: { text: "Invertir en infraestructura comercial", effect: "+4 Prosperidad, +2 Estabilidad", hint: "El comercio impulsa el crecimiento" } },
            foreignScholars: { title: "Eruditos Extranjeros", description: "Hombres sabios de tierras lejanas buscan estudiar en tu ciudad.", option1: { text: "Darles la bienvenida calurosamente", effect: "+7 Conocimiento, +3 Influencia, -4 Estabilidad", hint: "Nuevas perspectivas enriquecen" }, option2: { text: "Limitar su acceso educadamente", effect: "+5 Estabilidad, +2 Conocimiento", hint: "Proteger nuestros secretos" } },
          },
          trade: {
            marketRegulation: { title: "Regulación del Mercado", description: "¿Debería el consejo controlar los precios o dejar que los comerciantes los fijen?", option1: { text: "Establecer controles de precios", effect: "+6 Estabilidad, +3 Prosperidad", hint: "El orden trae previsibilidad" }, option2: { text: "Permitir comercio de libre mercado", effect: "+8 Prosperidad, -5 Estabilidad", hint: "La competencia impulsa la innovación" } },
            tradeTreaty: { title: "Tratado Comercial", description: "Una ciudad rival propone un acuerdo comercial mutuo.", option1: { text: "Firmar el tratado", effect: "+6 Prosperidad, +4 Influencia", hint: "Aliados en el comercio" }, option2: { text: "Mantener comercio independiente", effect: "+3 Prosperidad, +4 Estabilidad", hint: "La autosuficiencia es fuerza" } },
          },
          power: {
            wallConstruction: { title: "Construcción de Murallas", description: "Los ingenieros proponen murallas defensivas masivas. El costo sería enorme.", option1: { text: "Construir las murallas", effect: "+7 Estabilidad, -6 Prosperidad, +3 Influencia", hint: "La seguridad tiene su precio" }, option2: { text: "Invertir en diplomacia", effect: "+4 Prosperidad, +5 Influencia", hint: "Los amigos son mejores que las murallas" } },
            councilPower: { title: "Poder del Consejo", description: "El consejo ciudadano exige más autoridad. El arconte resiste.", option1: { text: "Expandir poderes del consejo", effect: "+5 Estabilidad, -3 Influencia", hint: "El poder compartido es poder estable" }, option2: { text: "Fortalecer al arconte", effect: "+6 Influencia, -4 Estabilidad", hint: "El liderazgo fuerte guía" } },
          },
          culture: {
            publicFestival: { title: "Festival Público", description: "El pueblo pide un gran festival. El tesoro está ajustado.", option1: { text: "Celebrar una magnífica celebración", effect: "+6 Estabilidad, -4 Prosperidad, +3 Influencia", hint: "La alegría une al pueblo" }, option2: { text: "Celebrar una reunión modesta", effect: "+5 Prosperidad, -2 Estabilidad", hint: "Prudencia sobre placer" } },
            templeBuilding: { title: "Construcción del Templo", description: "Los sacerdotes piden un gran templo. Los filósofos prefieren una academia.", option1: { text: "Construir el templo", effect: "+8 Estabilidad, +2 Conocimiento, -5 Prosperidad", hint: "La fe une al pueblo" }, option2: { text: "Construir la academia", effect: "+6 Prosperidad, -3 Estabilidad", hint: "Razón sobre fe" } },
          },
        },
        kingdom: {
          knowledge: {
            royalAcademy: { title: "Academia Real", description: "¿Debería la corona establecer una academia para la élite o difundir la educación?", option1: { text: "Establecer academia de élite", effect: "+10 Conocimiento, -7 Prosperidad", hint: "La excelencia requiere enfoque" }, option2: { text: "Difundir el aprendizaje al pueblo", effect: "+5 Conocimiento, +3 Estabilidad, -2 Prosperidad", hint: "Conocimiento para todos" } },
            hereticalTexts: { title: "Textos Heréticos", description: "Libros prohibidos circulan entre los eruditos. La iglesia exige acción.", option1: { text: "Permitir estudio académico en secreto", effect: "+8 Conocimiento, -6 Estabilidad", hint: "La verdad no puede suprimirse" }, option2: { text: "Quemar los libros públicamente", effect: "+6 Estabilidad, -3 Conocimiento", hint: "El orden debe mantenerse" } },
          },
          trade: {
            guildSystem: { title: "Sistema de Gremios", description: "Los artesanos quieren formar gremios poderosos. Los nobles temen su influencia.", option1: { text: "Permitir que los gremios se organicen", effect: "+7 Prosperidad, +4 Estabilidad", hint: "El trabajo organizado prospera" }, option2: { text: "Mantener los oficios bajo control noble", effect: "+5 Influencia, +3 Prosperidad", hint: "La jerarquía mantiene el orden" } },
            royalMonopoly: { title: "Monopolio Real", description: "La corona considera tomar control del comercio de sal.", option1: { text: "Establecer el monopolio", effect: "+10 Prosperidad, -6 Estabilidad", hint: "Las arcas de la corona se llenan" }, option2: { text: "Permitir que el libre comercio continúe", effect: "+5 Estabilidad, +3 Influencia", hint: "Mercaderes felices, reino feliz" } },
          },
          power: {
            nobleRevolt: { title: "Revuelta Noble", description: "Señores poderosos se niegan a pagar impuestos. Tienen ejércitos.", option1: { text: "Aplastarlos militarmente", effect: "+8 Influencia, -8 Estabilidad, -5 Prosperidad", hint: "Deben hacerse ejemplos" }, option2: { text: "Negociar concesiones", effect: "+6 Estabilidad, -4 Influencia", hint: "El compromiso preserva la paz" } },
            successionCrisis: { title: "Crisis de Sucesión", description: "El rey no tiene heredero claro. Surgen múltiples pretendientes.", option1: { text: "Seguir sucesión tradicional", effect: "+7 Estabilidad, +2 Influencia", hint: "La tradición proporciona claridad" }, option2: { text: "Elegir al más capaz", effect: "+4 Conocimiento, -5 Estabilidad, +5 Influencia", hint: "Mérito sobre sangre" } },
          },
          culture: {
            royalPatronage: { title: "Patrocinio Real", description: "Los artistas buscan el apoyo de la corona. Otros quieren gasto militar.", option1: { text: "Financiar las artes generosamente", effect: "+7 Influencia, +4 Conocimiento, -5 Prosperidad", hint: "La cultura define la civilización" }, option2: { text: "Enfocarse en necesidades prácticas", effect: "+5 Prosperidad, +3 Estabilidad", hint: "Seguridad antes que belleza" } },
            religiousReform: { title: "Reforma Religiosa", description: "Los reformadores desafían a la iglesia establecida. Las tensiones aumentan.", option1: { text: "Apoyar a los reformadores", effect: "+6 Conocimiento, -7 Estabilidad, +4 Influencia", hint: "El cambio trae progreso" }, option2: { text: "Defender la fe antigua", effect: "+8 Estabilidad, -2 Conocimiento", hint: "Unidad a través de la tradición" } },
          },
        },
        empire: {
          knowledge: {
            imperialUniversity: { title: "Universidad Imperial", description: "¿Debería el imperio centralizar el aprendizaje en una gran institución?", option1: { text: "Establecer universidad imperial", effect: "+12 Conocimiento, -8 Prosperidad", hint: "Excelencia centralizada" }, option2: { text: "Apoyar academias regionales", effect: "+6 Conocimiento, +4 Estabilidad, -3 Prosperidad", hint: "Sabiduría distribuida" } },
            provincialSchools: { title: "Escuelas Provinciales", description: "Las provincias remotas carecen de educación. Construir escuelas es caro.", option1: { text: "Construir escuelas en todas partes", effect: "+8 Conocimiento, +5 Estabilidad, -6 Prosperidad", hint: "La educación unifica el imperio" }, option2: { text: "Enfocar recursos en la capital", effect: "+6 Influencia, -4 Estabilidad", hint: "Excelencia sobre igualdad" } },
          },
          trade: {
            imperialTrade: { title: "Rutas Comerciales Imperiales", description: "Nuevas rutas podrían traer inmensa riqueza pero requieren protección militar.", option1: { text: "Establecer rutas comerciales protegidas", effect: "+12 Prosperidad, +5 Influencia, -6 Estabilidad", hint: "El comercio es poder" }, option2: { text: "Consolidar rutas existentes", effect: "+6 Estabilidad, +4 Prosperidad", hint: "Seguridad en lo que tenemos" } },
            taxReform: { title: "Reforma Fiscal", description: "Las provincias se quejan de impuestos injustos.", option1: { text: "Permitir flexibilidad fiscal regional", effect: "+8 Prosperidad, -5 Estabilidad", hint: "Las necesidades locales varían" }, option2: { text: "Mantener impuestos uniformes", effect: "+7 Estabilidad, +4 Influencia", hint: "Imperio significa unidad" } },
          },
          power: {
            provincialRevolt: { title: "Revuelta Provincial", description: "Una provincia lejana declara independencia. Tu respuesta definirá tu reinado.", option1: { text: "Aplastar la rebelión completamente", effect: "+10 Influencia, -10 Estabilidad, -8 Prosperidad", hint: "El miedo mantiene el orden" }, option2: { text: "Negociar autonomía", effect: "+8 Estabilidad, -6 Influencia", hint: "Los imperios flexibles perduran" } },
            militaryExpansion: { title: "Expansión Militar", description: "Los generales urgen la conquista de vecinos ricos. El ejército está listo.", option1: { text: "Lanzar la campaña", effect: "+15 Influencia, -10 Prosperidad, -5 Estabilidad", hint: "El imperio debe crecer" }, option2: { text: "Enfocarse en desarrollo interno", effect: "+6 Estabilidad, +5 Prosperidad, +3 Influencia", hint: "Fuerza a través de prosperidad" } },
          },
          culture: {
            imperialCult: { title: "Culto Imperial", description: "Los consejeros sugieren elevar al emperador a estatus divino.", option1: { text: "Establecer el culto imperial", effect: "+10 Estabilidad, +5 Influencia, -4 Conocimiento", hint: "La divinidad ordena obediencia" }, option2: { text: "Permanecer como gobernante mortal", effect: "+6 Conocimiento, -5 Estabilidad", hint: "La humildad tiene sus recompensas" } },
            culturalAssimilation: { title: "Asimilación Cultural", description: "¿Deberían los pueblos conquistados adoptar la cultura imperial o mantener sus tradiciones?", option1: { text: "Imponer unidad cultural", effect: "+8 Estabilidad, +4 Influencia, -3 Conocimiento", hint: "Un imperio, una cultura" }, option2: { text: "Permitir diversidad cultural", effect: "+5 Conocimiento, +6 Influencia, -4 Estabilidad", hint: "Muchas flores en un jardín" } },
          },
        },
        industrial: {
          knowledge: {
            researchFunding: { title: "Financiamiento de Investigación", description: "Los científicos solicitan fondos masivos para programas ambiciosos.", option1: { text: "Financiar investigación de vanguardia", effect: "+15 Conocimiento, -10 Prosperidad", hint: "La innovación requiere inversión" }, option2: { text: "Enfocarse en ciencias aplicadas", effect: "+8 Prosperidad, +5 Conocimiento", hint: "Progreso práctico" } },
            educationReform: { title: "Reforma Educativa", description: "¿Debería la educación ser universal o enfocada en producir trabajadores calificados?", option1: { text: "Educación pública universal", effect: "+12 Conocimiento, +6 Estabilidad, -8 Prosperidad", hint: "Ciudadanos educados construyen naciones" }, option2: { text: "Enfoque en formación vocacional", effect: "+8 Conocimiento, +4 Influencia", hint: "Las habilidades impulsan la industria" } },
          },
          trade: {
            factoryRegulation: { title: "Regulación de Fábricas", description: "Los trabajadores exigen mejores condiciones. Los dueños amenazan con irse.", option1: { text: "Implementar protecciones laborales", effect: "+8 Estabilidad, -6 Prosperidad", hint: "Trabajadores felices son productivos" }, option2: { text: "Mantener libertad empresarial", effect: "+12 Prosperidad, -8 Estabilidad", hint: "La industria debe crecer" } },
            railwayExpansion: { title: "Expansión Ferroviaria", description: "Los ferrocarriles podrían conectar la nación pero requieren enorme inversión.", option1: { text: "Construir ferrocarril nacional", effect: "+10 Prosperidad, +6 Influencia, -4 Estabilidad", hint: "La conexión es poder" }, option2: { text: "Dejar que empresas privadas construyan", effect: "+5 Estabilidad, +4 Prosperidad", hint: "Las soluciones de mercado funcionan" } },
          },
          power: {
            laborMovement: { title: "Movimiento Obrero", description: "Los trabajadores organizan sindicatos y exigen derechos.", option1: { text: "Reconocer derechos sindicales", effect: "+10 Estabilidad, -8 Prosperidad, -4 Influencia", hint: "La paz social tiene valor" }, option2: { text: "Suprimir el movimiento", effect: "+8 Prosperidad, -10 Estabilidad", hint: "Orden a través del control" } },
            colonialPolicy: { title: "Política Colonial", description: "Los territorios de ultramar ofrecen recursos pero requieren administración.", option1: { text: "Expandir posesiones coloniales", effect: "+12 Influencia, +8 Prosperidad, -6 Estabilidad", hint: "El imperio trae riqueza" }, option2: { text: "Enfocarse en desarrollo doméstico", effect: "+6 Estabilidad, +4 Conocimiento, -5 Influencia", hint: "El hogar primero" } },
          },
          culture: {
            urbanization: { title: "Urbanización", description: "Las ciudades crecen rápidamente. Las tradiciones rurales se desvanecen.", option1: { text: "Abrazar el crecimiento urbano", effect: "+10 Prosperidad, +5 Conocimiento, -7 Estabilidad", hint: "Las ciudades son el futuro" }, option2: { text: "Preservar comunidades rurales", effect: "+6 Estabilidad, +3 Prosperidad", hint: "Las raíces importan" } },
            nationalIdentity: { title: "Identidad Nacional", description: "¿Cómo debería la nación definirse en esta nueva era industrial?", option1: { text: "Enfatizar herencia compartida", effect: "+10 Estabilidad, +6 Influencia, -4 Conocimiento", hint: "Unidad a través de la historia" }, option2: { text: "Abrazar valores progresistas", effect: "+6 Conocimiento, +4 Influencia, -5 Estabilidad", hint: "Adelante, no atrás" } },
          },
        },
        digital: {
          knowledge: {
            aiDevelopment: { title: "Desarrollo de IA", description: "La inteligencia artificial promete transformación. Los riesgos son desconocidos.", option1: { text: "Desarrollo agresivo de IA", effect: "+18 Conocimiento, -12 Prosperidad, -6 Estabilidad", hint: "Liderar o quedarse atrás" }, option2: { text: "Desarrollar IA con cautela y regulaciones", effect: "+10 Conocimiento, +5 Estabilidad, -5 Prosperidad", hint: "Progreso cuidadoso" } },
            openSource: { title: "Movimiento de Código Abierto", description: "¿Debería la tecnología compartirse libremente o protegerse como propiedad?", option1: { text: "Apoyar iniciativas de código abierto", effect: "+12 Conocimiento, +8 Influencia, -6 Prosperidad", hint: "Compartir acelera el progreso" }, option2: { text: "Proteger propiedad intelectual", effect: "+10 Prosperidad, -4 Influencia", hint: "La innovación necesita incentivos" } },
          },
          trade: {
            cryptoRegulation: { title: "Regulación de Criptomonedas", description: "Las monedas digitales desafían las finanzas tradicionales.", option1: { text: "Regular e integrar cripto", effect: "+8 Estabilidad, +4 Prosperidad, +3 Influencia", hint: "Innovación controlada" }, option2: { text: "Permitir mercados cripto libres", effect: "+12 Prosperidad, -8 Estabilidad, +5 Influencia", hint: "Que el mercado decida" } },
            platformMonopoly: { title: "Monopolio de Plataformas", description: "Los gigantes tecnológicos dominan la economía digital. ¿Deberían dividirse?", option1: { text: "Dividir los monopolios", effect: "+6 Estabilidad, +4 Influencia, -5 Prosperidad", hint: "La competencia es saludable" }, option2: { text: "Permitir que los campeones crezcan", effect: "+10 Prosperidad, +5 Conocimiento, -6 Estabilidad", hint: "La escala crea eficiencia" } },
          },
          power: {
            cyberWarfare: { title: "Guerra Cibernética", description: "Los ataques digitales amenazan la infraestructura. ¿Cómo debemos responder?", option1: { text: "Construir capacidades cibernéticas ofensivas", effect: "+12 Influencia, +8 Conocimiento, -8 Estabilidad", hint: "El ataque es la mejor defensa" }, option2: { text: "Enfocarse en defensa cibernética", effect: "+8 Estabilidad, +6 Influencia", hint: "Protección primero" } },
            surveillance: { title: "Vigilancia Digital", description: "La tecnología permite un monitoreo sin precedentes de los ciudadanos.", option1: { text: "Expandir programas de vigilancia", effect: "+12 Estabilidad, +6 Influencia, -5 Conocimiento", hint: "Seguridad a través del monitoreo" }, option2: { text: "Proteger la privacidad digital", effect: "+8 Conocimiento, -6 Estabilidad, +4 Influencia", hint: "La libertad requiere privacidad" } },
          },
          culture: {
            virtualReality: { title: "Realidad Virtual", description: "Los mundos VR ofrecen escape pero difuminan la realidad.", option1: { text: "Abrazar experiencias virtuales", effect: "+10 Conocimiento, +8 Prosperidad, -7 Estabilidad", hint: "Nuevas fronteras esperan" }, option2: { text: "Promover el compromiso con el mundo real", effect: "+6 Estabilidad, +4 Conocimiento", hint: "La realidad importa" } },
            digitalIdentity: { title: "Identidad Digital", description: "¿Deberían los ciudadanos tener identidades digitales unificadas controladas por el estado?", option1: { text: "Implementar IDs digitales", effect: "+10 Estabilidad, +6 Influencia, -4 Conocimiento", hint: "Eficiencia y seguridad" }, option2: { text: "Permitir identidad descentralizada", effect: "+8 Conocimiento, +5 Influencia, -6 Estabilidad", hint: "Control individual" } },
          },
        },
        // Legacy format (era-less) for backward compatibility
        knowledge: {
          scholarsDilemma: { title: "El Dilema del Erudito", description: "Las mentes más brillantes de tu reino proponen dos caminos de investigación.", option1: { text: "Financiar investigación teórica en filosofía natural", effect: "+5 Conocimiento, -3 Prosperidad", hint: "Puede desbloquear innovaciones futuras" }, option2: { text: "Enfocarse en aplicaciones prácticas para agricultura", effect: "+3 Prosperidad, +2 Conocimiento", hint: "Ganancias inmediatas" } },
          foreignTexts: { title: "Textos Extranjeros Descubiertos", description: "Comerciantes traen manuscritos antiguos de tierras lejanas.", option1: { text: "Abrazar el nuevo conocimiento abiertamente", effect: "+8 Conocimiento, -5 Estabilidad", hint: "El progreso a menudo viene con dolores de crecimiento" }, option2: { text: "Estudiar en secreto mientras se mantienen las tradiciones públicamente", effect: "+4 Conocimiento, +2 Estabilidad", hint: "El conocimiento oculto genera poderes ocultos" } },
        },
        trade: {
          merchantProposal: { title: "La Propuesta del Mercader", description: "Un gremio de comerciantes adinerados ofrece derechos comerciales exclusivos a cambio de influencia política.", option1: { text: "Aceptar el trato para riqueza inmediata", effect: "+8 Prosperidad, -4 Estabilidad", hint: "El oro habla, pero ¿quién controla la voz?" }, option2: { text: "Rechazar y mantener el control estatal del comercio", effect: "+4 Estabilidad, -2 Prosperidad", hint: "El control tiene su propia moneda" } },
          distantMarkets: { title: "Los Mercados Distantes", description: "Exploradores reportan ricas oportunidades comerciales a través de aguas peligrosas.", option1: { text: "Financiar la expedición con recursos estatales", effect: "+2 Influencia, Riesgo de -10 o +15 Prosperidad", hint: "La fortuna favorece a los audaces" }, option2: { text: "Dejar que los comerciantes privados asuman el riesgo", effect: "+3 Estabilidad, potencial +5 Prosperidad después", hint: "Los caminos seguros rara vez llevan a la grandeza" } },
        },
        power: {
          borderDispute: { title: "La Disputa Fronteriza", description: "Un territorio vecino disputa tus reclamos fronterizos.", option1: { text: "Marchar con fuerza abrumadora", effect: "+10 Influencia, -8 Estabilidad, -5 Prosperidad", hint: "La victoria escribe la historia" }, option2: { text: "Negociar desde una posición de fuerza", effect: "+5 Influencia, +3 Estabilidad", hint: "La diplomacia es guerra por otros medios" } },
          generalAmbition: { title: "La Ambición del General", description: "Tu general más exitoso se vuelve popular entre las tropas.", option1: { text: "Promoverlo a una posición de honor - y vigilancia", effect: "+4 Influencia, +2 Estabilidad", hint: "Mantén a los amigos cerca, pero a los rivales más cerca" }, option2: { text: "Quitarle el mando antes de que se convierta en amenaza", effect: "-6 Influencia, +5 Estabilidad", hint: "La paranoia es solo otra palabra para previsión" } },
        },
        culture: {
          festivalQuestion: { title: "La Cuestión del Festival", description: "Se acerca el antiguo festival de la cosecha.", option1: { text: "Modernizar las celebraciones para atraer a la juventud", effect: "+4 Conocimiento, -3 Estabilidad", hint: "El cambio es la única constante" }, option2: { text: "Preservar las tradiciones antiguas estrictamente", effect: "+5 Estabilidad, -2 Conocimiento", hint: "Los viejos caminos tienen su propia sabiduría" } },
          foreignArtists: { title: "Los Artistas Extranjeros", description: "Artistas renombrados de una civilización rival buscan refugio en tus tierras.", option1: { text: "Darles la bienvenida a ellos y su arte controvertido", effect: "+6 Influencia, +3 Conocimiento, -4 Estabilidad", hint: "El arte es el espejo de la sociedad" }, option2: { text: "Declinar educadamente, protegiendo la pureza cultural", effect: "+4 Estabilidad, -3 Influencia", hint: "Los muros protegen, pero también aíslan" } },
        },
      },
      // Events
      events: {
        bountifulHarvest: {
          title: "Cosecha Abundante",
          description: "El clima favorable ha bendecido tus tierras con cultivos abundantes.",
        },
        plagueOutbreak: {
          title: "Brote de Peste",
          description: "Una misteriosa enfermedad se propaga por tus ciudades.",
        },
        scholarsBreakthrough: {
          title: "Descubrimiento del Erudito",
          description: "Uno de tus eruditos hace un descubrimiento importante.",
        },
        politicalIntrigue: {
          title: "Intriga Política",
          description: "Rumores de conspiración circulan en la corte.",
        },
        culturalRenaissance: {
          title: "Renacimiento Cultural",
          description: "Tu civilización experimenta un florecimiento de las artes e ideas.",
        },
        ageOfDiscovery: {
          title: "Era de los Descubrimientos",
          description: "Se están descubriendo nuevas tierras y pueblos en todo el mundo.",
        },
        greatConflict: {
          title: "Gran Conflicto",
          description: "Las guerras asolan múltiples regiones, perturbando el comercio y la estabilidad.",
        },
        goldenAgeOfTrade: {
          title: "Edad de Oro del Comercio",
          description: "La prosperidad se extiende a medida que se abren nuevas rutas comerciales entre civilizaciones.",
        },
      },
      // Stat names for display
      statNames: {
        stability: "Estabilidad",
        influence: "Influencia",
        knowledge: "Conocimiento",
        prosperity: "Prosperidad",
      },
      // Header
      header: {
        language: "Idioma",
        theme: "Tema",
        light: "Claro",
        dark: "Oscuro",
      },
      // Errors
      errors: {
        loadFailed: "Error al Cargar el Juego",
        tryAgain: "Intentar de Nuevo",
        civilizationFounded: "¡Civilización Fundada!",
        journeyBegins: "Tu viaje a través de la historia comienza ahora.",
        foundFailed: "Error al Fundar Civilización",
        decisionMade: "Decisión Tomada",
        historyAltered: "El curso de la historia ha sido alterado.",
        decisionFailed: "Error al Tomar Decisión",
        speedUpFailed: "Error al Acelerar",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
