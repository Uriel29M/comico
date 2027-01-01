/*
==========================================================
 CÔMICO - DATABASE: FRANCE RIVAL PUBLISHERS
==========================================================
*/
const FranceRivals = [
    {
        id: 'degrau_bande',
        name: 'Degrau Bandé',
        logo: 'https://i.pinimg.com/736x/42/7d/f2/427df265a6b92951695f9338138f6432.jpg',
        country: 'França',
        marketShare: 30,
        prestige: 80,
        cash: 380000,
        description: 'A mais tradicional editora franco-belga, com clássicos atemporais.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_atelier_lumiere", initialSealCount: 2, initialEmployeeCount: 6, name: "Atelier Lumière", description: "O estúdio principal da Degrau Bandé, onde os clássicos são criados.", cost: 550000, location: { id: "loc_lumiere", name: "Atelier Lumière", cost: 0, upkeep: 2800, capacity: 25 }, studio: { name: "Atelier Lumière", cash: 50000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_maison_paris", initialSealCount: 2, initialEmployeeCount: 5, name: "Maison Paris", description: "Focado em histórias urbanas e dramas parisienses.", cost: 350000, location: { id: "loc_maison_paris", name: "Maison Paris", cost: 0, upkeep: 1800, capacity: 15 }, studio: { name: "Maison Paris", cash: 30000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_galerie_seine", initialSealCount: 2, initialEmployeeCount: 4, name: "Galerie Seine", description: "Estúdio de arte experimental e romances gráficos.", cost: 300000, location: { id: "loc_seine", name: "Galerie Seine", cost: 0, upkeep: 1500, capacity: 12 }, studio: { name: "Galerie Seine", cash: 25000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_pavillon_victor", initialSealCount: 1, initialEmployeeCount: 3, name: "Pavillon Victor", description: "Divisão de adaptações literárias e biografias.", cost: 400000, location: { id: "loc_victor", name: "Pavillon Victor", cost: 0, upkeep: 2000, capacity: 18 }, studio: { name: "Pavillon Victor", cash: 35000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'decolar_desenhadas',
        name: 'Decolar Desenhadas',
        logo: 'https://i.pinimg.com/736x/4d/05/16/4d05167baee6923fde1484a5a51e5bdd.jpg',
        country: 'França',
        marketShare: 25,
        prestige: 78,
        cash: 328000,
        description: 'Famosa por suas aventuras e comédias para todas as idades.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_atelier_montmartre", initialSealCount: 2, initialEmployeeCount: 5, name: "Atelier Montmartre", description: "Estúdio principal, focado em aventuras e comédia.", cost: 480000, location: { id: "loc_montmartre", name: "Atelier Montmartre", cost: 0, upkeep: 2400, capacity: 22 }, studio: { name: "Atelier Montmartre", cash: 45000, specializationId: "classic", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_bureau_bleu", initialSealCount: 2, initialEmployeeCount: 4, name: "Bureau Bleu", description: "Divisão de histórias de mistério e investigação juvenil.", cost: 320000, location: { id: "loc_bleu", name: "Bureau Bleu", cost: 0, upkeep: 1600, capacity: 14 }, studio: { name: "Bureau Bleu", cash: 28000, specializationId: "noir", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_maison_liberte", initialSealCount: 2, initialEmployeeCount: 4, name: "Maison Liberté", description: "Selo para novos autores com liberdade criativa.", cost: 280000, location: { id: "loc_liberte", name: "Maison Liberté", cost: 0, upkeep: 1400, capacity: 10 }, studio: { name: "Maison Liberté", cash: 22000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_galerie_du_vent", initialSealCount: 1, initialEmployeeCount: 3, name: "Galerie du Vent", description: "Estúdio de fantasia e contos de fadas.", cost: 350000, location: { id: "loc_vent", name: "Galerie du Vent", cost: 0, upkeep: 1700, capacity: 16 }, studio: { name: "Galerie du Vent", cash: 30000, specializationId: "fantasy", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'gentleman_bd',
        name: 'Gentleman BD',
        logo: 'https://i.pinimg.com/736x/28/80/31/288031f47d665c8483ec9a291f85d8c7.jpg',
        country: 'França',
        marketShare: 15,
        prestige: 75,
        cash: 225000,
        description: 'Especializada em edições de luxo e romances gráficos históricos.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_le_grand_atelier", initialSealCount: 2, initialEmployeeCount: 5, name: "Le Grand Atelier", description: "O estúdio de elite da Gentleman BD, focado em edições de luxo.", cost: 650000, location: { id: "loc_grand_atelier", name: "Le Grand Atelier", cost: 0, upkeep: 3200, capacity: 20 }, studio: { name: "Le Grand Atelier", cash: 60000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_maison_royale", initialSealCount: 1, initialEmployeeCount: 4, name: "Maison Royale", description: "Divisão de dramas históricos e biografias da realeza.", cost: 450000, location: { id: "loc_royale", name: "Maison Royale", cost: 0, upkeep: 2200, capacity: 15 }, studio: { name: "Maison Royale", cash: 40000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_galerie_prestige", initialSealCount: 1, initialEmployeeCount: 3, name: "Galerie Prestige", description: "Galeria de arte que produz livros de arte e sketchbooks.", cost: 300000, location: { id: "loc_prestige", name: "Galerie Prestige", cost: 0, upkeep: 1500, capacity: 10 }, studio: { name: "Galerie Prestige", cash: 25000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_salon_renaissance", initialSealCount: 1, initialEmployeeCount: 3, name: "Salon Renaissance", description: "Estúdio de restauração e republicação de clássicos.", cost: 380000, location: { id: "loc_renaissance", name: "Salon Renaissance", cost: 0, upkeep: 1900, capacity: 12 }, studio: { name: "Salon Renaissance", cash: 32000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'dupan_quadrinhos',
        name: 'Dupan Quadrinhos',
        logo: 'https://i.pinimg.com/736x/63/de/e5/63dee56c8c3a4d54740605d2d73115e4.jpg',
        country: 'França',
        marketShare: 20,
        prestige: 76,
        cash: 276000,
        description: 'Grande nome em ficção científica e fantasia no mercado europeu.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_bureau_central", initialSealCount: 2, initialEmployeeCount: 5, name: "Bureau Central", description: "Estúdio principal da Dupan, focado em ficção científica.", cost: 500000, location: { id: "loc_central", name: "Bureau Central", cost: 0, upkeep: 2500, capacity: 25 }, studio: { name: "Bureau Central", cash: 48000, specializationId: "scifi", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_quai_du_nord", initialSealCount: 2, initialEmployeeCount: 5, name: "Quai du Nord", description: "Divisão de fantasia sombria e mitologia nórdica.", cost: 400000, location: { id: "loc_nord", name: "Quai du Nord", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Quai du Nord", cash: 35000, specializationId: "fantasy", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_quai_du_sud", initialSealCount: 1, initialEmployeeCount: 4, name: "Quai du Sud", description: "Estúdio de space opera e aventura intergaláctica.", cost: 420000, location: { id: "loc_sud", name: "Quai du Sud", cost: 0, upkeep: 2100, capacity: 22 }, studio: { name: "Quai du Sud", cash: 38000, specializationId: "scifi", cultureId: "descontraido" }, employees: [], series: [] }
        ]
    },
    {
        id: 'catra_mann',
        name: 'Catra Mann',
        logo: 'https://i.pinimg.com/736x/ff/eb/9d/ffeb9d490270e066c049f1e84bc54d6c.jpg',
        country: 'França',
        marketShare: 10,
        prestige: 70,
        cash: 170000,
        description: 'Editora de vanguarda com foco em obras alternativas e humor ácido.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_le_chat_noir", initialSealCount: 2, initialEmployeeCount: 5, name: "Le Chat Noir", description: "Estúdio principal da Catra Mann, focado em humor e sátira.", cost: 300000, location: { id: "loc_chat_noir", name: "Le Chat Noir", cost: 0, upkeep: 1500, capacity: 15 }, studio: { name: "Le Chat Noir", cash: 25000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_maison_rouge", initialSealCount: 1, initialEmployeeCount: 4, name: "Maison Rouge", description: "Divisão de thrillers e noir experimental.", cost: 250000, location: { id: "loc_rouge", name: "Maison Rouge", cost: 0, upkeep: 1200, capacity: 12 }, studio: { name: "Maison Rouge", cash: 20000, specializationId: "noir", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_jardin_vert", initialSealCount: 1, initialEmployeeCount: 3, name: "Jardin Vert", description: "Selo para obras ecológicas e de crítica social.", cost: 220000, location: { id: "loc_vert", name: "Jardin Vert", cost: 0, upkeep: 1100, capacity: 10 }, studio: { name: "Jardin Vert", cash: 18000, specializationId: "experimental", cultureId: "descontraido" }, employees: [], series: [] }
        ]
    }
];