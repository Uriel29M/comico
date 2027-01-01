/*
==========================================================
 CÔMICO - DATABASE: INDEPENDENT ACQUISITION TARGETS
==========================================================
*/

const AcquisitionTargets = {
    list: [
        {
            id: "target_coletivo_faisca",
            name: "Coletivo Faísca",
            description: "Um pequeno, mas premiado, coletivo de artistas focado em HQs experimentais e com forte mensagem social.",
            cost: 120000,
            prestige: 15,
            fans: 5000,
            popularity: 20,
            location: { id: "location_faisca_template", name: "Sede do Faísca", description: "Uma sala comercial adaptada no centro da cidade, cheia de pôsteres e ideias.", cost: 0, upkeep: 700, capacity: 9, bonus: 1.1, prestige: 5 },
            studio: { name: "Coletivo Faísca", cash: 15000, specializationId: "indie", cultureId: "criativo" },
            employees: [
                { name: "Bia Mendes", age: 29, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen9994c9188aab417f533c1d8918507379.jpg", roleId: "writer", salary: 3200, stats: { escrita: 75, desenho: 10, creativity: 80, productivity: 50, discipline: 60, leadership: 40, ego: 30, relationship: 70, coloracao: 5, fama: 18 }, traitId: "creative" },
                { name: "Caio Lemos", age: 31, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen5286f0751632aa2cae58627e6686270f.jpg", roleId: "penciller", salary: 3000, stats: { escrita: 20, desenho: 78, creativity: 70, productivity: 60, discipline: 55, leadership: 20, ego: 35, relationship: 60, coloracao: 30, fama: 15 }, traitId: "neutral" },
                { name: "Nina Prado", age: 27, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-gene5fdd746d136c809a7a7f391b910978b.jpg", roleId: "colorist", salary: 2800, stats: { escrita: 5, desenho: 40, creativity: 65, productivity: 65, discipline: 70, leadership: 15, ego: 25, relationship: 75, coloracao: 80, fama: 10 }, traitId: "communicative" }
            ],
            characters: [
                { id: "char_faisca_1", name: "Cidadão Comum", archetype: "O Vigilante", power: "Nenhum", creator: "Bia Mendes", popularity: 25 }
            ],
            series: [
                { baseTitle: "Cidadão Comum: Concreto e Fúria", character: "Cidadão Comum", genreId: "noir", formatId: "gibis", popularity: 30 }
            ]
        },
        {
            id: "target_garagem_comics",
            name: "Garagem Comics",
            description: "Um grupo de amigos que começou a fazer quadrinhos na garagem e viralizou na internet com seu humor ácido.",
            cost: 150000,
            prestige: 18,
            fans: 7000,
            popularity: 25,
            location: { id: "location_garagem_template", name: "Garagem da Mãe", description: "A garagem que deu início a tudo, agora um pouco mais organizada.", cost: 0, upkeep: 500, capacity: 5, bonus: 1.05, prestige: 2 },
            studio: { name: "Garagem Comics", cash: 20000, specializationId: "experimental", cultureId: "descontraido" },
            employees: [
                { name: "Leo Ramos", age: 25, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gene4ffe47140bb00e0f163c55f08747c40.jpg", roleId: "complete_author", salary: 4000, stats: { escrita: 70, desenho: 70, creativity: 85, productivity: 60, discipline: 40, leadership: 30, ego: 50, relationship: 70, coloracao: 50, fama: 30 }, traitId: "creative" },
                { name: "Carla Dias", age: 26, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen8ebdf8f640c42fe6b3484d6947f49894.jpg", roleId: "editor", salary: 3500, stats: { escrita: 30, desenho: 10, creativity: 60, productivity: 70, discipline: 75, leadership: 65, ego: 40, relationship: 80, coloracao: 10, fama: 20 }, traitId: "communicative" },
                { name: "Pedro Moraes", age: 24, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-genfb239b52507ebf268d0387859af88aee.jpg", roleId: "inker", salary: 2500, stats: { escrita: 5, desenho: 65, creativity: 50, productivity: 75, discipline: 80, leadership: 10, ego: 20, relationship: 60, coloracao: 15, fama: 5 }, traitId: "perfectionist" },
                { name: "Júlia Castro", age: 25, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen68cc5699ee5b907b5e27e3d823f4d080.jpg", roleId: "writer", salary: 2800, stats: { escrita: 72, desenho: 5, creativity: 75, productivity: 60, discipline: 50, leadership: 20, ego: 30, relationship: 65, coloracao: 5, fama: 10 }, traitId: "neutral" }
            ],
            characters: [
                { id: "char_garagem_1", name: "Anti-Herói Anônimo", archetype: "O Cínico", power: "Sarcasmo Afiado", creator: "Leo Ramos", popularity: 35 },
                { id: "char_garagem_2", name: "Gato de Botas (Espacial)", archetype: "O Aventureiro", power: "Agilidade Felina", creator: "Júlia Castro", popularity: 28 }
            ],
            series: [
                { baseTitle: "Diário de um Anti-Herói", character: "Anti-Herói Anônimo", genreId: "adulto", formatId: "gibis", popularity: 40 }
            ]
        },
        {
            id: "target_selo_pindorama",
            name: "Selo Pindorama",
            description: "Um estúdio dedicado a explorar o folclore e a cultura brasileira em quadrinhos de alta qualidade.",
            cost: 200000,
            prestige: 22,
            fans: 10000,
            popularity: 30,
            location: { id: "location_pindorama_template", name: "Sede Pindorama", description: "Um escritório comercial com uma vasta biblioteca de referência sobre cultura nacional.", cost: 0, upkeep: 1000, capacity: 15, bonus: 1.18, prestige: 10 },
            studio: { name: "Selo Pindorama", cash: 30000, specializationId: "none", cultureId: "academico" },
            employees: [
                { name: "Lina Borges", age: 45, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-genea6a5dba17016007461c5465370777f2.jpg", roleId: "editor", salary: 5000, stats: { escrita: 50, desenho: 20, creativity: 70, productivity: 60, discipline: 85, leadership: 80, ego: 50, relationship: 75, coloracao: 10, fama: 40 }, traitId: "neutral" },
                { name: "Davi Costa", age: 38, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen31f9a6809e95f72c577798be072b5c39.jpg", roleId: "writer", salary: 4200, stats: { escrita: 85, desenho: 10, creativity: 75, productivity: 65, discipline: 70, leadership: 30, ego: 40, relationship: 60, coloracao: 5, fama: 35 }, traitId: "academico" },
                { name: "Bruna Reis", age: 33, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-genef0b910a8c9e6e9ec4a6550467338fbb.jpg", roleId: "penciller", salary: 3800, stats: { escrita: 15, desenho: 88, creativity: 70, productivity: 60, discipline: 65, leadership: 20, ego: 30, relationship: 65, coloracao: 30, fama: 28 }, traitId: "neutral" },
                { name: "Miguel Arantes", age: 29, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-genbc0a11fde004fadc588e4a46e9800be6.jpg", roleId: "inker", salary: 3400, stats: { escrita: 10, desenho: 75, creativity: 50, productivity: 70, discipline: 80, leadership: 15, ego: 25, relationship: 70, coloracao: 20, fama: 15 }, traitId: "perfectionist" },
                { name: "Thiago Luz", age: 31, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen46af12e16c4fb68c57aefb2957946aff.jpg", roleId: "colorist", salary: 3200, stats: { escrita: 5, desenho: 35, creativity: 60, productivity: 65, discipline: 70, leadership: 10, ego: 20, relationship: 75, coloracao: 90, fama: 18 }, traitId: "neutral" }
            ],
            characters: [
                { id: "char_pindorama_1", name: "Curupira", archetype: "O Protetor", power: "Guardião da Floresta", creator: "Davi Costa", popularity: 45 },
                { id: "char_pindorama_2", name: "Iara", archetype: "A Feiticeira", power: "Canto Hipnótico", creator: "Davi Costa", popularity: 40 },
                { id: "char_pindorama_3", name: "Saci", archetype: "O Trapaceiro", power: "Redemoinho", creator: "Davi Costa", popularity: 50 }
            ],
            series: [
                { baseTitle: "Lendas de Pindorama: Curupira", character: "Curupira", genreId: "fantasy", formatId: "luxo", popularity: 48 },
                { baseTitle: "Contos da Amazônia: Iara", character: "Iara", genreId: "fantasy", formatId: "luxo", popularity: 42 }
            ]
        },
        {
            id: "target_belle_epoque",
            name: "Belle Époque",
            description: "Um estúdio de arte que produz álbuns europeus com um traço refinado e narrativas complexas.",
            cost: 300000,
            prestige: 28,
            fans: 15000,
            popularity: 35,
            location: { id: "location_belle_epoque_template", name: "Casarão Belle Époque", description: "Um casarão histórico restaurado, com ateliês amplos e uma atmosfera de inspiração clássica.", cost: 0, upkeep: 4500, capacity: 30, bonus: 1.42, prestige: 25 },
            studio: { name: "Belle Époque", cash: 40000, specializationId: "europeu", cultureId: "perfeccionista" },
            employees: [
                { name: "Helena Varga", age: 52, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen98368d6695c9686c2b5051dcd9825e64.jpg", roleId: "editor", salary: 6000, stats: { escrita: 60, desenho: 30, creativity: 75, productivity: 50, discipline: 90, leadership: 85, ego: 60, relationship: 70, coloracao: 20, fama: 55 }, traitId: "perfectionist" },
                { name: "Marco Ricci", age: 48, gender: "male", roleId: "writer", salary: 5500, stats: { escrita: 92, desenho: 15, creativity: 80, productivity: 60, discipline: 75, leadership: 40, ego: 55, relationship: 50, coloracao: 10, fama: 50 }, traitId: "academico" },
                { name: "Isadora Cruz", age: 39, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-genbe7f70886c66ca2e82f33c8665f84d99.jpg", roleId: "penciller", salary: 4800, stats: { escrita: 20, desenho: 94, creativity: 70, productivity: 55, discipline: 80, leadership: 25, ego: 45, relationship: 60, coloracao: 40, fama: 45 }, traitId: "perfectionist" },
                { name: "Felipe Barros", age: 36, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen80b45514e179756196f7b7682ba17bb0.jpg", roleId: "penciller", salary: 4500, stats: { escrita: 15, desenho: 90, creativity: 65, productivity: 60, discipline: 70, leadership: 20, ego: 40, relationship: 65, coloracao: 35, fama: 40 }, traitId: "neutral" },
                { name: "Clara Nogueira", age: 41, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-genf3a88e48c5cfa5815091a4e7990b116c.jpg", roleId: "inker", salary: 4000, stats: { escrita: 10, desenho: 80, creativity: 50, productivity: 65, discipline: 90, leadership: 15, ego: 30, relationship: 70, coloracao: 25, fama: 30 }, traitId: "perfectionist" },
                { name: "Rui Pimenta", age: 43, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gene46898c5483dad7b65495bc4a6744138.jpg", roleId: "inker", salary: 3900, stats: { escrita: 5, desenho: 78, creativity: 55, productivity: 70, discipline: 85, leadership: 10, ego: 35, relationship: 65, coloracao: 20, fama: 28 }, traitId: "neutral" },
                { name: "Sofia Lin", age: 34, gender: "female", faceImage: "https://this-person-does-not-exist.com/img/avatar-gencc5c962fdffa70851780c10cdfcbf831.jpg", roleId: "colorist", salary: 4200, stats: { escrita: 10, desenho: 40, creativity: 70, productivity: 60, discipline: 75, leadership: 20, ego: 25, relationship: 80, coloracao: 95, fama: 32 }, traitId: "communicative" },
                { name: "André Bastos", age: 37, gender: "male", faceImage: "https://this-person-does-not-exist.com/img/avatar-gen7d42d981620ed239f05f23f2bed49657.jpg", roleId: "writer", salary: 4800, stats: { escrita: 88, desenho: 10, creativity: 78, productivity: 65, discipline: 70, leadership: 35, ego: 40, relationship: 60, coloracao: 5, fama: 42 }, traitId: "neutral" }
            ],
            characters: [
                { id: "char_belle_1", name: "O Viajante", archetype: "O Explorador", power: "Memória Eidética", creator: "Marco Ricci", popularity: 55 },
                { id: "char_belle_2", name: "A Dama de Ferro", archetype: "A Monarca", power: "Inteligência Estratégica", creator: "André Bastos", popularity: 50 }
            ],
            series: [
                { baseTitle: "As Viagens de Marco", character: "O Viajante", genreId: "scifi", formatId: "album_europeu", popularity: 60 },
                { baseTitle: "O Reinado da Dama", character: "A Dama de Ferro", genreId: "fantasy", formatId: "album_europeu", popularity: 55 }
            ]
        }
    ],
    getTargetById: function(id) {
        return this.list.find(t => t.id === id);
    }
};