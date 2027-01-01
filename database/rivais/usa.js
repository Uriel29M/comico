/*
==========================================================
 CÔMICO - DATABASE: USA RIVAL PUBLISHERS
==========================================================
*/
const USARivals = [
    {
        id: 'hqs_maravilha',
        name: 'HQs Maravilha',
        logo: 'https://i.pinimg.com/736x/2b/7c/e9/2b7ce9a30607a534c922c5d5334d1bfe.jpg',
        country: 'EUA',
        marketShare: 45,
        prestige: 90,
        cash: 540000,
        description: 'A maior editora de super-heróis do mundo.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            {
                id: "target_excelsior_division",
                name: "Excelsior Division",
                description: "A principal divisão criativa da HQs Maravilha, responsável pelos maiores sucessos de super-heróis e sagas cósmicas.",
                cost: 650000,
                initialEmployeeCount: 6, 
                initialSealCount: 2,
                initialCharacters: [
                     ],
                location: { id: "location_excelsior_template", name: "Excelsior Tower", description: "Um andar inteiro na torre da HQs Maravilha, com vista para a cidade e tecnologia de ponta.", cost: 0, upkeep: 4000, capacity: 25, bonus: 1.2, prestige: 35, potentialFeatures: ['auditorio', 'museu', 'biblioteca'] },
                studio: { name: "Excelsior Division", cash: 70000, specializationId: "premium", cultureId: "corporativo" },
                employees: [],
            },
            { id: "target_atlas_works", name: "Atlas Works", description: "Estúdio focado em histórias clássicas e personagens legados.", cost: 320000, initialEmployeeCount: 5, initialSealCount: 1, 
                initialCharacters: [
                ],
                location: { id: "location_atlas_template", name: "Atlas Building", cost: 0, upkeep: 1800, capacity: 15, bonus: 1.05, prestige: 20 }, studio: { name: "Atlas Works", cash: 25000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_heroforge", initialSealCount: 2,name: "HeroForge", description: "Laboratório de criação de novos heróis e conceitos.", cost: 450000, initialEmployeeCount: 4, location: { id: "location_heroforge_template", name: "The Forge", cost: 0, upkeep: 2200, capacity: 12, bonus: 1.1, prestige: 25 }, studio: { name: "HeroForge", cash: 40000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_infinity_lab", initialSealCount: 2, name: "Infinity Lab", description: "Divisão responsável pelas grandes sagas cósmicas e eventos.", cost: 550000, initialEmployeeCount: 4, location: { id: "location_infinity_template", name: "Infinity Lab", cost: 0, upkeep: 3000, capacity: 20, bonus: 1.15, prestige: 30 }, studio: { name: "Infinity Lab", cash: 60000, specializationId: "premium", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_empire_house", initialSealCount: 1, name: "Empire House", description: "Estúdio focado em histórias urbanas e de rua.", cost: 280000, initialEmployeeCount: 3, location: { id: "location_empire_template", name: "Empire House", cost: 0, upkeep: 1500, capacity: 10, bonus: 1.0, prestige: 15 }, studio: { name: "Empire House", cash: 20000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_nova_campus", initialSealCount: 1, name: "Nova Campus", description: "Divisão para jovens heróis e títulos para novos leitores.", cost: 380000, initialEmployeeCount: 3, location: { id: "location_nova_template", name: "Nova Campus", cost: 0, upkeep: 2000, capacity: 18, bonus: 1.1, prestige: 22 }, studio: { name: "Nova Campus", cash: 35000, specializationId: "school", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'cd_quadrinhos',
        name: 'CD Quadrinhos',
        logo: 'https://i.pinimg.com/736x/82/09/26/820926c1532517e6e511898d0daf1872.jpg',
        country: 'EUA',
        marketShare: 42,
        prestige: 89,
        cash: 509000,
        description: 'Conhecida por seus heróis lendários e grandes eventos.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            {
                id: "target_legacy_tower",
                name: "Legacy Tower",
                description: "O coração da CD Quadrinhos, onde seus heróis mais icônicos são escritos e desenhados. Foco em tradição e grandes eventos.",
                cost: 620000,
                initialEmployeeCount: 5,
                initialSealCount: 2, 
                initialCharacters: [
                ],
                location: { id: "location_legacy_template", name: "Legacy Tower", description: "A imponente torre que domina o horizonte, um símbolo de heroísmo.", cost: 0, upkeep: 3800, capacity: 22, bonus: 1.15, prestige: 34, potentialFeatures: ['museu', 'sala_reuniao'] },
                studio: { name: "Legacy Tower", cash: 65000, specializationId: "superhero", cultureId: "corporativo" },
                employees: [],
            },
            { id: "target_justice_bureau", name: "Justice Bureau", description: "Estúdio responsável pelos títulos da equipe principal de heróis.", cost: 500000, initialEmployeeCount: 4, initialSealCount: 1, 
                initialCharacters: [
                ],
                location: { id: "location_justice_template", name: "The Bureau", cost: 0, upkeep: 2800, capacity: 18, bonus: 1.1, prestige: 28 }, studio: { name: "Justice Bureau", cash: 55000, specializationId: "superhero", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_prime_division", initialSealCount: 2, name: "Prime Division", description: "Divisão que explora realidades alternativas e o multiverso.", cost: 480000, initialEmployeeCount: 4, location: { id: "location_prime_template", name: "Prime Building", cost: 0, upkeep: 2500, capacity: 16, bonus: 1.12, prestige: 26 }, studio: { name: "Prime Division", cash: 50000, specializationId: "experimental", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_chronicle_house",initialSealCount: 1, name: "Chronicle House", description: "Focado em histórias de terror e do selo adulto da editora.", cost: 390000, initialEmployeeCount: 3, initialCharacters: [], location: { id: "location_chronicle_template", name: "Chronicle House", cost: 0, upkeep: 2000, capacity: 14, bonus: 1.08, prestige: 24 }, studio: { name: "Chronicle House", cash: 40000, specializationId: "horror", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_sentinel_works",initialSealCount: 1, name: "Sentinel Works", description: "Estúdio que cuida dos heróis cósmicos e patrulheiros espaciais.", cost: 410000, initialEmployeeCount: 3, location: { id: "location_sentinel_template", name: "The Watchtower", cost: 0, upkeep: 2100, capacity: 15, bonus: 1.1, prestige: 25 }, studio: { name: "Sentinel Works", cash: 42000, specializationId: "scifi", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_monument_studio",initialSealCount: 1, name: "Monument Studio", description: "Divisão de edições de luxo e republicação de clássicos.", cost: 350000, initialEmployeeCount: 3, location: { id: "location_monument_template", name: "Monument Archives", cost: 0, upkeep: 1800, capacity: 10, bonus: 1.05, prestige: 22 }, studio: { name: "Monument Studio", cash: 30000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    },
    {
        id: 'editora_imagem',
        name: 'Editora Imagem',
        logo: 'https://i.pinimg.com/736x/9c/e1/16/9ce116244385937f08faf07d2c9d7006.jpg',
        country: 'EUA',
        marketShare: 8,
        prestige: 75,
        cash: 155000,
        description: 'Casa dos criadores independentes e de obras autorais.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            {
                id: "target_creators_loft",
                name: "Creator's Loft",
                description: "O estúdio fundador da Editora Imagem, um espaço onde a liberdade criativa é a única regra. Berço de HQs autorais e inovadoras.",
                cost: 350000,
                initialEmployeeCount: 3,
                initialSealCount: 2,
                location: { id: "location_loft_template", name: "Creator's Loft", description: "Um loft industrial espaçoso e iluminado, onde as ideias fluem livremente.", cost: 0, upkeep: 1500, capacity: 10, bonus: 1.15, prestige: 25, potentialFeatures: ['terraco', 'cafeteria'] },
                studio: { name: "Creator's Loft", cash: 30000, specializationId: "indie", cultureId: "criativo" },
                employees: [
                 
                ],
            },
            { id: "target_open_canvas", initialSealCount: 1, name: "Open Canvas", description: "Um estúdio aberto para novos talentos e projetos experimentais.", cost: 150000, initialEmployeeCount: 3, location: { id: "location_canvas_template", name: "The Canvas", cost: 0, upkeep: 800, capacity: 8, bonus: 1.1, prestige: 15 }, studio: { name: "Open Canvas", cash: 10000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_blank_page",initialSealCount: 1, name: "Blank Page", description: "Focado em romances gráficos e histórias mais densas.", cost: 200000, initialEmployeeCount: 2, location: { id: "location_blank_template", name: "The Page", cost: 0, upkeep: 1000, capacity: 6, bonus: 1.05, prestige: 18 }, studio: { name: "Blank Page", cash: 15000, specializationId: "indie", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_first_draft",initialSealCount: 1, name: "First Draft", description: "Estúdio de desenvolvimento de roteiros e conceitos.", cost: 120000,initialEmployeeCount: 2, location: { id: "location_draft_template", name: "The Draft Room", cost: 0, upkeep: 600, capacity: 5, bonus: 1.0, prestige: 12 }, studio: { name: "First Draft", cash: 8000, specializationId: "none", cultureId: "corporativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'cavalo_negro',
        name: 'Cavalo Negro',
        logo: 'https://i.pinimg.com/736x/f2/4b/47/f24b4727ecd0eb6533316cb6fdcacda8.jpg',
        country: 'EUA',
        marketShare: 5,
        prestige: 72,
        cash: 122000,
        description: 'Famosa por suas licenças de sucesso e épicos de fantasia sombria.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            {
                id: "target_eclipse_ranch",
                name: "Eclipse Ranch",
                description: "O principal estúdio da Cavalo Negro, especializado em épicos de fantasia sombria e adaptações de grandes franquias.",
                cost: 420000,
                initialEmployeeCount: 3,
                initialSealCount: 2,
                location: { id: "location_eclipse_template", name: "Eclipse Ranch", description: "Um rancho afastado da cidade, cercado por florestas que inspiram contos de fantasia e terror.", cost: 0, upkeep: 2000, capacity: 15, bonus: 1.1, prestige: 22, potentialFeatures: ['biblioteca', 'estacionamento'] },
                studio: { name: "Eclipse Ranch", cash: 45000, specializationId: "fantasy", cultureId: "descontraido" },
                employees: [
                   
                ],
            },
            { id: "target_black_barn", name: "Black Barn", description: "Estúdio focado em terror e suspense.", cost: 300000, initialEmployeeCount: 2, location: { id: "location_barn_template", name: "The Black Barn", cost: 0, upkeep: 1600, capacity: 10, bonus: 1.08, prestige: 19 }, studio: { name: "Black Barn", cash: 28000, specializationId: "horror", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_midnight_forge", name: "Midnight Forge", description: "Divisão de licenciamento de games e filmes.", cost: 360000, initialEmployeeCount: 2, location: { id: "location_forge_template", name: "The Forge", cost: 0, upkeep: 1900, capacity: 12, bonus: 1.05, prestige: 20 }, studio: { name: "Midnight Forge", cash: 35000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'ydw_publicacoes',
        name: 'YDW Publicações',
        logo: 'https://i.pinimg.com/736x/52/18/68/5218687823efc7009eaf1120ec5a0623.jpg',
        country: 'EUA',
        marketShare: 3,
        prestige: 68,
        cash: 98000,
        description: 'Especializada em adaptações e quadrinhos de nicho.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            {
                id: "target_story_mill",
                name: "Story Mill",
                description: "Um estúdio versátil focado em adaptar propriedades intelectuais de outras mídias para os quadrinhos com agilidade e eficiência.",
                cost: 280000,
                initialEmployeeCount: 2,
                initialSealCount: 1,
                location: { id: "location_storymill_template", name: "The Story Mill", description: "Um escritório funcional e bem organizado, projetado para produção em massa.", cost: 0, upkeep: 1800, capacity: 12, bonus: 1.0, prestige: 18, potentialFeatures: ['sala_reuniao', 'arquivo'] },
                studio: { name: "Story Mill", cash: 25000, specializationId: "commercial", cultureId: "corporativo" },
                employees: [
                    
                ],
            },
            { id: "target_iron_quill", initialSealCount: 1, name: "Iron Quill", description: "Selo para republicações de luxo e edições de artista.", cost: 220000, initialEmployeeCount: 2, location: { id: "location_quill_template", name: "The Quill", cost: 0, upkeep: 1200, capacity: 8, bonus: 1.02, prestige: 16 }, studio: { name: "Iron Quill", cash: 20000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    }
];