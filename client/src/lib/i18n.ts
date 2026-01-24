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
        cancel: "Cancel",
        decisionIrreversible: "Decisions are irreversible and shape your civilization's destiny",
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
      // Wallet
      wallet: {
        connect: "Connect Wallet",
        connected: "Connected",
        disconnect: "Disconnect",
        noWallet: "No Wallet Detected",
        noWalletDesc: "Please install MetaMask or another Web3 wallet",
        connectionFailed: "Connection Failed",
        couldNotConnect: "Could not connect wallet",
        copyAddress: "Copy Address",
        wrongNetwork: "Wrong Network",
        switchToBase: "Please switch to Base network",
        switchNetwork: "Switch to Base",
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
        confirmDecision: "Bu Kararı Onayla",
        cancel: "İptal",
        decisionIrreversible: "Kararlar geri alınamaz ve medeniyetinin kaderini şekillendirir",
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
        cancel: "Cancelar",
        decisionIrreversible: "Las decisiones son irreversibles y dan forma al destino de tu civilización",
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
      // Wallet
      wallet: {
        connect: "Conectar Billetera",
        connected: "Conectada",
        disconnect: "Desconectar",
        noWallet: "Billetera No Detectada",
        noWalletDesc: "Por favor instala MetaMask u otra billetera Web3",
        connectionFailed: "Conexión Fallida",
        couldNotConnect: "No se pudo conectar la billetera",
        copyAddress: "Copiar Dirección",
        wrongNetwork: "Red Incorrecta",
        switchToBase: "Por favor cambia a la red Base",
        switchNetwork: "Cambiar a Base",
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
