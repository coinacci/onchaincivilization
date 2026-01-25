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
      // Axes
      axes: {
        knowledge: "Knowledge",
        trade: "Trade",
        power: "Power",
        culture: "Culture",
      },
      // Decisions
      decisions: {
        knowledge: {
          scholarsDilemma: {
            title: "The Scholar's Dilemma",
            description: "Your kingdom's brightest minds propose two paths of research. Resources are limited - which path will lead to enlightenment?",
            option1: {
              text: "Fund theoretical research into natural philosophy",
              effect: "+5 Knowledge, -3 Prosperity",
              hint: "May unlock future innovations... or lead nowhere",
            },
            option2: {
              text: "Focus on practical applications for agriculture",
              effect: "+3 Prosperity, +2 Knowledge",
              hint: "Immediate gains, but at what cost to progress?",
            },
          },
          foreignTexts: {
            title: "Foreign Texts Discovered",
            description: "Traders bring ancient manuscripts from distant lands. Their content challenges established beliefs.",
            option1: {
              text: "Embrace the new knowledge openly",
              effect: "+8 Knowledge, -5 Stability",
              hint: "Progress often comes with growing pains",
            },
            option2: {
              text: "Study secretly while maintaining traditions publicly",
              effect: "+4 Knowledge, +2 Stability",
              hint: "Hidden knowledge breeds hidden powers",
            },
          },
        },
        trade: {
          merchantProposal: {
            title: "The Merchant's Proposal",
            description: "A wealthy merchant guild offers exclusive trade rights in exchange for political influence.",
            option1: {
              text: "Accept the deal for immediate wealth",
              effect: "+8 Prosperity, -4 Stability",
              hint: "Gold speaks, but who controls the voice?",
            },
            option2: {
              text: "Reject and maintain state control of trade",
              effect: "+4 Stability, -2 Prosperity",
              hint: "Control has its own currency",
            },
          },
          distantMarkets: {
            title: "The Distant Markets",
            description: "Explorers report rich trade opportunities across treacherous waters. The venture is risky but potentially lucrative.",
            option1: {
              text: "Fund the expedition with state resources",
              effect: "+2 Influence, Risk of -10 or +15 Prosperity",
              hint: "Fortune favors the bold... sometimes",
            },
            option2: {
              text: "Let private merchants bear the risk",
              effect: "+3 Stability, potential +5 Prosperity later",
              hint: "Safe paths rarely lead to greatness",
            },
          },
        },
        power: {
          borderDispute: {
            title: "The Border Dispute",
            description: "A neighboring territory disputes your border claims. Their army is smaller, but allies are watching.",
            option1: {
              text: "March with overwhelming force",
              effect: "+10 Influence, -8 Stability, -5 Prosperity",
              hint: "Victory writes history, but at what cost?",
            },
            option2: {
              text: "Negotiate from a position of strength",
              effect: "+5 Influence, +3 Stability",
              hint: "Diplomacy is war by other means",
            },
          },
          generalAmbition: {
            title: "The General's Ambition",
            description: "Your most successful general grows popular with the troops. His loyalty is... uncertain.",
            option1: {
              text: "Promote him to a position of honor - and surveillance",
              effect: "+4 Influence, +2 Stability",
              hint: "Keep friends close, but rivals closer",
            },
            option2: {
              text: "Strip him of command before he becomes a threat",
              effect: "-6 Influence, +5 Stability",
              hint: "Paranoia is just another word for foresight",
            },
          },
        },
        culture: {
          festivalQuestion: {
            title: "The Festival Question",
            description: "The ancient harvest festival approaches. Some call for modernization, others for preservation of traditions.",
            option1: {
              text: "Modernize the celebrations to appeal to youth",
              effect: "+4 Knowledge, -3 Stability",
              hint: "Change is the only constant... for better or worse",
            },
            option2: {
              text: "Preserve ancient traditions strictly",
              effect: "+5 Stability, -2 Knowledge",
              hint: "The old ways have their own wisdom",
            },
          },
          foreignArtists: {
            title: "The Foreign Artists",
            description: "Renowned artists from a rival civilization seek sanctuary in your lands. Their work challenges local sensibilities.",
            option1: {
              text: "Welcome them and their controversial art",
              effect: "+6 Influence, +3 Knowledge, -4 Stability",
              hint: "Art is the mirror of society... not everyone likes what they see",
            },
            option2: {
              text: "Politely decline, protecting cultural purity",
              effect: "+4 Stability, -3 Influence",
              hint: "Walls protect, but also isolate",
            },
          },
        },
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
      // Axes
      axes: {
        knowledge: "Bilgi",
        trade: "Ticaret",
        power: "Güç",
        culture: "Kültür",
      },
      // Decisions
      decisions: {
        knowledge: {
          scholarsDilemma: {
            title: "Bilginin İkilemi",
            description: "Krallığınızın en parlak zihinleri iki araştırma yolu öneriyor. Kaynaklar sınırlı - hangi yol aydınlanmaya götürecek?",
            option1: {
              text: "Doğa felsefesi üzerine teorik araştırmayı finanse et",
              effect: "+5 Bilgi, -3 Refah",
              hint: "Gelecekteki yeniliklerin kilidini açabilir... ya da hiçbir yere götürmez",
            },
            option2: {
              text: "Tarım için pratik uygulamalara odaklan",
              effect: "+3 Refah, +2 Bilgi",
              hint: "Anlık kazanımlar, ama ilerlemenin bedeli ne?",
            },
          },
          foreignTexts: {
            title: "Yabancı Metinler Keşfedildi",
            description: "Tüccarlar uzak diyarlardan antik el yazmaları getiriyor. İçerikleri yerleşik inançlara meydan okuyor.",
            option1: {
              text: "Yeni bilgiyi açıkça benimse",
              effect: "+8 Bilgi, -5 İstikrar",
              hint: "İlerleme genellikle büyüme sancılarıyla gelir",
            },
            option2: {
              text: "Gizlice çalış, kamuoyunda gelenekleri sürdür",
              effect: "+4 Bilgi, +2 İstikrar",
              hint: "Gizli bilgi, gizli güçler doğurur",
            },
          },
        },
        trade: {
          merchantProposal: {
            title: "Tüccarın Teklifi",
            description: "Zengin bir tüccar loncası, siyasi etki karşılığında özel ticaret hakları teklif ediyor.",
            option1: {
              text: "Anında zenginlik için anlaşmayı kabul et",
              effect: "+8 Refah, -4 İstikrar",
              hint: "Altın konuşur, ama sesi kim kontrol ediyor?",
            },
            option2: {
              text: "Reddet ve ticaretin devlet kontrolünü sürdür",
              effect: "+4 İstikrar, -2 Refah",
              hint: "Kontrolün de kendi para birimi var",
            },
          },
          distantMarkets: {
            title: "Uzak Pazarlar",
            description: "Kaşifler tehlikeli suların ötesinde zengin ticaret fırsatları bildiriyor. Girişim riskli ama potansiyel olarak kazançlı.",
            option1: {
              text: "Seferi devlet kaynaklarıyla finanse et",
              effect: "+2 Etki, -10 veya +15 Refah riski",
              hint: "Talih cesurların yanında... bazen",
            },
            option2: {
              text: "Özel tüccarların riski üstlenmesine izin ver",
              effect: "+3 İstikrar, potansiyel +5 Refah sonra",
              hint: "Güvenli yollar nadiren büyüklüğe götürür",
            },
          },
        },
        power: {
          borderDispute: {
            title: "Sınır Anlaşmazlığı",
            description: "Komşu bir bölge sınır iddialarınıza itiraz ediyor. Orduları daha küçük, ama müttefikler izliyor.",
            option1: {
              text: "Ezici güçle yürü",
              effect: "+10 Etki, -8 İstikrar, -5 Refah",
              hint: "Zafer tarihi yazar, ama bedeli ne?",
            },
            option2: {
              text: "Güçlü bir konumdan müzakere et",
              effect: "+5 Etki, +3 İstikrar",
              hint: "Diplomasi, başka araçlarla savaştır",
            },
          },
          generalAmbition: {
            title: "Generalin Hırsı",
            description: "En başarılı generaliniz askerler arasında popüler oluyor. Sadakati... belirsiz.",
            option1: {
              text: "Onu onur - ve gözetim - konumuna terfi ettir",
              effect: "+4 Etki, +2 İstikrar",
              hint: "Dostlarını yakın tut, rakiplerini daha yakın",
            },
            option2: {
              text: "Tehdit olmadan komutanlığını elinden al",
              effect: "-6 Etki, +5 İstikrar",
              hint: "Paranoya, öngörünün başka bir adıdır",
            },
          },
        },
        culture: {
          festivalQuestion: {
            title: "Festival Sorusu",
            description: "Antik hasat festivali yaklaşıyor. Bazıları modernleşme, diğerleri geleneklerin korunmasını istiyor.",
            option1: {
              text: "Gençlere hitap etmek için kutlamaları modernleştir",
              effect: "+4 Bilgi, -3 İstikrar",
              hint: "Değişim tek sabittir... iyi ya da kötü",
            },
            option2: {
              text: "Antik gelenekleri katı bir şekilde koru",
              effect: "+5 İstikrar, -2 Bilgi",
              hint: "Eski yolların kendi bilgeliği var",
            },
          },
          foreignArtists: {
            title: "Yabancı Sanatçılar",
            description: "Rakip bir medeniyetten ünlü sanatçılar topraklarınıza sığınmak istiyor. Eserleri yerel hassasiyetlere meydan okuyor.",
            option1: {
              text: "Onları ve tartışmalı sanatlarını karşıla",
              effect: "+6 Etki, +3 Bilgi, -4 İstikrar",
              hint: "Sanat toplumun aynasıdır... herkes gördüğünü sevmez",
            },
            option2: {
              text: "Nazikçe reddet, kültürel saflığı koru",
              effect: "+4 İstikrar, -3 Etki",
              hint: "Duvarlar korur, ama aynı zamanda izole eder",
            },
          },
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
      // Axes
      axes: {
        knowledge: "Conocimiento",
        trade: "Comercio",
        power: "Poder",
        culture: "Cultura",
      },
      // Decisions
      decisions: {
        knowledge: {
          scholarsDilemma: {
            title: "El Dilema del Erudito",
            description: "Las mentes más brillantes de tu reino proponen dos caminos de investigación. Los recursos son limitados - ¿cuál camino llevará a la iluminación?",
            option1: {
              text: "Financiar investigación teórica en filosofía natural",
              effect: "+5 Conocimiento, -3 Prosperidad",
              hint: "Puede desbloquear innovaciones futuras... o no llevar a nada",
            },
            option2: {
              text: "Enfocarse en aplicaciones prácticas para agricultura",
              effect: "+3 Prosperidad, +2 Conocimiento",
              hint: "Ganancias inmediatas, ¿pero a qué costo del progreso?",
            },
          },
          foreignTexts: {
            title: "Textos Extranjeros Descubiertos",
            description: "Comerciantes traen manuscritos antiguos de tierras lejanas. Su contenido desafía las creencias establecidas.",
            option1: {
              text: "Abrazar el nuevo conocimiento abiertamente",
              effect: "+8 Conocimiento, -5 Estabilidad",
              hint: "El progreso a menudo viene con dolores de crecimiento",
            },
            option2: {
              text: "Estudiar en secreto mientras se mantienen las tradiciones públicamente",
              effect: "+4 Conocimiento, +2 Estabilidad",
              hint: "El conocimiento oculto genera poderes ocultos",
            },
          },
        },
        trade: {
          merchantProposal: {
            title: "La Propuesta del Mercader",
            description: "Un gremio de comerciantes adinerados ofrece derechos comerciales exclusivos a cambio de influencia política.",
            option1: {
              text: "Aceptar el trato para riqueza inmediata",
              effect: "+8 Prosperidad, -4 Estabilidad",
              hint: "El oro habla, ¿pero quién controla la voz?",
            },
            option2: {
              text: "Rechazar y mantener el control estatal del comercio",
              effect: "+4 Estabilidad, -2 Prosperidad",
              hint: "El control tiene su propia moneda",
            },
          },
          distantMarkets: {
            title: "Los Mercados Distantes",
            description: "Exploradores reportan ricas oportunidades comerciales a través de aguas peligrosas. La empresa es arriesgada pero potencialmente lucrativa.",
            option1: {
              text: "Financiar la expedición con recursos estatales",
              effect: "+2 Influencia, Riesgo de -10 o +15 Prosperidad",
              hint: "La fortuna favorece a los audaces... a veces",
            },
            option2: {
              text: "Dejar que los comerciantes privados asuman el riesgo",
              effect: "+3 Estabilidad, potencial +5 Prosperidad después",
              hint: "Los caminos seguros rara vez llevan a la grandeza",
            },
          },
        },
        power: {
          borderDispute: {
            title: "La Disputa Fronteriza",
            description: "Un territorio vecino disputa tus reclamos fronterizos. Su ejército es más pequeño, pero los aliados están observando.",
            option1: {
              text: "Marchar con fuerza abrumadora",
              effect: "+10 Influencia, -8 Estabilidad, -5 Prosperidad",
              hint: "La victoria escribe la historia, ¿pero a qué costo?",
            },
            option2: {
              text: "Negociar desde una posición de fuerza",
              effect: "+5 Influencia, +3 Estabilidad",
              hint: "La diplomacia es guerra por otros medios",
            },
          },
          generalAmbition: {
            title: "La Ambición del General",
            description: "Tu general más exitoso se vuelve popular entre las tropas. Su lealtad es... incierta.",
            option1: {
              text: "Promoverlo a una posición de honor - y vigilancia",
              effect: "+4 Influencia, +2 Estabilidad",
              hint: "Mantén a los amigos cerca, pero a los rivales más cerca",
            },
            option2: {
              text: "Quitarle el mando antes de que se convierta en amenaza",
              effect: "-6 Influencia, +5 Estabilidad",
              hint: "La paranoia es solo otra palabra para previsión",
            },
          },
        },
        culture: {
          festivalQuestion: {
            title: "La Cuestión del Festival",
            description: "Se acerca el antiguo festival de la cosecha. Algunos piden modernización, otros la preservación de las tradiciones.",
            option1: {
              text: "Modernizar las celebraciones para atraer a la juventud",
              effect: "+4 Conocimiento, -3 Estabilidad",
              hint: "El cambio es la única constante... para bien o para mal",
            },
            option2: {
              text: "Preservar las tradiciones antiguas estrictamente",
              effect: "+5 Estabilidad, -2 Conocimiento",
              hint: "Los viejos caminos tienen su propia sabiduría",
            },
          },
          foreignArtists: {
            title: "Los Artistas Extranjeros",
            description: "Artistas renombrados de una civilización rival buscan refugio en tus tierras. Su trabajo desafía las sensibilidades locales.",
            option1: {
              text: "Darles la bienvenida a ellos y su arte controvertido",
              effect: "+6 Influencia, +3 Conocimiento, -4 Estabilidad",
              hint: "El arte es el espejo de la sociedad... no a todos les gusta lo que ven",
            },
            option2: {
              text: "Declinar educadamente, protegiendo la pureza cultural",
              effect: "+4 Estabilidad, -3 Influencia",
              hint: "Los muros protegen, pero también aíslan",
            },
          },
        },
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
