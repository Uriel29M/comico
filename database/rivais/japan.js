/*
==========================================================
 CÔMICO - DATABASE: JAPAN RIVAL PUBLISHERS
==========================================================
*/
const JapanRivals = [
    {
        id: 'suzuka_shan',
        name: 'Suzuka Shan',
        logo: 'https://i.pinimg.com/736x/20/50/f7/2050f715027fcf3730f0d21dd0a1a076.jpg',
        country: 'Japão',
        marketShare: 40,
        prestige: 92,
        cash: 492000,
        description: 'A gigante dos mangás Shōnen e Seinen, com alcance global.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            { id: "target_torre_fuji", initialSealCount: 3, name: "Torre Fuji", description: "A principal torre de produção da Suzuka Shan, onde os maiores sucessos Shōnen são criados.", initialEmployeeCount: 10, cost: 850000, location: { id: "location_fuji_template", name: "Torre Fuji", description: "Um arranha-céu moderno em Shinjuku.", cost: 0, upkeep: 6000, capacity: 50, bonus: 1.3, prestige: 40 }, studio: { name: "Torre Fuji", cash: 100000, specializationId: "manga", cultureId: "corporativo" }, employees: [ ] , series: [] },
            { id: "target_distrito_hinata",initialSealCount: 2, name: "Distrito Hinata", description: "Estúdio focado em mangás Shoujo e de romance.", cost: 400000, initialEmployeeCount: 9, location: { id: "loc_sakura", name: "Distrito Sakura", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Distrito Sakura", cash: 40000, specializationId: "manga", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_oficina_oni",initialSealCount: 2, name: "Oficina Oni", description: "Divisão especializada em mangás de terror e folclore sombrio.", cost: 350000, initialEmployeeCount: 8, location: { id: "loc_oni", name: "Oficina Oni", cost: 0, upkeep: 1800, capacity: 15 }, studio: { name: "Oficina Oni", cash: 30000, specializationId: "horror", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_pavilhao_kitsune",initialSealCount: 2, name: "Pavilhão Kitsune", description: "Estúdio de fantasia e aventura com foco em mitologia japonesa.", cost: 380000, initialEmployeeCount: 8, location: { id: "loc_kitsune", name: "Pavilhão Kitsune", cost: 0, upkeep: 1900, capacity: 18 }, studio: { name: "Pavilhão Kitsune", cash: 32000, specializationId: "fantasy", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_divisao_raijin", initialSealCount: 2, name: "Divisão Raijin", description: "Focado em mangás de ação com superpoderes e batalhas elétricas.", cost: 420000, initialEmployeeCount: 7, location: { id: "loc_raijin", name: "Divisão Raijin", cost: 0, upkeep: 2100, capacity: 22 }, studio: { name: "Divisão Raijin", cash: 38000, specializationId: "superhero", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_templo_do_dragao", initialSealCount: 2, name: "Templo do Dragão", description: "Estúdio para épicos de fantasia de larga escala.", cost: 450000, initialEmployeeCount: 7, location: { id: "loc_dragao", name: "Templo do Dragão", cost: 0, upkeep: 2300, capacity: 24 }, studio: { name: "Templo do Dragão", cash: 42000, specializationId: "fantasy", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_vila_shonen", initialSealCount: 2, name: "Vila Shōnen", description: "Campo de treinamento para novos talentos do gênero Shōnen.", cost: 500000, initialEmployeeCount: 7, location: { id: "loc_shonen", name: "Vila Shōnen", cost: 0, upkeep: 2500, capacity: 25 }, studio: { name: "Vila Shōnen", cash: 50000, specializationId: "school", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_laboratorio_seinen", initialSealCount: 2, name: "Laboratório Seinen", description: "Focado em dramas adultos, thrillers psicológicos e narrativas complexas.", cost: 480000, initialEmployeeCount: 6, location: { id: "loc_seinen", name: "Laboratório Seinen", cost: 0, upkeep: 2400, capacity: 20 }, studio: { name: "Laboratório Seinen", cash: 45000, specializationId: "adulto", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_casa_katana", initialSealCount: 2, name: "Casa Katana", description: "Estúdio de ação histórica com samurais e ninjas.", cost: 300000, initialEmployeeCount: 5, location: { id: "loc_katana", name: "Casa Katana", cost: 0, upkeep: 1500, capacity: 14 }, studio: { name: "Casa Katana", cash: 28000, specializationId: "classic", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_jardim_koi", initialSealCount: 2, name: "Jardim Koi", description: "Estúdio de slice-of-life e romances tranquilos.", cost: 280000, initialEmployeeCount: 5, location: { id: "loc_koi", name: "Jardim Koi", cost: 0, upkeep: 1400, capacity: 12 }, studio: { name: "Jardim Koi", cash: 25000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_arquivo_yokai", initialSealCount: 2, name: "Arquivo Yokai", description: "Divisão de pesquisa e desenvolvimento de histórias baseadas no folclore.", cost: 250000, initialEmployeeCount: 4, location: { id: "loc_yokai", name: "Arquivo Yokai", cost: 0, upkeep: 1200, capacity: 10 }, studio: { name: "Arquivo Yokai", cash: 20000, specializationId: "none", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_campus_sol_nascente", initialSealCount: 1, name: "Campus Sol Nascente", description: "Centro de treinamento e desenvolvimento de novos artistas.", cost: 350000, initialEmployeeCount: 4, location: { id: "loc_sol_nascente", name: "Campus Sol Nascente", cost: 0, upkeep: 1800, capacity: 30 }, studio: { name: "Campus Sol Nascente", cash: 30000, specializationId: "school", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'raposa_manga',
        name: 'Raposa Mangá',
        logo: 'https://i.pinimg.com/736x/38/02/4c/38024c7959789dd94dcad895dffa106a.jpg',
        country: 'Japão',
        marketShare: 32,
        prestige: 88,
        cash: 408000,
        description: 'Editora influente, conhecida por seus mangás de fantasia e romance.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_toca_da_raposa", initialSealCount: 2, name: "Toca da Raposa", description: "Estúdio principal da Raposa Mangá, focado em fantasia.", cost: 600000, initialEmployeeCount: 10, location: { id: "loc_toca_raposa", name: "Toca da Raposa", cost: 0, upkeep: 3000, capacity: 30 }, studio: { name: "Toca da Raposa", cash: 60000, specializationId: "fantasy", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_bosque_de_bambu", initialSealCount: 2, name: "Bosque de Bambu", description: "Estúdio de slice-of-life e histórias contemplativas.", cost: 250000, initialEmployeeCount: 9, location: { id: "loc_bambu", name: "Bosque de Bambu", cost: 0, upkeep: 1300, capacity: 12 }, studio: { name: "Bosque de Bambu", cash: 22000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_casa_da_lua", initialSealCount: 2, name: "Casa da Lua", description: "Estúdio de romance e drama.", cost: 320000, initialEmployeeCount: 8, location: { id: "loc_lua", name: "Casa da Lua", cost: 0, upkeep: 1600, capacity: 16 }, studio: { name: "Casa da Lua", cash: 25000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_oficina_ronin", initialSealCount: 2, name: "Oficina Ronin", description: "Focado em histórias de aventura com protagonistas solitários.", cost: 380000, initialEmployeeCount: 8, location: { id: "loc_ronin", name: "Oficina Ronin", cost: 0, upkeep: 1900, capacity: 15 }, studio: { name: "Oficina Ronin", cash: 33000, specializationId: "classic", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_salao_escarlate", initialSealCount: 2, name: "Salão Escarlate", description: "Estúdio de mistério e suspense.", cost: 350000, initialEmployeeCount: 7, location: { id: "loc_escarlate", name: "Salão Escarlate", cost: 0, upkeep: 1700, capacity: 14 }, studio: { name: "Salão Escarlate", cash: 30000, specializationId: "noir", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_templo_da_fenix", initialSealCount: 2, name: "Templo da Fênix", description: "Divisão de fantasia épica e mitologia.", cost: 420000, initialEmployeeCount: 7, location: { id: "loc_templo_fenix", name: "Templo da Fênix", cost: 0, upkeep: 2100, capacity: 18 }, studio: { name: "Templo da Fênix", cash: 40000, specializationId: "fantasy", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_porto_da_mare", initialSealCount: 2, name: "Porto da Maré", description: "Estúdio de aventura com temática naval e pirataria.", cost: 390000, initialEmployeeCount: 7, location: { id: "loc_mare", name: "Porto da Maré", cost: 0, upkeep: 2000, capacity: 17 }, studio: { name: "Porto da Maré", cash: 35000, specializationId: "classic", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_distrito_tempestade", initialSealCount: 2, name: "Distrito Tempestade", description: "Focado em ação e histórias com desastres naturais.", cost: 370000, initialEmployeeCount: 6, location: { id: "loc_tempestade", name: "Distrito Tempestade", cost: 0, upkeep: 1800, capacity: 16 }, studio: { name: "Distrito Tempestade", cash: 32000, specializationId: "experimental", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_arquivo_lotus", initialSealCount: 2, name: "Arquivo Lótus", description: "Divisão de pesquisa e documentação histórica.", cost: 220000, initialEmployeeCount: 5, location: { id: "loc_lotus", name: "Arquivo Lótus", cost: 0, upkeep: 1100, capacity: 10 }, studio: { name: "Arquivo Lótus", cash: 18000, specializationId: "none", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_vila_do_amanhecer", initialSealCount: 2, name: "Vila do Amanhecer", description: "Estúdio de slice-of-life e romances otimistas.", cost: 290000, initialEmployeeCount: 4, location: { id: "loc_amanhecer", name: "Vila do Amanhecer", cost: 0, upkeep: 1400, capacity: 13 }, studio: { name: "Vila do Amanhecer", cash: 24000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_torre_carmesim", initialSealCount: 2, name: "Torre Carmesim", description: "Estúdio de ação e fantasia sombria.", cost: 450000, initialEmployeeCount: 4, location: { id: "loc_carmesim", name: "Torre Carmesim", cost: 0, upkeep: 2200, capacity: 20 }, studio: { name: "Torre Carmesim", cash: 42000, specializationId: "fantasy", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    },
    {
        id: 'shogunkaka',
        name: 'Shogunkaka',
        logo: 'https://i.pinimg.com/736x/d0/cb/4d/d0cb4d0defb041055f4535fc8237820a.jpg',
        country: 'Japão',
        marketShare: 25,
        prestige: 85,
        cash: 335000,
        description: 'Focada em épicos históricos e de samurai, com arte tradicional.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_castelo_do_shogun", initialSealCount: 2, name: "Castelo do Shogun", description: "Estúdio principal da Shogunkaka, focado em obras históricas.", cost: 700000, initialEmployeeCount: 10, location: { id: "loc_shogun", name: "Castelo do Shogun", cost: 0, upkeep: 3500, capacity: 35 }, studio: { name: "Castelo do Shogun", cash: 70000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_quartel_samurai", initialSealCount: 2, name: "Quartel Samurai", description: "Estúdio de ação e guerra no Japão feudal.", cost: 450000, initialEmployeeCount: 9, location: { id: "loc_samurai", name: "Quartel Samurai", cost: 0, upkeep: 2300, capacity: 22 }, studio: { name: "Quartel Samurai", cash: 40000, specializationId: "classic", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_jardim_imperial", initialSealCount: 2, name: "Jardim Imperial", description: "Focado em dramas históricos e intrigas da corte.", cost: 350000, initialEmployeeCount: 8, location: { id: "loc_imperial", name: "Jardim Imperial", cost: 0, upkeep: 1800, capacity: 18 }, studio: { name: "Jardim Imperial", cash: 30000, specializationId: "classic", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_salao_daimyo", initialSealCount: 2, name: "Salão Daimyo", description: "Estúdio de intriga política e estratégia.", cost: 380000, initialEmployeeCount: 8, location: { id: "loc_daimyo", name: "Salão Daimyo", cost: 0, upkeep: 1900, capacity: 16 }, studio: { name: "Salão Daimyo", cash: 32000, specializationId: "adulto", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_torre_do_tigre", initialSealCount: 2, name: "Torre do Tigre", description: "Estúdio de artes marciais e ação.", cost: 420000, initialEmployeeCount: 7, location: { id: "loc_tigre", name: "Torre do Tigre", cost: 0, upkeep: 2100, capacity: 20 }, studio: { name: "Torre do Tigre", cash: 38000, specializationId: "manga", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_oficina_ninja", initialSealCount: 2, name: "Oficina Ninja", description: "Estúdio de ação e espionagem.", cost: 400000, initialEmployeeCount: 7, location: { id: "loc_ninja", name: "Oficina Ninja", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Oficina Ninja", cash: 35000, specializationId: "classic", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_monasterio_zen", initialSealCount: 2, name: "Monastério Zen", description: "Focado em histórias filosóficas e contemplativas.", cost: 300000, initialEmployeeCount: 6, location: { id: "loc_zen", name: "Monastério Zen", cost: 0, upkeep: 1500, capacity: 12 }, studio: { name: "Monastério Zen", cash: 25000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_arquivo_kyoto", initialSealCount: 2, name: "Arquivo Kyoto", description: "Divisão de pesquisa e referência histórica.", cost: 280000, initialEmployeeCount: 5, location: { id: "loc_kyoto", name: "Arquivo Kyoto", cost: 0, upkeep: 1400, capacity: 10 }, studio: { name: "Arquivo Kyoto", cash: 22000, specializationId: "none", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_portal_do_dragao", initialSealCount: 2, name: "Portal do Dragão", description: "Estúdio de fantasia e mitologia oriental.", cost: 480000, initialEmployeeCount: 5, location: { id: "loc_portal_dragao", name: "Portal do Dragão", cost: 0, upkeep: 2400, capacity: 24 }, studio: { name: "Portal do Dragão", cash: 45000, specializationId: "fantasy", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_casa_da_cerejeira", initialSealCount: 1, name: "Casa da Cerejeira", description: "Estúdio de romance ambientado no Japão histórico.", cost: 320000, initialEmployeeCount: 5, location: { id: "loc_cerejeira", name: "Casa da Cerejeira", cost: 0, upkeep: 1600, capacity: 15 }, studio: { name: "Casa da Cerejeira", cash: 28000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'quadro_fenix_manga',
        name: 'Quadro Fênix Mangá',
        logo: 'https://i.pinimg.com/736x/3d/99/9c/3d999c178028c51505909a0e79ee625e.jpg',
        country: 'Japão',
        marketShare: 15,
        prestige: 78,
        cash: 228000,
        description: 'Editora de vanguarda, especializada em ficção científica e obras experimentais.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_ninho_da_fenix", initialSealCount: 2, initialEmployeeCount: 8, name: "Ninho da Fênix", description: "Estúdio principal da Quadro Fênix, focado em obras experimentais.", cost: 550000, location: { id: "loc_fenix", name: "Ninho da Fênix", cost: 0, upkeep: 2800, capacity: 28 }, studio: { name: "Ninho da Fênix", cash: 50000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_brasa_atelier", initialSealCount: 2, initialEmployeeCount: 7, name: "Brasa Atelier", description: "Estúdio de ação com arte explosiva.", cost: 380000, location: { id: "loc_brasa", name: "Brasa Atelier", cost: 0, upkeep: 1900, capacity: 18 }, studio: { name: "Brasa Atelier", cash: 35000, specializationId: "manga", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_horizonte_88", initialSealCount: 2, initialEmployeeCount: 6, name: "Horizonte 88", description: "Focado em ficção científica com estética retrô dos anos 80.", cost: 400000, location: { id: "loc_horizonte", name: "Horizonte 88", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Horizonte 88", cash: 38000, specializationId: "scifi", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_torre_rubra", initialSealCount: 1, initialEmployeeCount: 5, name: "Torre Rubra", description: "Estúdio de mistério e suspense psicológico.", cost: 350000, location: { id: "loc_rubra", name: "Torre Rubra", cost: 0, upkeep: 1700, capacity: 15 }, studio: { name: "Torre Rubra", cash: 30000, specializationId: "noir", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_laboratorio_ascensao", initialSealCount: 1, initialEmployeeCount: 4, name: "Laboratório Ascensão", description: "Divisão de ficção científica transumanista e experimental.", cost: 450000, location: { id: "loc_ascensao", name: "Laboratório Ascensão", cost: 0, upkeep: 2200, capacity: 22 }, studio: { name: "Laboratório Ascensão", cash: 42000, specializationId: "experimental", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'akira_shoteen',
        name: 'Akira Shoteen',
        logo: 'https://i.pinimg.com/736x/a5/ee/9e/a5ee9e779ef3641e47459e0d43ac4730.jpg',
        country: 'Japão',
        marketShare: 18,
        prestige: 81,
        cash: 261000,
        description: 'Potência em mangás de ação e cyberpunk.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_distrito_neo", initialSealCount: 2, initialEmployeeCount: 6, name: "Distrito Neo", description: "Estúdio principal da Akira Shoteen, focado em cyberpunk.", cost: 650000, location: { id: "loc_neo", name: "Distrito Neo", cost: 0, upkeep: 3200, capacity: 32 }, studio: { name: "Distrito Neo", cash: 65000, specializationId: "scifi", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_oficina_cyber", initialSealCount: 2, initialEmployeeCount: 5, name: "Oficina Cyber", description: "Divisão de desenvolvimento de tecnologia e histórias de ficção científica.", cost: 480000, location: { id: "loc_cyber", name: "Oficina Cyber", cost: 0, upkeep: 2400, capacity: 25 }, studio: { name: "Oficina Cyber", cash: 45000, specializationId: "scifi", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_hangar_horizon", initialSealCount: 1, initialEmployeeCount: 5, name: "Hangar Horizon", description: "Estúdio focado em mecha e space opera.", cost: 520000, location: { id: "loc_hangar", name: "Hangar Horizon", cost: 0, upkeep: 2600, capacity: 28 }, studio: { name: "Hangar Horizon", cash: 50000, specializationId: "scifi", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_bloco_pulse", initialSealCount: 1, initialEmployeeCount: 4, name: "Bloco Pulse", description: "Estúdio de ação urbana e thrillers de alta velocidade.", cost: 450000, location: { id: "loc_pulse", name: "Bloco Pulse", cost: 0, upkeep: 2200, capacity: 24 }, studio: { name: "Bloco Pulse", cash: 42000, specializationId: "manga", cultureId: "competitivo" }, employees: [], series: [] }
        ]
    }
];