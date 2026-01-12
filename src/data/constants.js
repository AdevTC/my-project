// src/data/constants.js

export const TROPHY_URL = "https://png.pngtree.com/png-vector/20250206/ourmid/pngtree-fifa-world-cup-trophy-png-image_15408410.png";

export const PAST_CHAMPIONS = ['Italia', 'Uruguay', 'Argentina', 'Brasil', 'España', 'Inglaterra', 'Alemania', 'Francia'];

export const VENUES = {
    final: "MetLife Stadium, New York/New Jersey",
    sf: ["AT&T Stadium, Dallas", "Mercedes-Benz Stadium, Atlanta"],
    qf: ["Arrowhead Stadium, Kansas City", "Gillette Stadium, Boston", "SoFi Stadium, Los Angeles", "Hard Rock Stadium, Miami"],
    third: "Hard Rock Stadium, Miami"
};

export const CONFEDERATIONS = {
    'España': 'UEFA', 'Francia': 'UEFA', 'Inglaterra': 'UEFA', 'Bélgica': 'UEFA', 'Alemania': 'UEFA', 'Croacia': 'UEFA', 'Italia': 'UEFA', 'Portugal': 'UEFA', 'Países Bajos': 'UEFA', 'Suiza': 'UEFA', 'Dinamarca': 'UEFA', 'Austria': 'UEFA', 'Turquía': 'UEFA', 'Ucrania': 'UEFA', 'Noruega': 'UEFA', 'Polonia': 'UEFA', 'Gales': 'UEFA', 'Rusia': 'UEFA', 'Escocia': 'UEFA', 'Suecia': 'UEFA', 'República Checa': 'UEFA', 'Eslovaquia': 'UEFA', 'Rumania': 'UEFA', 'Albania': 'UEFA', 'Macedonia del Norte': 'UEFA', 'Bosnia': 'UEFA', 'Irlanda del Norte': 'UEFA', 'Kosovo': 'UEFA', 'Irlanda': 'UEFA', 'Serbia': 'UEFA', 'Hungría': 'UEFA', 'Eslovenia': 'UEFA',
    'Argentina': 'CONMEBOL', 'Brasil': 'CONMEBOL', 'Colombia': 'CONMEBOL', 'Uruguay': 'CONMEBOL', 'Ecuador': 'CONMEBOL', 'Chile': 'CONMEBOL', 'Paraguay': 'CONMEBOL', 'Perú': 'CONMEBOL', 'Bolivia': 'CONMEBOL', 'Venezuela': 'CONMEBOL',
    'EE. UU.': 'CONCACAF', 'México': 'CONCACAF', 'Canadá': 'CONCACAF', 'Panamá': 'CONCACAF', 'Costa Rica': 'CONCACAF', 'Jamaica': 'CONCACAF', 'Haití': 'CONCACAF', 'Curazao': 'CONCACAF', 'Suriname': 'CONCACAF', 'Honduras': 'CONCACAF', 'El Salvador': 'CONCACAF',
    'Marruecos': 'CAF', 'Senegal': 'CAF', 'Egipto': 'CAF', 'Argelia': 'CAF', 'Nigeria': 'CAF', 'Túnez': 'CAF', 'Costa de Marfil': 'CAF', 'Camerún': 'CAF', 'Ghana': 'CAF', 'R.D. del Congo': 'CAF', 'Cabo Verde': 'CAF', 'Sudáfrica': 'CAF', 'Mali': 'CAF', 'Burkina Faso': 'CAF',
    'Japón': 'AFC', 'Irán': 'AFC', 'Corea del Sur': 'AFC', 'Australia': 'AFC', 'Arabia Saudita': 'AFC', 'Qatar': 'AFC', 'Iraq': 'AFC', 'Uzbekistán': 'AFC', 'Jordania': 'AFC', 'EAU': 'AFC', 'Omán': 'AFC',
    'Nueva Zelanda': 'OFC', 'Nueva Caledonia': 'OFC', 'Fiyi': 'OFC'
};

export const TRANSLATIONS = {
    es: {
        flag: "🇪🇸",
        landingTitle: "MUNDIAL 2026",
        landingSubtitle: "Simulador Profesional: 48 Equipos, Repechajes y Final en New Jersey.",
        enterName: "INGRESA TU NOMBRE",
        start: "SIGUIENTE",
        modeTitle: "Elige tu Simulación",
        modeRandom: "Sorteo Aleatorio",
        modeRandomDesc: "Simula un sorteo nuevo basado en los bombos oficiales.",
        modeReal: "Sorteo Oficial",
        modeRealDesc: "Usa los grupos reales (Fixture Confirmado).",
        slotsTitle: "Selecciona tu Partida",
        slot: "Partida",
        statsTitle: "Estadísticas",
        statsSubtitle: "Análisis de rendimiento y confederaciones",
        confedStats: "Rendimiento por Confederación",
        reset: "Reiniciar Todo",
        back: "Volver",
        groups: "Fase de Grupos",
        knockout: "Fase Final"
    },
    en: {
        flag: "🇺🇸",
        landingTitle: "WORLD CUP 2026",
        landingSubtitle: "Pro Simulator: 48 Teams, Playoffs & Final in NJ.",
        enterName: "ENTER YOUR NAME",
        start: "NEXT",
        modeTitle: "Choose Simulation",
        modeRandom: "Random Draw",
        modeRandomDesc: "Simulate a fresh draw based on official pots.",
        modeReal: "Official Draw",
        modeRealDesc: "Use real groups (Confirmed Fixture).",
        slotsTitle: "Select Save Slot",
        slot: "Save",
        statsTitle: "Statistics",
        statsSubtitle: "Performance analysis & confederations",
        confedStats: "Performance by Confederation",
        reset: "Reset All",
        back: "Back",
        groups: "Group Stage",
        knockout: "Knockout Stage"
    },
    fr: {
        flag: "🇫🇷",
        landingTitle: "COUPE DU MONDE 2026",
        landingSubtitle: "Simulateur Pro: 48 Équipes et Finale à NJ.",
        enterName: "ENTREZ VOTRE NOM",
        start: "SUIVANT",
        modeTitle: "Choisissez la Simulation",
        modeRandom: "Tirage Aléatoire",
        modeRandomDesc: "Nouveau tirage basé sur les chapeaux officiels.",
        modeReal: "Tirage Officiel",
        modeRealDesc: "Groupes réels (Confirmé).",
        slotsTitle: "Choisir Sauvegarde",
        slot: "Partie",
        statsTitle: "Statistiques",
        statsSubtitle: "Analyse des performances",
        confedStats: "Performance par Confédération",
        reset: "Tout Réinitialiser",
        back: "Retour",
        groups: "Phase de Groupes",
        knockout: "Phase Finale"
    },
    de: {
        flag: "🇩🇪",
        landingTitle: "WM 2026",
        landingSubtitle: "Pro Simulator: 48 Teams & Finale in NJ.",
        enterName: "NAMEN EINGEBEN",
        start: "WEITER",
        modeTitle: "Simulation wählen",
        modeRandom: "Zufallsauslosung",
        modeRandomDesc: "Neue Auslosung basierend auf offiziellen Töpfen.",
        modeReal: "Offizielle Auslosung",
        modeRealDesc: "Echte Gruppen (Bestätigt).",
        slotsTitle: "Spielstand wählen",
        slot: "Spielstand",
        statsTitle: "Statistiken",
        statsSubtitle: "Leistungsanalyse",
        confedStats: "Leistung nach Konföderation",
        reset: "Alles zurücksetzen",
        back: "Zurück",
        groups: "Gruppenphase",
        knockout: "K.o.-Phase"
    },
    it: {
        flag: "🇮🇹",
        landingTitle: "MONDIALI 2026",
        landingSubtitle: "Simulatore Pro: 48 Squadre e Finale nel NJ.",
        enterName: "INSERISCI IL NOME",
        start: "AVANTI",
        modeTitle: "Scegli Simulazione",
        modeRandom: "Sorteggio Casuale",
        modeRandomDesc: "Nuovo sorteggio basato sulle fasce ufficiali.",
        modeReal: "Sorteggio Ufficiale",
        modeRealDesc: "Gruppi reali (Confermato).",
        slotsTitle: "Seleziona Salvataggio",
        slot: "Partita",
        statsTitle: "Statistiche",
        statsSubtitle: "Analisi delle prestazioni",
        confedStats: "Prestazioni per Confederazione",
        reset: "Resetta Tutto",
        back: "Indietro",
        groups: "Fase a Gironi",
        knockout: "Fase a Eliminazione"
    },
    nl: {
        flag: "🇳🇱",
        landingTitle: "WK 2026",
        landingSubtitle: "Pro Simulator: 48 Teams & Finale in NJ.",
        enterName: "VOER NAAM IN",
        start: "VOLGENDE",
        modeTitle: "Kies Simulatie",
        modeRandom: "Willekeurige Loting",
        modeRandomDesc: "Nieuwe loting op basis van officiële potten.",
        modeReal: "Officiële Loting",
        modeRealDesc: "Echte groepen (Bevestigd).",
        slotsTitle: "Kies Opslag",
        slot: "Opslag",
        statsTitle: "Statistieken",
        statsSubtitle: "Prestatie-analyse",
        confedStats: "Prestaties per Confederatie",
        reset: "Alles Resetten",
        back: "Terug",
        groups: "Groepsfase",
        knockout: "Knock-outfase"
    },
    pt: {
        flag: "🇵🇹",
        landingTitle: "MUNDIAL 2026",
        landingSubtitle: "Simulador Pro: 48 Equipas e Final em NJ.",
        enterName: "INTRODUZA O NOME",
        start: "SEGUINTE",
        modeTitle: "Escolha a Simulação",
        modeRandom: "Sorteio Aleatório",
        modeRandomDesc: "Novo sorteio baseado nos potes oficiais.",
        modeReal: "Sorteio Oficial",
        modeRealDesc: "Grupos reais (Confirmado).",
        slotsTitle: "Selecione o Jogo",
        slot: "Jogo",
        statsTitle: "Estatísticas",
        statsSubtitle: "Análise de desempenho",
        confedStats: "Desempenho por Confederação",
        reset: "Reiniciar Tudo",
        back: "Voltar",
        groups: "Fase de Grupos",
        knockout: "Fase Final"
    },
    ar: {
        flag: "🇸🇦",
        landingTitle: "كأس العالم 2026",
        landingSubtitle: "محاكي احترافي: 48 فريقًا والنهائي في نيوجيرسي.",
        enterName: "أدخل اسمك",
        start: "التالي",
        modeTitle: "اختر المحاكاة",
        modeRandom: "قرعة عشوائية",
        modeRandomDesc: "محاكاة قرعة جديدة بناءً على الأوعية الرسمية.",
        modeReal: "القرعة الرسمية",
        modeRealDesc: "استخدم المجموعات الحقيقية (مؤكد).",
        slotsTitle: "اختر الحفظ",
        slot: "حفظ",
        statsTitle: "إحصائيات",
        statsSubtitle: "تحليل الأداء",
        confedStats: "الأداء حسب الاتحاد",
        reset: "إعادة تعيين الكل",
        back: "عودة",
        groups: "مرحلة المجموعات",
        knockout: "مرحلة خروج المغلوب"
    }
};

export const TEAM_STATS = {
    'España': 1877, 'Argentina': 1873, 'Francia': 1870, 'Inglaterra': 1834,
    'Brasil': 1760, 'Portugal': 1760, 'Países Bajos': 1756, 'Bélgica': 1730,
    'Alemania': 1724, 'Croacia': 1716, 'Marruecos': 1713, 'Italia': 1702,
    'Colombia': 1701, 'EE. UU.': 1681, 'México': 1675, 'Uruguay': 1672,
    'Suiza': 1654, 'Japón': 1650, 'Senegal': 1648, 'Irán': 1617,
    'Dinamarca': 1616, 'Corea del Sur': 1599, 'Ecuador': 1591, 'Austria': 1585,
    'Turquía': 1582, 'Australia': 1574, 'Canadá': 1559, 'Ucrania': 1557,
    'Noruega': 1553, 'Panamá': 1540, 'Polonia': 1532, 'Gales': 1529,
    'Rusia': 1524, 'Egipto': 1520, 'Argelia': 1516, 'Escocia': 1506,
    'Nigeria': 1502, 'Paraguay': 1501, 'Túnez': 1497, 'Costa de Marfil': 1489,
    'Suecia': 1487, 'República Checa': 1487, 'Eslovaquia': 1485, 'Rumania': 1465,
    'Costa Rica': 1464, 'Uzbekistán': 1462, 'Qatar': 1461, 'Perú': 1459,
    'Chile': 1457, 'R.D. del Congo': 1442, 'Iraq': 1438, 'Arabia Saudita': 1428,
    'Sudáfrica': 1426, 'Albania': 1401, 'Macedonia del Norte': 1378, 'Jordania': 1377,
    'Cabo Verde': 1367, 'Irlanda del Norte': 1366, 'Jamaica': 1362, 'Bosnia': 1362,
    'Ghana': 1351, 'Bolivia': 1329, 'Kosovo': 1308, 'Curazao': 1302,
    'Haití': 1294, 'Nueva Zelanda': 1279, 'Suriname': 1140, 'Nueva Caledonia': 1042,
    'Irlanda': 1436, 'Eslovenia': 1500, 'Serbia': 1500, 'Hungría': 1500, 'Venezuela': 1400, 'Honduras': 1300, 'El Salvador': 1300, 'Camerún': 1400, 'Mali': 1400, 'Burkina Faso': 1350, 'EAU': 1350, 'Omán': 1300, 'Fiyi': 1100
};

export const REAL_GROUPS_CONFIG = {
  A: ['México', 'Sudáfrica', 'Corea del Sur', 'uefa-d'],
  B: ['Canadá', 'uefa-a', 'Qatar', 'Suiza'],
  C: ['Brasil', 'Marruecos', 'Haití', 'Escocia'],
  D: ['EE. UU.', 'Paraguay', 'Australia', 'uefa-c'],
  E: ['Alemania', 'Curazao', 'Costa de Marfil', 'Ecuador'],
  F: ['Países Bajos', 'Japón', 'uefa-b', 'Túnez'],
  G: ['Bélgica', 'Egipto', 'Irán', 'Nueva Zelanda'],
  H: ['España', 'Cabo Verde', 'Arabia Saudita', 'Uruguay'],
  I: ['Francia', 'Senegal', 'inter-2', 'Noruega'],
  J: ['Argentina', 'Argelia', 'Austria', 'Jordania'],
  K: ['Portugal', 'inter-1', 'Uzbekistán', 'Colombia'],
  L: ['Inglaterra', 'Croacia', 'Ghana', 'Panamá'],
};

export const FLAGS = {
  'México': 'mx', 'Canadá': 'ca', 'EE. UU.': 'us',
  'Argentina': 'ar', 'Francia': 'fr', 'Brasil': 'br', 'Inglaterra': 'gb-eng',
  'Bélgica': 'be', 'Portugal': 'pt', 'Países Bajos': 'nl', 'España': 'es', 'Alemania': 'de', 'Croacia': 'hr',
  'Italia': 'it', 'Marruecos': 'ma', 'Colombia': 'co', 'Uruguay': 'uy', 'Suiza': 'ch',
  'Japón': 'jp', 'Senegal': 'sn', 'Irán': 'ir', 'Corea del Sur': 'kr', 'Ecuador': 'ec', 'Austria': 'at', 'Australia': 'au',
  'Dinamarca': 'dk', 'Turquía': 'tr',
  'Ucrania': 'ua', 'Suecia': 'se', 'Polonia': 'pl', 'Gales': 'gb-wls', 'Nigeria': 'ng', 'Egipto': 'eg',
  'Túnez': 'tn', 'Chile': 'cl', 'Perú': 'pe', 'Costa Rica': 'cr', 'Arabia Saudita': 'sa',
  'Noruega': 'no', 'Panamá': 'pa', 'Argelia': 'dz', 'Escocia': 'gb-sct', 'Paraguay': 'py',
  'Costa de Marfil': 'ci', 'Uzbekistán': 'uz', 'Qatar': 'qa', 'Sudáfrica': 'za', 'Rusia': 'ru',
  'Jordania': 'jo', 'Cabo Verde': 'cv', 'Ghana': 'gh', 'Curazao': 'cw', 'Haití': 'ht', 'Nueva Zelanda': 'nz',
  'Bolivia': 'bo', 'Suriname': 'sr', 'Iraq': 'iq', 'R.D. del Congo': 'cd', 'Nueva Caledonia': 'nc', 'Jamaica': 'jm',
  'Irlanda del Norte': 'gb-nir', 'Bosnia': 'ba', 'Albania': 'al', 'Rumania': 'ro', 'Kosovo': 'xk', 'Eslovaquia': 'sk',
  'Macedonia del Norte': 'mk', 'Rep. Checa': 'cz', 'Irlanda': 'ie', 'Serbia': 'rs', 'Eslovenia': 'si', 'Hungría': 'hu',
  'Venezuela': 've', 'Honduras': 'hn', 'El Salvador': 'sv', 'Camerún': 'cm', 'Mali': 'ml', 'Burkina Faso': 'bf',
  'EAU': 'ae', 'Omán': 'om', 'Fiyi': 'fj'
};

export const PLAYOFFS_DATA = {
  uefa: [
    { id: 'uefa-a', name: 'UEFA Llave A', candidates: ['Italia', 'Irlanda del Norte', 'Gales', 'Bosnia'], winner: '' },
    { id: 'uefa-b', name: 'UEFA Llave B', candidates: ['Ucrania', 'Suecia', 'Polonia', 'Albania'], winner: '' },
    { id: 'uefa-c', name: 'UEFA Llave C', candidates: ['Turquía', 'Rumania', 'Eslovaquia', 'Kosovo'], winner: '' },
    { id: 'uefa-d', name: 'UEFA Llave D', candidates: ['Dinamarca', 'Macedonia del Norte', 'Rep. Checa', 'Irlanda'], winner: '' },
  ],
  inter: [
    { id: 'inter-1', name: 'Intercontinental 1', candidates: ['Nueva Caledonia', 'Jamaica', 'R.D. del Congo'], winner: '' },
    { id: 'inter-2', name: 'Intercontinental 2', candidates: ['Bolivia', 'Suriname', 'Iraq'], winner: '' }
  ]
};

export const POTS_BASE = {
  pot1: ['Argentina', 'Francia', 'Brasil', 'Inglaterra', 'Portugal', 'Países Bajos', 'Bélgica', 'España', 'Alemania'],
  pot2: ['Croacia', 'Marruecos', 'Colombia', 'Uruguay', 'Suiza', 'Japón', 'Senegal', 'Irán', 'Corea del Sur', 'Ecuador', 'Austria', 'Australia'],
  pot3: ['Noruega', 'Panamá', 'Egipto', 'Argelia', 'Escocia', 'Paraguay', 'Túnez', 'Costa de Marfil', 'Uzbekistán', 'Qatar', 'Arabia Saudita', 'Sudáfrica'],
  pot4: ['Jordania', 'Cabo Verde', 'Ghana', 'Curazao', 'Haití', 'Nueva Zelanda']
};

// <--- NUEVA ESTRUCTURA: Calendario Oficial --->
// Mapeado a la lógica del simulador: Partidos [0,1,2,3,4,5] de cada grupo y orden de brackets
export const MATCH_SCHEDULE = {
    groups: {
        A: ["11 Jun, Cd. México", "11 Jun, Guadalajara", "18 Jun, Guadalajara", "18 Jun, Atlanta", "24 Jun, Cd. México", "24 Jun, Monterrey"],
        B: ["12 Jun, Toronto", "13 Jun, San Francisco", "18 Jun, Los Angeles", "18 Jun, Vancouver", "24 Jun, Seattle", "24 Jun, Vancouver"],
        C: ["13 Jun, Boston", "13 Jun, NY/NJ", "19 Jun, Philadelphia", "19 Jun, Boston", "24 Jun, Atlanta", "24 Jun, Miami"],
        D: ["12 Jun, Los Angeles", "13 Jun, Vancouver", "19 Jun, San Francisco", "19 Jun, Seattle", "25 Jun, San Francisco", "25 Jun, Los Angeles"],
        E: ["14 Jun, Philadelphia", "14 Jun, Houston", "20 Jun, Toronto", "20 Jun, Kansas City", "25 Jun, NY/NJ", "25 Jun, Philadelphia"],
        F: ["14 Jun, Dallas", "14 Jun, Monterrey", "20 Jun, Houston", "20 Jun, Monterrey", "25 Jun, Kansas City", "25 Jun, Dallas"],
        G: ["15 Jun, Los Angeles", "15 Jun, Seattle", "21 Jun, Los Angeles", "21 Jun, Vancouver", "26 Jun, Vancouver", "26 Jun, Seattle"],
        H: ["15 Jun, Miami", "15 Jun, Atlanta", "21 Jun, Miami", "21 Jun, Atlanta", "26 Jun, Guadalajara", "26 Jun, Houston"],
        I: ["16 Jun, NY/NJ", "16 Jun, Boston", "22 Jun, NY/NJ", "22 Jun, Philadelphia", "26 Jun, Toronto", "26 Jun, Boston"],
        J: ["16 Jun, Kansas City", "16 Jun, San Francisco", "22 Jun, Dallas", "22 Jun, San Francisco", "27 Jun, Dallas", "27 Jun, Kansas City"],
        K: ["17 Jun, Houston", "17 Jun, Cd. México", "23 Jun, Houston", "23 Jun, Guadalajara", "27 Jun, Atlanta", "27 Jun, Miami"],
        L: ["17 Jun, Toronto", "17 Jun, Dallas", "23 Jun, Boston", "23 Jun, Toronto", "27 Jun, Philadelphia", "27 Jun, NY/NJ"]
    },
    knockout: {
        r32: [
            "29 Jun, Boston", "28 Jun, Los Angeles", "29 Jun, Monterrey", "29 Jun, Houston", 
            "2 Jul, Toronto", "2 Jul, Los Angeles", "3 Jul, Kansas City", "1 Jul, Atlanta",
            "1 Jul, San Francisco", "30 Jun, Dallas", "30 Jun, NY/NJ", "3 Jul, Dallas",
            "30 Jun, Cd. México", "2 Jul, Vancouver", "3 Jul, Miami", "1 Jul, Seattle"
        ],
        r16: [
            "4 Jul, Philadelphia", "4 Jul, Houston", "6 Jul, Dallas", "6 Jul, Seattle",
            "5 Jul, NY/NJ", "5 Jul, Cd. México", "7 Jul, Atlanta", "7 Jul, Vancouver"
        ],
        qf: [
            "9 Jul, Boston", "10 Jul, Los Angeles", "11 Jul, Miami", "11 Jul, Kansas City"
        ],
        sf: [
            "14 Jul, Dallas", "15 Jul, Atlanta"
        ],
        third: "18 Jul, Miami",
        final: "19 Jul, New York / New Jersey"
    }
};