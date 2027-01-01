/*
==========================================================
 CÔMICO - DATABASE: SPAIN RIVAL PUBLISHERS
==========================================================
*/
const SpainRivals = [
    {
        id: 'normal_editorial',
        name: 'Normal Editorial',
        logo: 'https://i.pinimg.com/736x/48/64/7b/48647b6c85d109f40b13a802afac8472.jpg',
        country: 'Espanha',
        marketShare: 35,
        prestige: 76,
        cash: 426000,
        description: 'Líder de mercado, publicando obras europeias, americanas e mangás.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_casa_madrid", initialEmployeeCount: 5, name: "Casa Madrid", description: "O estúdio principal da Normal, responsável pela curadoria e licenciamento.", cost: 450000, location: { id: "loc_madrid", name: "Casa Madrid", cost: 0, upkeep: 2200, capacity: 25 }, studio: { name: "Casa Madrid", cash: 40000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_plaza_del_sol", initialEmployeeCount: 4, name: "Plaza del Sol", description: "Divisão focada em super-heróis e best-sellers americanos.", cost: 400000, location: { id: "loc_sol", name: "Plaza del Sol", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Plaza del Sol", cash: 35000, specializationId: "superhero", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_biblioteca_cervantes", initialEmployeeCount: 3,  name: "Biblioteca Cervantes", description: "Selo para romances gráficos e adaptações literárias.", cost: 350000, location: { id: "loc_cervantes", name: "Biblioteca Cervantes", cost: 0, upkeep: 1800, capacity: 15 }, studio: { name: "Biblioteca Cervantes", cash: 30000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'globeta_quadros',
        name: 'Globeta Quadros',
        logo: 'https://i.pinimg.com/736x/a3/70/f9/a370f9d50a4a18d12c9507aced661709.jpg',
        country: 'Espanha',
        marketShare: 25,
        prestige: 74,
        cash: 324000,
        description: 'Forte presença com super-heróis e quadrinhos independentes americanos.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_mundo_house", initialEmployeeCount: 6,  name: "Mundo House", description: "Estúdio principal, focado em grandes eventos de super-heróis.", cost: 420000, location: { id: "loc_mundo", name: "Mundo House", cost: 0, upkeep: 2100, capacity: 22 }, studio: { name: "Mundo House", cash: 38000, specializationId: "superhero", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_atlas_bureau", initialEmployeeCount: 5,  name: "Atlas Bureau", description: "Divisão para títulos independentes e de vanguarda.", cost: 300000, location: { id: "loc_atlas", name: "Atlas Bureau", cost: 0, upkeep: 1500, capacity: 18 }, studio: { name: "Atlas Bureau", cash: 25000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_iberia_campus", initialEmployeeCount: 4,  name: "Iberia Campus", description: "Campus para desenvolvimento de novos talentos espanhóis.", cost: 350000, location: { id: "loc_iberia", name: "Iberia Campus", cost: 0, upkeep: 1700, capacity: 20 }, studio: { name: "Iberia Campus", cash: 30000, specializationId: "school", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'egg_edicoes',
        name: 'EGG Edições',
        logo: 'https://i.pinimg.com/736x/f2/db/53/f2db5367b5e0afd4246d6a715b87a94a.jpg',
        country: 'Espanha',
        marketShare: 15,
        prestige: 70,
        cash: 220000,
        description: 'Editora focada em autores espanhóis e romances gráficos.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_casca_atelier",  initialEmployeeCount: 5, name: "Casca Atelier", description: "Estúdio principal da EGG, focado em romances gráficos autorais.", cost: 280000, location: { id: "loc_casca", name: "Casca Atelier", cost: 0, upkeep: 1400, capacity: 15 }, studio: { name: "Casca Atelier", cash: 22000, specializationId: "indie", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_gema_studio",  initialEmployeeCount: 3, name: "Gema Studio", description: "Estúdio para obras experimentais e de arte.", cost: 220000, location: { id: "loc_gema", name: "Gema Studio", cost: 0, upkeep: 1100, capacity: 12 }, studio: { name: "Gema Studio", cash: 18000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'astebirre',
        name: 'Astebirre',
        logo: 'https://i.pinimg.com/736x/0d/4e/03/0d4e0388a240cbc8a39d495b9eeec354.jpg',
        country: 'Espanha',
        marketShare: 12,
        prestige: 68,
        cash: 188000,
        description: 'Editora basca conhecida por suas obras de humor e crítica social.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_costa_norte", initialEmployeeCount: 3,  name: "Costa Norte", description: "Estúdio principal, focado em sátira e humor gráfico.", cost: 250000, location: { id: "loc_costa", name: "Costa Norte", cost: 0, upkeep: 1300, capacity: 14 }, studio: { name: "Costa Norte", cash: 20000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_porto_verde", initialEmployeeCount: 2, name: "Porto Verde", description: "Selo para quadrinhos com temática política e social.", cost: 200000, location: { id: "loc_porto", name: "Porto Verde", cost: 0, upkeep: 1000, capacity: 10 }, studio: { name: "Porto Verde", cash: 15000, specializationId: "indie", cultureId: "academico" }, employees: [], series: [] }
        ]
    }
];