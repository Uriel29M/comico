/*
==========================================================
 CÔMICO - DATABASE: CHINA RIVAL PUBLISHERS
==========================================================
*/
const ChinaRivals = [
    {
        id: 'china_hqs',
        name: 'China HQs',
        logo: 'https://i.pinimg.com/736x/02/bd/9c/02bd9c2f308be3c179b4a83b49ad6e94.jpg',
        country: 'China',
        marketShare: 35,
        prestige: 70,
        cash: 420000,
        description: 'A maior publicadora de manhuas, com foco em fantasia (Wuxia/Xianxia).',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_palacio_jade", initialSealCount: 2, initialEmployeeCount: 7, name: "Palácio de Jade", description: "O estúdio principal da China HQs, focado em Wuxia.", cost: 500000, location: { id: "loc_jade", name: "Palácio de Jade", cost: 0, upkeep: 2500, capacity: 30 }, studio: { name: "Palácio de Jade", cash: 50000, specializationId: "fantasy", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_distrito_panda", initialSealCount: 2, initialEmployeeCount: 6, name: "Distrito do Panda", description: "Estúdio de comédia e histórias infantis.", cost: 300000, location: { id: "loc_panda", name: "Distrito do Panda", cost: 0, upkeep: 1500, capacity: 20 }, studio: { name: "Distrito do Panda", cash: 25000, specializationId: "infantil", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_oficina_dragao", initialSealCount: 2, initialEmployeeCount: 6, name: "Oficina do Dragão", description: "Divisão de fantasia épica e mitologia chinesa.", cost: 450000, location: { id: "loc_dragao_china", name: "Oficina do Dragão", cost: 0, upkeep: 2200, capacity: 25 }, studio: { name: "Oficina do Dragão", cash: 40000, specializationId: "fantasy", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_torre_perola", initialSealCount: 2, initialEmployeeCount: 5, name: "Torre da Pérola", description: "Estúdio de dramas históricos e de romance.", cost: 380000, location: { id: "loc_perola", name: "Torre da Pérola", cost: 0, upkeep: 1900, capacity: 22 }, studio: { name: "Torre da Pérola", cash: 32000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_jardim_bambu", initialSealCount: 2, initialEmployeeCount: 5, name: "Jardim de Bambu", description: "Estúdio de histórias contemplativas e artísticas.", cost: 280000, location: { id: "loc_bambu_china", name: "Jardim de Bambu", cost: 0, upkeep: 1400, capacity: 15 }, studio: { name: "Jardim de Bambu", cash: 22000, specializationId: "experimental", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_salao_fenix", initialSealCount: 2, initialEmployeeCount: 5, name: "Salão da Fênix", description: "Selo de luxo para edições especiais e artbooks.", cost: 400000, location: { id: "loc_fenix_china", name: "Salão da Fênix", cost: 0, upkeep: 2000, capacity: 18 }, studio: { name: "Salão da Fênix", cash: 35000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    },
    {
        id: 'zhejiang_boa_arte',
        name: 'Zhejiang Boa Arte',
        logo: 'https://i.pinimg.com/736x/75/fc/1c/75fc1c92566afe88db25ba083f4d5272.jpg',
        country: 'China',
        marketShare: 20,
        prestige: 65,
        cash: 265000,
        description: 'Conhecida por suas belas artes e histórias de romance histórico.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_vale_da_seda", initialSealCount: 2, initialEmployeeCount: 7, name: "Vale da Seda", description: "Estúdio principal, focado em romance histórico com arte primorosa.", cost: 350000, location: { id: "loc_seda", name: "Vale da Seda", cost: 0, upkeep: 1800, capacity: 20 }, studio: { name: "Vale da Seda", cash: 30000, specializationId: "classic", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_academia_montanha", initialSealCount: 2, initialEmployeeCount: 6, name: "Academia da Montanha", description: "Estúdio de Wuxia com foco em artes marciais e filosofia.", cost: 300000, location: { id: "loc_montanha", name: "Academia da Montanha", cost: 0, upkeep: 1500, capacity: 18 }, studio: { name: "Academia da Montanha", cash: 25000, specializationId: "fantasy", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_casa_lotus", initialSealCount: 1, initialEmployeeCount: 5, name: "Casa do Lótus", description: "Selo para dramas e histórias contemplativas.", cost: 250000, location: { id: "loc_lotus_china", name: "Casa do Lótus", cost: 0, upkeep: 1200, capacity: 12 }, studio: { name: "Casa do Lótus", cash: 20000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] }
        ]
    },
    {
        id: 'guandong_novo_seculo',
        name: 'Guandong Novo Século',
        logo: 'https://i.pinimg.com/736x/d9/b2/60/d9b26013399445414f6e0b06846591b7.jpg',
        country: 'China',
        marketShare: 18,
        prestige: 63,
        cash: 243000,
        description: 'Focada em manhuas de ação moderna e ficção científica.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_porto_do_sul", initialSealCount: 2, initialEmployeeCount: 6, name: "Porto do Sul", description: "Estúdio de ação urbana e thrillers policiais.", cost: 400000, location: { id: "loc_sul", name: "Porto do Sul", cost: 0, upkeep: 2000, capacity: 22 }, studio: { name: "Porto do Sul", cash: 35000, specializationId: "noir", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_oficina_do_rio", initialSealCount: 1, initialEmployeeCount: 5, name: "Oficina do Rio", description: "Divisão de ficção científica e mecha.", cost: 420000, location: { id: "loc_rio", name: "Oficina do Rio", cost: 0, upkeep: 2100, capacity: 24 }, studio: { name: "Oficina do Rio", cash: 38000, specializationId: "scifi", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_torre_horizonte", initialSealCount: 1, initialEmployeeCount: 5, name: "Torre Horizonte", description: "Estúdio principal, focado em grandes produções de ação.", cost: 450000, location: { id: "loc_horizonte_china", name: "Torre Horizonte", cost: 0, upkeep: 2300, capacity: 25 }, studio: { name: "Torre Horizonte", cash: 40000, specializationId: "commercial", cultureId: "corporativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'manhua_chineses',
        name: 'Manhua Chineses',
        logo: 'https://i.pinimg.com/736x/b3/b5/dc/b3b5dc60afa25b032b655e276bb5b9a9.jpg',
        country: 'China',
        marketShare: 15,
        prestige: 60,
        cash: 210000,
        description: 'Editora estatal que promove histórias com temas culturais chineses.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_templo_da_tinta", initialSealCount: 2, initialEmployeeCount: 8, name: "Templo da Tinta", description: "Estúdio focado em arte tradicional e histórias folclóricas.", cost: 300000, location: { id: "loc_tinta", name: "Templo da Tinta", cost: 0, upkeep: 1500, capacity: 18 }, studio: { name: "Templo da Tinta", cash: 25000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_pavilhao_imperial", initialSealCount: 2, initialEmployeeCount: 7, name: "Pavilhão Imperial", description: "Divisão de dramas históricos sobre as dinastias chinesas.", cost: 320000, location: { id: "loc_imperial_china", name: "Pavilhão Imperial", cost: 0, upkeep: 1600, capacity: 20 }, studio: { name: "Pavilhão Imperial", cash: 28000, specializationId: "classic", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    },
    {
        id: 'u29_hqs',
        name: 'U29 HQs',
        logo: 'https://i.pinimg.com/736x/78/4f/59/784f59de6a40b1f73e43c19ce6dc97d6.jpg',
        country: 'China',
        marketShare: 12,
        prestige: 68,
        cash: 188000,
        description: 'Editora jovem e moderna, com foco em e-sports e temas urbanos.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_distrito_neon", initialSealCount: 2, initialEmployeeCount: 6, name: "Distrito Neon", description: "Estúdio principal, focado em histórias de e-sports e cultura jovem.", cost: 380000, location: { id: "loc_neon_china", name: "Distrito Neon", cost: 0, upkeep: 1900, capacity: 20 }, studio: { name: "Distrito Neon", cash: 32000, specializationId: "commercial", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_torre_future", initialSealCount: 2, initialEmployeeCount: 5, name: "Torre Future", description: "Divisão de ficção científica e temas futuristas.", cost: 400000, location: { id: "loc_future", name: "Torre Future", cost: 0, upkeep: 2000, capacity: 22 }, studio: { name: "Torre Future", cash: 35000, specializationId: "scifi", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_laboratorio_pulse", initialSealCount: 2, initialEmployeeCount: 4, name: "Laboratório Pulse", description: "Estúdio experimental para webcomics e formatos digitais.", cost: 350000, location: { id: "loc_pulse_china", name: "Laboratório Pulse", cost: 0, upkeep: 1700, capacity: 18 }, studio: { name: "Laboratório Pulse", cash: 30000, specializationId: "digital", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_oficina_east", initialSealCount: 2, initialEmployeeCount: 4, name: "Oficina East", description: "Estúdio de ação urbana com influências de filmes de Hong Kong.", cost: 360000, location: { id: "loc_east", name: "Oficina East", cost: 0, upkeep: 1800, capacity: 19 }, studio: { name: "Oficina East", cash: 31000, specializationId: "manga", cultureId: "competitivo" }, employees: [], series: [] }
        ]
    }
];