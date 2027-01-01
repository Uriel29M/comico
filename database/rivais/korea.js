/*
==========================================================
 CÔMICO - DATABASE: KOREA RIVAL PUBLISHERS
==========================================================
*/
const KoreaRivals = [
    {
        id: 'nunca_webtoon',
        name: 'Nunca Webtoon',
        logo: 'https://i.pinimg.com/736x/59/8b/9a/598b9ad222d94b97e64332cd75a026c6.jpg',
        country: 'Coréia',
        marketShare: 50,
        prestige: 88,
        cash: 588000,
        description: 'A plataforma dominante de webtoons, definindo tendências globais.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_vertical_labs", initialSealCount: 3,  initialEmployeeCount: 7,  name: "Vertical Labs", description: "O laboratório principal da Nunca, focado em otimizar a experiência de leitura vertical.", cost: 700000, location: { id: "loc_vertical", name: "Vertical Labs", cost: 0, upkeep: 3500, capacity: 40 }, studio: { name: "Vertical Labs", cash: 70000, specializationId: "digital", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_infinite_scroll", initialSealCount: 3,  initialEmployeeCount: 6,  name: "Infinite Scroll", description: "Estúdio de desenvolvimento de novas tecnologias para webtoons.", cost: 500000, location: { id: "loc_scroll", name: "Infinite Scroll", cost: 0, upkeep: 2500, capacity: 25 }, studio: { name: "Infinite Scroll", cash: 45000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_canvas_factory", initialSealCount: 2,   initialEmployeeCount: 5, name: "Canvas Factory", description: "Plataforma para novos criadores publicarem suas obras.", cost: 400000, location: { id: "loc_canvas", name: "Canvas Factory", cost: 0, upkeep: 2000, capacity: 100 }, studio: { name: "Canvas Factory", cash: 35000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_creator_campus", initialSealCount: 2,  initialEmployeeCount: 5,  name: "Creator Campus", description: "Campus de treinamento para aspirantes a artistas de webtoon.", cost: 450000, location: { id: "loc_creator_campus", name: "Creator Campus", cost: 0, upkeep: 2200, capacity: 50 }, studio: { name: "Creator Campus", cash: 40000, specializationId: "school", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_story_engine", initialSealCount: 2,  initialEmployeeCount: 5,  name: "Story Engine", description: "Divisão de roteiristas focada em criar histórias com alto potencial de viralização.", cost: 550000, location: { id: "loc_story_engine", name: "Story Engine", cost: 0, upkeep: 2800, capacity: 30 }, studio: { name: "Story Engine", cash: 50000, specializationId: "commercial", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_mobile_forge", initialSealCount: 2,  initialEmployeeCount: 4,  name: "Mobile Forge", description: "Estúdio de otimização para performance em dispositivos móveis.", cost: 380000, location: { id: "loc_mobile_forge", name: "Mobile Forge", cost: 0, upkeep: 1900, capacity: 20 }, studio: { name: "Mobile Forge", cash: 32000, specializationId: "digital", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_pixel_district", initialSealCount: 2,   initialEmployeeCount: 4, name: "Pixel District", description: "Estúdio de arte e colorização para os principais títulos.", cost: 420000, location: { id: "loc_pixel_district", name: "Pixel District", cost: 0, upkeep: 2100, capacity: 35 }, studio: { name: "Pixel District", cash: 38000, specializationId: "premium", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_digital_hive", initialSealCount: 2,  initialEmployeeCount: 4,  name: "Digital Hive", description: "A 'colmeia' de marketing digital e gerenciamento de redes sociais.", cost: 350000, location: { id: "loc_digital_hive", name: "Digital Hive", cost: 0, upkeep: 1700, capacity: 28 }, studio: { name: "Digital Hive", cash: 30000, specializationId: "digital", cultureId: "competitivo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'daemon_hq',
        name: 'Daemon HQ',
        logo: 'https://i.pinimg.com/736x/6a/fc/ee/6afcee0da08bf3dd43e5ee516209fd85.jpg',
        country: 'Coréia',
        marketShare: 30,
        prestige: 85,
        cash: 385000,
        description: 'Principal concorrente da Nunca, focada em ação e fantasia de alta qualidade.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_torre_han",  initialEmployeeCount: 7, name: "Torre Han", description: "A sede da Daemon, focada em grandes produções de ação.", cost: 650000, location: { id: "loc_han", name: "Torre Han", cost: 0, upkeep: 3200, capacity: 35 }, studio: { name: "Torre Han", cash: 60000, specializationId: "manga", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_distrito_seoul",  initialEmployeeCount: 6, name: "Distrito Seoul", description: "Estúdio de dramas urbanos e thrillers.", cost: 450000, location: { id: "loc_seoul", name: "Distrito Seoul", cost: 0, upkeep: 2200, capacity: 25 }, studio: { name: "Distrito Seoul", cash: 40000, specializationId: "noir", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_oficina_neon",  initialEmployeeCount: 5, name: "Oficina Neon", description: "Estúdio de arte com foco em cenários cyberpunk e sci-fi.", cost: 400000, location: { id: "loc_neon_korea", name: "Oficina Neon", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Oficina Neon", cash: 35000, specializationId: "scifi", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_laboratorio_dragao", initialEmployeeCount: 4, name: "Laboratório Dragão", description: "Divisão de fantasia épica e mitologia coreana.", cost: 500000, location: { id: "loc_dragao_korea", name: "Laboratório Dragão", cost: 0, upkeep: 2500, capacity: 28 }, studio: { name: "Laboratório Dragão", cash: 48000, specializationId: "fantasy", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'kraken_entretenimento',
        name: 'Kraken Entretenimento',
        logo: 'https://i.pinimg.com/736x/a6/62/63/a662631bd00921ca0d82c0da3b516b77.jpg',
        country: 'Coréia',
        marketShare: 25,
        prestige: 82,
        cash: 332000,
        description: 'Grande empresa de entretenimento que entrou no mercado de webtoons com força total.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_kraken_depths", initialEmployeeCount: 6, name: "Kraken Depths", description: "O estúdio principal, focado em blockbusters e adaptações de K-dramas.", cost: 750000, location: { id: "loc_depths", name: "Kraken Depths", cost: 0, upkeep: 3800, capacity: 45 }, studio: { name: "Kraken Depths", cash: 75000, specializationId: "commercial", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_abyss_division", initialEmployeeCount: 5, name: "Abyss Division", description: "Divisão de terror e suspense.", cost: 400000, location: { id: "loc_abyss", name: "Abyss Division", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Abyss Division", cash: 35000, specializationId: "horror", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_coral_campus", initialEmployeeCount: 5,  name: "Coral Campus", description: "Campus de treinamento para ídolos que se tornam personagens de webtoon.", cost: 500000, location: { id: "loc_coral", name: "Coral Campus", cost: 0, upkeep: 2500, capacity: 30 }, studio: { name: "Coral Campus", cash: 45000, specializationId: "school", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_wave_factory", initialEmployeeCount: 4, name: "Wave Factory", description: "Fábrica de hits, focada em romances e comédias românticas.", cost: 480000, location: { id: "loc_wave", name: "Wave Factory", cost: 0, upkeep: 2400, capacity: 28 }, studio: { name: "Wave Factory", cash: 42000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_ocean_bureau", initialEmployeeCount: 4,  name: "Ocean Bureau", description: "Divisão de licenciamento e parcerias internacionais.", cost: 420000, location: { id: "loc_ocean", name: "Ocean Bureau", cost: 0, upkeep: 2100, capacity: 22 }, studio: { name: "Ocean Bureau", cash: 38000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_horizon_block", initialEmployeeCount: 4,  name: "Horizon Block", description: "Estúdio de ficção científica e fantasia.", cost: 460000, location: { id: "loc_horizon_korea", name: "Horizon Block", cost: 0, upkeep: 2300, capacity: 26 }, studio: { name: "Horizon Block", cash: 41000, specializationId: "scifi", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_pearl_station", initialEmployeeCount: 4,  name: "Pearl Station", description: "Selo de luxo para webtoons com arte excepcional.", cost: 550000, location: { id: "loc_pearl", name: "Pearl Station", cost: 0, upkeep: 2700, capacity: 20 }, studio: { name: "Pearl Station", cash: 52000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_leviathan_hall", initialEmployeeCount: 3,  name: "Leviathan Hall", description: "Estúdio para grandes eventos e crossovers entre séries.", cost: 600000, location: { id: "loc_leviathan", name: "Leviathan Hall", cost: 0, upkeep: 3000, capacity: 32 }, studio: { name: "Leviathan Hall", cash: 58000, specializationId: "commercial", cultureId: "competitivo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'seoul_imagens',
        name: 'Seoul Imagens',
        logo: 'https://i.pinimg.com/736x/32/28/83/3228839448c1cd87abd9217a181235eb.jpg',
        country: 'Coréia',
        marketShare: 15,
        prestige: 75,
        cash: 225000,
        description: 'Editora tradicional que está migrando do impresso para o digital.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_skyline_center",  initialEmployeeCount: 7, name: "Skyline Center", description: "Estúdio principal, focado na digitalização do acervo e novos projetos digitais.", cost: 350000, location: { id: "loc_skyline", name: "Skyline Center", cost: 0, upkeep: 1800, capacity: 20 }, studio: { name: "Skyline Center", cash: 30000, specializationId: "digital", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_river_block",  initialEmployeeCount: 6, name: "River Block", description: "Divisão de dramas e histórias realistas.", cost: 300000, location: { id: "loc_river", name: "River Block", cost: 0, upkeep: 1500, capacity: 18 }, studio: { name: "River Block", cash: 25000, specializationId: "indie", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_pixel_works", initialEmployeeCount: 5,  name: "Pixel Works", description: "Estúdio de arte digital e colorização.", cost: 280000, location: { id: "loc_pixel", name: "Pixel Works", cost: 0, upkeep: 1400, capacity: 15 }, studio: { name: "Pixel Works", cash: 22000, specializationId: "digital", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'haskan',
        name: 'Haskan',
        logo: 'https://i.pinimg.com/736x/32/d4/1f/32d41f2f1f803a336d5d4e4f31198796.jpg',
        country: 'Coréia',
        marketShare: 10,
        prestige: 72,
        cash: 172000,
        description: 'Conhecida por seus dramas e romances que frequentemente viram K-dramas.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_white_block",  initialEmployeeCount: 6, name: "White Block", description: "Estúdio principal, focado em romances e dramas de grande apelo popular.", cost: 320000, location: { id: "loc_white", name: "White Block", cost: 0, upkeep: 1600, capacity: 18 }, studio: { name: "White Block", cash: 28000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_blue_factory", initialEmployeeCount: 5,  name: "Blue Factory", description: "Fábrica de roteiros para adaptações de TV.", cost: 280000, location: { id: "loc_blue", name: "Blue Factory", cost: 0, upkeep: 1400, capacity: 15 }, studio: { name: "Blue Factory", cash: 22000, specializationId: "commercial", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_green_office", initialEmployeeCount: 5,  name: "Green Office", description: "Selo para histórias com temas sociais e ambientais.", cost: 250000, location: { id: "loc_green", name: "Green Office", cost: 0, upkeep: 1200, capacity: 12 }, studio: { name: "Green Office", cash: 20000, specializationId: "indie", cultureId: "academico" }, employees: [], series: [] }
        ]
    }
];