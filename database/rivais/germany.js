/*
==========================================================
 CÔMICO - DATABASE: GERMANY RIVAL PUBLISHERS
==========================================================
*/
const GermanyRivals = [
    {
        id: 'carlossen_hq',
        name: 'Carlossen HQ',
        logo: 'https://i.pinimg.com/736x/d9/d6/82/d9d68290983002fc26c14b3dca1485e7.jpg',
        country: 'Alemanha',
        marketShare: 40,
        prestige: 75,
        cash: 475000,
        description: 'A maior editora da Alemanha, publicando tanto obras locais quanto licenças de mangá.',
        employees: [], magazines: [],
        characters: [],
        acquirableStudios: [
            { id: "target_berliner_werk", initialSealCount: 2,  initialEmployeeCount: 5, name: "Berliner Werk", description: "O estúdio principal da Carlossen em Berlim, focado em obras autorais e comerciais.", cost: 450000, location: { id: "loc_berliner", name: "Berliner Werk", cost: 0, upkeep: 2200, capacity: 25 }, studio: { name: "Berliner Werk", cash: 40000, specializationId: "commercial", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_rhein_atelier",  initialSealCount: 1,  initialEmployeeCount: 4, name: "Rhein Atelier", description: "Estúdio de arte focado em romances gráficos e edições de luxo.", cost: 350000, location: { id: "loc_rhein", name: "Rhein Atelier", cost: 0, upkeep: 1800, capacity: 15 }, studio: { name: "Rhein Atelier", cash: 30000, specializationId: "premium", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_eisenhalle", initialSealCount: 1,  initialEmployeeCount: 3,  name: "Eisenhalle", description: "Divisão de produção em massa para títulos populares e licenciados.", cost: 400000, location: { id: "loc_eisenhalle", name: "Eisenhalle", cost: 0, upkeep: 2000, capacity: 30 }, studio: { name: "Eisenhalle", cash: 35000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'ogment_manga',
        name: 'Ogment Mangá',
        logo: 'https://i.pinimg.com/736x/87/f0/60/87f060658e277a5ebab54a3dcb7336b5.jpg',
        country: 'Alemanha',
        marketShare: 30,
        prestige: 72,
        cash: 372000,
        description: 'Principal rival da Carlossen no mercado de mangás.',
        employees: [], magazines: [],
        characters: [],
        acquirableStudios: [
            { id: "target_schwarzwald_campus",  initialSealCount: 2, initialEmployeeCount: 4,  name: "Schwarzwald Campus", description: "O campus principal da Ogment, focado na tradução e publicação de mangás.", cost: 400000, location: { id: "loc_schwarzwald", name: "Schwarzwald Campus", cost: 0, upkeep: 2000, capacity: 28 }, studio: { name: "Schwarzwald Campus", cash: 38000, specializationId: "manga", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_adlerwerk",  initialSealCount: 1,  initialEmployeeCount: 3, name: "Adlerwerk", description: "Estúdio de mangás de ação e fantasia (Shōnen/Seinen).", cost: 380000, location: { id: "loc_adlerwerk", name: "Adlerwerk", cost: 0, upkeep: 1900, capacity: 22 }, studio: { name: "Adlerwerk", cash: 32000, specializationId: "manga", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_eichenhaus", initialSealCount: 1,  initialEmployeeCount: 3,  name: "Eichenhaus", description: "Selo para mangás de romance e slice-of-life (Shoujo/Josei).", cost: 320000, location: { id: "loc_eichenhaus", name: "Eichenhaus", cost: 0, upkeep: 1600, capacity: 18 }, studio: { name: "Eichenhaus", cash: 28000, specializationId: "manga", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'tesoura_verlag',
        name: 'Tesoura Verlag',
        logo: 'https://i.pinimg.com/736x/15/9d/3c/159d3c8027a7508f71153090e92b8e0b.jpg',
        country: 'Alemanha',
        marketShare: 15,
        prestige: 68,
        cash: 218000,
        description: 'Focada em quadrinhos alternativos e de humor gráfico.',
        employees: [], magazines: [],
        characters: [],
        acquirableStudios: [
            { id: "target_stahlfabrik",  initialSealCount: 2,  initialEmployeeCount: 5,  name: "Stahlfabrik", description: "Estúdio com uma pegada industrial, focado em humor ácido e crítica social.", cost: 250000, location: { id: "loc_stahlfabrik", name: "Stahlfabrik", cost: 0, upkeep: 1300, capacity: 15 }, studio: { name: "Stahlfabrik", cash: 20000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_schmiede_nord", initialSealCount: 1, initialEmployeeCount: 3,  name: "Schmiede Nord", description: "Forja de novos talentos do cenário underground alemão.", cost: 200000, location: { id: "loc_schmiede", name: "Schmiede Nord", cost: 0, upkeep: 1000, capacity: 12 }, studio: { name: "Schmiede Nord", cash: 15000, specializationId: "experimental", cultureId: "descontraido" }, employees: [], series: [] }
        ]
    },
    {
        id: 'reproducao_editora',
        name: 'Reprodução Editora',
        logo: 'https://i.pinimg.com/736x/d0/e1/9d/d0e19d00490a82d251170a02767384cd.jpg',
        country: 'Alemanha',
        marketShare: 10,
        prestige: 65,
        cash: 165000,
        description: 'Especializada em republicar clássicos dos quadrinhos europeus.',
        employees: [], magazines: [],
        characters: [],
        acquirableStudios: [
            { id: "target_druckhaus", initialSealCount: 1,  initialEmployeeCount: 3,  name: "Druckhaus", description: "A 'casa de impressão' que restaura e republica obras clássicas com alta fidelidade.", cost: 280000, location: { id: "loc_druckhaus", name: "Druckhaus", cost: 0, upkeep: 1400, capacity: 10 }, studio: { name: "Druckhaus", cash: 22000, specializationId: "classic", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_klassik_zentrum", initialSealCount: 1,  initialEmployeeCount: 2,  name: "Klassik Zentrum", description: "Centro de curadoria e pesquisa de quadrinhos antigos.", cost: 220000, location: { id: "loc_klassik", name: "Klassik Zentrum", cost: 0, upkeep: 1100, capacity: 8 }, studio: { name: "Klassik Zentrum", cash: 18000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] }
        ]
    }
];