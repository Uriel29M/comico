/*
==========================================================
 CÔMICO - DATABASE: ACQUISITION TARGETS
==========================================================
*/

const AcquisitionTargets = {
    list: [
        {
            id: "target_coletivo_faisca",
            name: "Coletivo Faísca",
            description: "Um pequeno, mas premiado, coletivo de artistas focado em HQs experimentais e com forte mensagem social.",
            cost: 120000,
            fans: 5000,
            prestige: 15,
            popularity: 20,
            location: {
                id: "location_faisca_template",
                name: "Sede do Faísca",
                description: "Uma sala comercial adaptada no centro da cidade, cheia de pôsteres e ideias.",
                cost: 0,
                upkeep: 200,
                capacity: 3,
                bonus: 1.05,
                prestige: 5,
                potentialFeatures: ["cafeteria"]
            },
            studio: {
                name: "Coletivo Faísca",
                cash: 15000,
                specializationId: "indie",
                cultureId: "criativo"
            },
            seals: [
                { id: "seal_zine_main", name: "Selo Faísca" }
            ],
            employees: [
                {
                    name: "Bia Mendes", role: "Autor Completo", experience: 2, salary: 1850,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen9994c9188aab417f533c1d8918507379.jpg",
                    stats: { escrita: 75, desenho: 70, coloracao: 60, creativity: 88, productivity: 30, discipline: 40, leadership: 20, ego: 60, relationship: 70, fama: 15 },
                    baseStats: { escrita: 75, desenho: 70, coloracao: 60, creativity: 88, productivity: 30, discipline: 40, leadership: 20, ego: 60, relationship: 70, fama: 15 },
                    traitId: "creative"
                },
                {
                    name: "Caio Lemos", role: "Roteirista", experience: 3, salary: 1800,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen5286f0751632aa2cae58627e6686270f.jpg",
                    stats: { escrita: 88, desenho: 20, coloracao: 15, creativity: 70, productivity: 60, discipline: 50, leadership: 30, ego: 40, relationship: 85, fama: 10 },
                    baseStats: { escrita: 88, desenho: 20, coloracao: 15, creativity: 70, productivity: 60, discipline: 50, leadership: 30, ego: 40, relationship: 85, fama: 10 },
                    traitId: "communicative"
                },
                {
                    name: "Nina Prado", role: "Colorista", experience: 2, salary: 1750,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gene5fdd746d136c809a7a7f391b910978b.jpg",
                    stats: { escrita: 10, desenho: 40, coloracao: 85, creativity: 90, productivity: 45, discipline: 25, leadership: 15, ego: 55, relationship: 65, fama: 12 },
                    baseStats: { escrita: 10, desenho: 40, coloracao: 85, creativity: 90, productivity: 45, discipline: 25, leadership: 15, ego: 55, relationship: 65, fama: 12 },
                    traitId: "creative"
                }
            ],
            characters: [ // Coletivo Faísca
                { id: "char_faisca_1", name: "Cidadão Comum", archetype: "O Vigilante", power: "Nenhum", creator: "Bia Mendes", popularity: 25, sealId: "seal_zine_main" }
            ],
            series: [
                {
                    baseTitle: "Cidadão Comum: Concreto e Fúria", character: "Cidadão Comum", genreId: "noir", formatId: "gibis", popularity: 30, currentIssue: 2
                }
            ]
        },
        {
            id: "target_garagem_comics",
            name: "Garagem Comics",
            description: "Um grupo de amigos que começou a fazer quadrinhos na garagem e viralizou na internet com seu humor ácido.",
            cost: 150000,
            fans: 7000,
            prestige: 18,
            popularity: 25,
            location: {
                id: "location_garage_template",
                name: "Garagem da Mãe",
                description: "A garagem que deu início a tudo, agora um pouco mais organizada.",
                cost: 0,
                upkeep: 150,
                capacity: 4,
                bonus: 1.0,
                prestige: 8,
                potentialFeatures: ["estacionamento"]
            },
            studio: {
                name: "Garagem Comics",
                cash: 20000,
                specializationId: "experimental",
                cultureId: "descontraido"
            },
            seals: [
                { id: "seal_garage_heroes", name: "Heróis da Garagem" }
            ],
            employees: [
                {
                    name: "Leo Ramos", role: "Roteirista", experience: 3, salary: 1900,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gene4ffe47140bb00e0f163c55f08747c40.jpg",
                    stats: { escrita: 75, desenho: 25, coloracao: 20, creativity: 80, productivity: 70, discipline: 40, leadership: 30, ego: 50, relationship: 90, fama: 20 },
                    baseStats: { escrita: 75, desenho: 25, coloracao: 20, creativity: 80, productivity: 70, discipline: 40, leadership: 30, ego: 50, relationship: 90, fama: 20 },
                    traitId: "communicative"
                },
                {
                    name: "Carla Dias", role: "Desenhista", experience: 3, salary: 1950,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen8ebdf8f640c42fe6b3484d6947f49894.jpg",
                    stats: { escrita: 20, desenho: 78, coloracao: 50, creativity: 75, productivity: 78, discipline: 50, leadership: 20, ego: 40, relationship: 85, fama: 22 },
                    baseStats: { escrita: 20, desenho: 78, coloracao: 50, creativity: 75, productivity: 78, discipline: 50, leadership: 20, ego: 40, relationship: 85, fama: 22 },
                    traitId: "neutral"
                },
                {
                    name: "Pedro Moraes", role: "Capista", experience: 4, salary: 2100,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genfb239b52507ebf268d0387859af88aee.jpg",
                    stats: { escrita: 15, desenho: 85, coloracao: 60, creativity: 82, productivity: 65, discipline: 60, leadership: 25, ego: 65, relationship: 70, fama: 35 },
                    baseStats: { escrita: 15, desenho: 85, coloracao: 60, creativity: 82, productivity: 65, discipline: 60, leadership: 25, ego: 65, relationship: 70, fama: 35 },
                    traitId: "competitive"
                },
                {
                    name: "Júlia Castro", role: "Colorista", experience: 3, salary: 1850,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen68cc5699ee5b907b5e27e3d823f4d080.jpg",
                    stats: { escrita: 10, desenho: 30, coloracao: 88, creativity: 85, productivity: 75, discipline: 45, leadership: 15, ego: 45, relationship: 80, fama: 18 },
                    baseStats: { escrita: 10, desenho: 30, coloracao: 88, creativity: 85, productivity: 75, discipline: 45, leadership: 15, ego: 45, relationship: 80, fama: 18 },
                    traitId: "creative"
                }
            ],
            characters: [ // Garagem Comics
                { id: "char_garagem_1", name: "Anti-Herói Anônimo", archetype: "O Cínico", power: "Sarcasmo Afiado", creator: "Leo Ramos", popularity: 35, sealId: "seal_garage_heroes" },
                { id: "char_garagem_2", name: "Gato de Botas (Espacial)", archetype: "O Aventureiro", power: "Agilidade Felina", creator: "Júlia Castro", popularity: 28, sealId: "seal_garage_heroes" }
            ],
            series: [
                {
                    baseTitle: "Diário de um Anti-Herói",
                    genreId: "adulto",
                    formatId: "gibis",
                    character: "Anti-Herói Anônimo",
                    popularity: 40,
                    currentIssue: 3
                }
            ]
        },
        {
            id: "target_selo_pindorama",
            name: "Selo Pindorama",
            description: "Um estúdio dedicado a explorar o folclore e a cultura brasileira em quadrinhos de alta qualidade.",
            cost: 200000,
            fans: 10000,
            prestige: 22,
            popularity: 30,
            location: {
                id: "location_pindorama_template",
                name: "Sede Pindorama",
                description: "Um escritório comercial com uma vasta biblioteca de referência sobre cultura nacional.",
                cost: 0,
                upkeep: 600,
                capacity: 6,
                bonus: 1.1,
                prestige: 10,
                potentialFeatures: ["biblioteca", "terraco"]
            },
            studio: {
                name: "Selo Pindorama",
                cash: 30000,
                specializationId: "fantasy",
                cultureId: "academico"
            },
            seals: [
                { id: "seal_pindorama_folk", name: "Folclore Pindorama" }
            ],
            employees: [
                {
                    name: "Lina Borges", role: "Roteirista", experience: 5, salary: 2100,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genea6a5dba17016007461c5465370777f2.jpg",
                    stats: { escrita: 85, desenho: 20, coloracao: 20, creativity: 90, productivity: 60, discipline: 70, leadership: 40, ego: 60, relationship: 75, fama: 40 },
                    baseStats: { escrita: 85, desenho: 20, coloracao: 20, creativity: 90, productivity: 60, discipline: 70, leadership: 40, ego: 60, relationship: 75, fama: 40 },
                    traitId: "creative"
                },
                {
                    name: "Davi Costa", role: "Desenhista", experience: 4, salary: 2000,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen31f9a6809e95f72c577798be072b5c39.jpg",
                    stats: { escrita: 25, desenho: 88, coloracao: 50, creativity: 80, productivity: 70, discipline: 65, leadership: 30, ego: 40, relationship: 80, fama: 35 },
                    baseStats: { escrita: 25, desenho: 88, coloracao: 50, creativity: 80, productivity: 70, discipline: 65, leadership: 30, ego: 40, relationship: 80, fama: 35 },
                    traitId: "communicative"
                },
                {
                    name: "Bruna Reis", role: "Colorista", experience: 5, salary: 2600,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genef0b910a8c9e6e9ec4a6550467338fbb.jpg",
                    stats: { escrita: 10, desenho: 40, coloracao: 86, creativity: 78, productivity: 75, discipline: 70, leadership: 20, ego: 50, relationship: 70, fama: 30 },
                    baseStats: { escrita: 10, desenho: 40, coloracao: 86, creativity: 78, productivity: 75, discipline: 70, leadership: 20, ego: 50, relationship: 70, fama: 30 },
                    traitId: "neutral"
                },
                {
                    name: "Miguel Arantes", role: "Editor", experience: 6, salary: 3200,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genbc0a11fde004fadc588e4a46e9800be6.jpg",
                    stats: { escrita: 50, desenho: 30, coloracao: 30, creativity: 70, productivity: 80, discipline: 85, leadership: 82, ego: 65, relationship: 70, fama: 25 },
                    baseStats: { escrita: 50, desenho: 30, coloracao: 30, creativity: 70, productivity: 80, discipline: 85, leadership: 82, ego: 65, relationship: 70, fama: 25 },
                    traitId: "perfectionist"
                },
                {
                    name: "Thiago Luz", role: "Capista", experience: 5, salary: 2900,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen46af12e16c4fb68c57aefb2957946aff.jpg",
                    stats: { escrita: 15, desenho: 90, coloracao: 70, creativity: 85, productivity: 65, discipline: 75, leadership: 30, ego: 70, relationship: 60, fama: 50 },
                    baseStats: { escrita: 15, desenho: 90, coloracao: 70, creativity: 85, productivity: 65, discipline: 75, leadership: 30, ego: 70, relationship: 60, fama: 50 },
                    traitId: "competitive"
                }
            ],
            characters: [ // Selo Pindorama
                { id: "char_pindorama_1", name: "Curupira", archetype: "O Protetor", power: "Guardião da Floresta", creator: "Davi Costa", popularity: 45, sealId: "seal_pindorama_folk" },
                { id: "char_pindorama_2", name: "Iara", archetype: "A Feiticeira", power: "Canto Hipnótico", creator: "Davi Costa", popularity: 40, sealId: "seal_pindorama_folk" },
                { id: "char_pindorama_3", name: "Saci", archetype: "O Trapaceiro", power: "Redemoinho", creator: "Davi Costa", popularity: 50, sealId: "seal_pindorama_folk" }
            ],
            series: [
                {
                    baseTitle: "Lendas de Pindorama: Curupira",
                    genreId: "fantasy",
                    formatId: "luxo",
                    character: "Curupira",
                    popularity: 48,
                    currentIssue: 5
                },
                { baseTitle: "Contos da Amazônia: Iara", genreId: "fantasy", formatId: "luxo", character: "Iara", popularity: 42, currentIssue: 3 }
            ]
        },
        {
            id: "target_studio_sakura",
            name: "Studio Sakura",
            description: "Um estúdio brasileiro inspirado na indústria japonesa. Altamente disciplinados e produtivos, focados em mangás.",
            cost: 260000,
            fans: 1200,
            prestige: 40,
            popularity: 30,
            location: {
                id: "location_sakura_template",
                name: "Sede do Studio Sakura",
                description: "Um escritório moderno e minimalista, onde a disciplina e o foco são palpáveis.",
                cost: 0,
                upkeep: 1200,
                capacity: 7,
                bonus: 1.1,
                prestige: 28,
                potentialFeatures: ["sala_reuniao", "biblioteca"]
            },
            studio: {
                name: "Studio Sakura",
                cash: 15000,
                specializationId: "manga",
                cultureId: "corporativo"
            },
            seals: [
                { id: "seal_sakura_shonen", name: "Sakura Shonen" }, 
                { id: "seal_sakura_sci-fi", name: "Sakura Sci-Fi" }
            ],
            employees: [
                {
                    name: "Akira Tanaka", role: "Mangaká", experience: 10, salary: 4500,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen1a902ef0467e586c0a62b83a41ce9052.jpg",
                    stats: { escrita: 90, desenho: 92, coloracao: 70, creativity: 80, productivity: 85, discipline: 95, leadership: 50, ego: 75, relationship: 35, fama: 60 },
                    baseStats: { escrita: 90, desenho: 92, coloracao: 70, creativity: 80, productivity: 85, discipline: 95, leadership: 50, ego: 75, relationship: 35, fama: 60 },
                    traitId: "perfectionist"
                },
                {
                    name: "Yumi Aoki", role: "Desenhista", experience: 6, salary: 3100,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen6f06992b45826742de83d4c3a7e8b40b.jpg",
                    stats: { escrita: 20, desenho: 88, coloracao: 75, creativity: 70, productivity: 92, discipline: 80, leadership: 30, ego: 40, relationship: 60, fama: 40 },
                    baseStats: { escrita: 20, desenho: 88, coloracao: 75, creativity: 70, productivity: 92, discipline: 80, leadership: 30, ego: 40, relationship: 60, fama: 40 },
                    traitId: "neutral"
                },
                {
                    name: "Kenji Mori", role: "Desenhista", experience: 5, salary: 3000,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen1936f00b9e2ba69ed2f6f999ed7db9ab.jpg",
                    stats: { escrita: 20, desenho: 86, coloracao: 60, creativity: 65, productivity: 96, discipline: 85, leadership: 25, ego: 50, relationship: 55, fama: 38 },
                    baseStats: { escrita: 20, desenho: 86, coloracao: 60, creativity: 65, productivity: 96, discipline: 85, leadership: 25, ego: 50, relationship: 55, fama: 38 },
                    traitId: "competitive"
                },
                {
                    name: "Lucas Nishida", role: "Editor", experience: 8, salary: 3800,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen234a907aa0583a3e7b2b0d7f095448f9.jpg",
                    stats: { escrita: 60, desenho: 40, coloracao: 40, creativity: 75, productivity: 88, discipline: 92, leadership: 88, ego: 70, relationship: 65, fama: 45 },
                    baseStats: { escrita: 60, desenho: 40, coloracao: 40, creativity: 75, productivity: 88, discipline: 92, leadership: 88, ego: 70, relationship: 65, fama: 45 },
                    traitId: "neutral"
                },
                {
                    name: "Marina Sato", role: "Capista", experience: 7, salary: 3500,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen4f9279d5e09eb394a7e2c85e63aef5b8.jpg",
                    stats: { escrita: 15, desenho: 91, coloracao: 80, creativity: 88, productivity: 70, discipline: 75, leadership: 40, ego: 60, relationship: 70, fama: 70 },
                    baseStats: { escrita: 15, desenho: 91, coloracao: 80, creativity: 88, productivity: 70, discipline: 75, leadership: 40, ego: 60, relationship: 70, fama: 70 },
                    traitId: "creative"
                },
                {
                    name: "Diego Ito", role: "Colorista", experience: 6, salary: 3200,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genaf437f464b793583dc4b2d45066290fa.jpg",
                    stats: { escrita: 10, desenho: 50, coloracao: 94, creativity: 80, productivity: 85, discipline: 80, leadership: 30, ego: 45, relationship: 60, fama: 30 },
                    baseStats: { escrita: 10, desenho: 50, coloracao: 94, creativity: 80, productivity: 85, discipline: 80, leadership: 30, ego: 45, relationship: 60, fama: 30 },
                    traitId: "neutral"
                }
            ],
            characters: [ // Studio Sakura
                { name: "Kaito", archetype: "Shonen", power: "Lâmina Carmesim", popularity: 40, sealId: "seal_sakura_shonen" }
            ],
            series: [
                {
                    baseTitle: "Crimson Blade",
                    genreId: "fantasy",
                    formatId: "manga",
                    character: "Kaito",
                    popularity: 40,
                    currentIssue: 12
                },
            ]
        },
        {
            id: "target_belle_epoque",
            name: "Belle Époque",
            description: "Um estúdio de arte que produz álbuns europeus com um traço refinado e narrativas complexas.",
            cost: 300000,
            fans: 15000,
            prestige: 28,
            popularity: 35,
            location: {
                id: "location_belle_epoque_template",
                name: "Sede do Belle Époque",
                description: "Uma galeria de arte que também funciona como estúdio. Cada mesa de trabalho é uma obra de arte.",
                cost: 0,
                upkeep: 3500,
                capacity: 8,
                bonus: 1.2,
                prestige: 40,
                potentialFeatures: ["museu", "terraco", "biblioteca"]
            },
            studio: {
                name: "Belle Époque",
                cash: 50000,
                specializationId: "europeu",
                cultureId: "perfeccionista"
            },
            seals: [
                { id: "seal_belle_epoque_noir", name: "Belle Noir" }, 
                { id: "seal_belle_epoque_luxe", name: "Édition de Luxe" }
            ],
            employees: [
                {
                    name: "Helena Varga", role: "Editor", experience: 15, salary: 5500,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen98368d6695c9686c2b5051dcd9825e64.jpg",
                    stats: { escrita: 70, desenho: 75, coloracao: 75, creativity: 95, productivity: 60, discipline: 90, leadership: 92, ego: 80, relationship: 70, fama: 80 },
                    baseStats: { escrita: 70, desenho: 75, coloracao: 75, creativity: 95, productivity: 60, discipline: 90, leadership: 92, ego: 80, relationship: 70, fama: 80 },
                    traitId: "perfectionist"
                },
                {
                    name: "Marco Ricci", role: "Desenhista", experience: 12, salary: 4800,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genf4eb66c9e12b6bfae0d51e5de38a5763.jpg",
                    stats: { escrita: 40, desenho: 98, coloracao: 80, creativity: 92, productivity: 65, discipline: 88, leadership: 60, ego: 75, relationship: 60, fama: 85 },
                    baseStats: { escrita: 40, desenho: 98, coloracao: 80, creativity: 92, productivity: 65, discipline: 88, leadership: 60, ego: 75, relationship: 60, fama: 85 },
                    traitId: "creative"
                },
                {
                    name: "Isadora Cruz", role: "Capista", experience: 10, salary: 4500,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genbe7f70886c66ca2e82f33c8665f84d99.jpg",
                    stats: { escrita: 20, desenho: 96, coloracao: 90, creativity: 94, productivity: 60, discipline: 85, leadership: 40, ego: 70, relationship: 65, fama: 90 },
                    baseStats: { escrita: 20, desenho: 96, coloracao: 90, creativity: 94, productivity: 60, discipline: 85, leadership: 40, ego: 70, relationship: 65, fama: 90 },
                    traitId: "creative"
                },
                {
                    name: "Felipe Barros", role: "Desenhista", experience: 8, salary: 3800,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen80b45514e179756196f7b7682ba17bb0.jpg",
                    stats: { escrita: 30, desenho: 92, coloracao: 70, creativity: 88, productivity: 70, discipline: 80, leadership: 30, ego: 60, relationship: 70, fama: 60 },
                    baseStats: { escrita: 30, desenho: 92, coloracao: 70, creativity: 88, productivity: 70, discipline: 80, leadership: 30, ego: 60, relationship: 70, fama: 60 },
                    traitId: "neutral"
                },
                {
                    name: "Clara Nogueira", role: "Desenhista", experience: 7, salary: 3700,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-genf3a88e48c5cfa5815091a4e7990b116c.jpg",
                    stats: { escrita: 35, desenho: 90, coloracao: 65, creativity: 90, productivity: 68, discipline: 78, leadership: 35, ego: 55, relationship: 75, fama: 55 },
                    baseStats: { escrita: 35, desenho: 90, coloracao: 65, creativity: 90, productivity: 68, discipline: 78, leadership: 35, ego: 55, relationship: 75, fama: 55 },
                    traitId: "communicative"
                },
                {
                    name: "Rui Pimenta", role: "Colorista", experience: 9, salary: 4000,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gene46898c5483dad7b65495bc4a6744138.jpg",
                    stats: { escrita: 15, desenho: 60, coloracao: 97, creativity: 90, productivity: 70, discipline: 85, leadership: 25, ego: 65, relationship: 60, fama: 65 },
                    baseStats: { escrita: 15, desenho: 60, coloracao: 97, creativity: 90, productivity: 70, discipline: 85, leadership: 25, ego: 65, relationship: 60, fama: 65 },
                    traitId: "perfectionist"
                },
                {
                    name: "Sofia Lin", role: "Colorista", experience: 8, salary: 3900,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gencc5c962fdffa70851780c10cdfcbf831.jpg",
                    stats: { escrita: 10, desenho: 55, coloracao: 95, creativity: 92, productivity: 72, discipline: 80, leadership: 30, ego: 50, relationship: 70, fama: 62 },
                    baseStats: { escrita: 10, desenho: 55, coloracao: 95, creativity: 92, productivity: 72, discipline: 80, leadership: 30, ego: 50, relationship: 70, fama: 62 },
                    traitId: "neutral"
                },
                {
                    name: "André Bastos", role: "Editor", experience: 10, salary: 4200,
                    faceImage: "https://this-person-does-not-exist.com/img/avatar-gen7d42d981620ed239f05f23f2bed49657.jpg",
                    stats: { escrita: 60, desenho: 50, coloracao: 50, creativity: 80, productivity: 75, discipline: 94, leadership: 85, ego: 70, relationship: 68, fama: 50 },
                    baseStats: { escrita: 60, desenho: 50, coloracao: 50, creativity: 80, productivity: 75, discipline: 94, leadership: 85, ego: 70, relationship: 68, fama: 50 },
                    traitId: "perfectionist"
                }
            ],
            characters: [ // Belle Époque
                { id: "char_belle_1", name: "O Viajante", archetype: "O Explorador", power: "Memória Eidética", creator: "Marco Ricci", popularity: 55, sealId: "seal_belle_epoque_luxe" },
                { id: "char_belle_2", name: "A Dama de Ferro", archetype: "A Monarca", power: "Inteligência Estratégica", creator: "André Bastos", popularity: 50, sealId: "seal_belle_epoque_noir" }
            ],
            series: [
                { baseTitle: "As Viagens de Marco", character: "O Viajante", genreId: "scifi", formatId: "album_europeu", popularity: 60, currentIssue: 10 },
                { baseTitle: "O Reinado da Dama", character: "A Dama de Ferro", genreId: "fantasy", formatId: "album_europeu", popularity: 55, currentIssue: 8 }
            ]
        }
    ],

    getTargetById: function(id) {
        return this.list.find(t => t.id === id);
    }
};