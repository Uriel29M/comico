/*
==========================================================
 CÔMICO - DATABASE: UK RIVAL PUBLISHERS
==========================================================
*/
const UKRivals = [
    {
        id: 'rebeliao_2000',
        name: 'Rebelião 2000',
        logo: 'https://i.pinimg.com/736x/a0/cb/1b/a0cb1b237b37a3eb684ef84b3fd11d5a.jpg',
        initialSealCount: 2,
        country: 'Reino Unido',
        marketShare: 30,
        prestige: 78,
        cash: 378000,
        description: 'A casa da ficção científica distópica e anti-heróis britânicos.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_albion_forge", initialSealCount: 2,  initialEmployeeCount: 4, name: "Albion Forge", description: "A forja principal da Rebelião, onde os futuros distópicos mais sombrios são criados.", cost: 450000, initialEmployeeCount: 5, location: { id: "loc_albion", name: "Albion Forge", cost: 0, upkeep: 2200, capacity: 20 }, studio: { name: "Albion Forge", cash: 40000, specializationId: "scifi", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_crown_division", initialSealCount: 2,  initialEmployeeCount: 4, name: "Crown Division", description: "Divisão focada em spin-offs e histórias de guerra no universo da Rebelião.", cost: 350000, location: { id: "loc_crown", name: "Crown Division", cost: 0, upkeep: 1800, capacity: 15 }, studio: { name: "Crown Division", cash: 30000, specializationId: "scifi", cultureId: "corporativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'titanic_quadrinhos',
        name: 'Titanic Quadrinhos',
        logo: 'https://i.pinimg.com/736x/57/54/9f/57549fd96fe781a049c6b51f3ed11d2b.jpg',
        initialSealCount: 2,
        country: 'Reino Unido',
        marketShare: 20,
        prestige: 74,
        cash: 274000,
        description: 'Publica uma vasta gama de licenças americanas e obras autorais.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_royal_house", initialSealCount: 2,  initialEmployeeCount: 4,  name: "Royal House", description: "Sede principal da Titanic, focada em licenciamento e publicação de best-sellers.", cost: 400000, initialEmployeeCount: 4, location: { id: "loc_royal", name: "Royal House", cost: 0, upkeep: 2000, capacity: 25 }, studio: { name: "Royal House", cash: 35000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_westminster_works",  initialSealCount: 1,  initialEmployeeCount: 3, name: "Westminster Works", description: "Selo para sátira política e quadrinhos de humor britânico.", cost: 300000, location: { id: "loc_westminster", name: "Westminster Works", cost: 0, upkeep: 1500, capacity: 18 }, studio: { name: "Westminster Works", cash: 25000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'dg_thompson',
        name: 'DG Thompson',
        logo: 'https://i.pinimg.com/736x/52/2b/fa/522bfa6f698be39d43af1a3226d26421.jpg',
        initialSealCount: 2,
        country: 'Reino Unido',
        marketShare: 15,
        prestige: 70,
        cash: 220000,
        description: 'Editora escocesa de longa data, famosa por seus quadrinhos de comédia e aventura.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_highland_hall", initialSealCount: 2, initialEmployeeCount: 4, name: "Highland Hall", description: "O estúdio principal da DG Thompson, focado em comédia e aventura para todas as idades.", cost: 320000, initialEmployeeCount: 4, location: { id: "loc_highland", name: "Highland Hall", cost: 0, upkeep: 1600, capacity: 20 }, studio: { name: "Highland Hall", cash: 28000, specializationId: "classic", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_union_press", initialSealCount: 1,   initialEmployeeCount: 2, name: "Union Press", description: "Divisão de publicações infantis e revistas semanais.", cost: 280000, location: { id: "loc_union", name: "Union Press", cost: 0, upkeep: 1400, capacity: 22 }, studio: { name: "Union Press", cash: 22000, specializationId: "infantil", cultureId: "corporativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'diy_quadros',
        name: 'DIY Quadros',
        logo: 'https://i.pinimg.com/736x/52/a3/dd/52a3dd3349c209452520de88da43f9e0.jpg',
        initialSealCount: 1,
        country: 'Reino Unido',
        marketShare: 8,
        prestige: 65,
        cash: 145000,
        description: 'Selo independente que impulsiona a cena underground britânica.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_garage_works", initialSealCount: 1,  initialEmployeeCount: 3, name: "Garage Works", description: "Uma garagem em Camden que é o epicentro da cena punk e zine de Londres.", cost: 150000, initialEmployeeCount: 2, location: { id: "loc_garage_uk", name: "Garage Works", cost: 0, upkeep: 800, capacity: 10 }, studio: { name: "Garage Works", cash: 10000, specializationId: "experimental", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'monte_carlo_quadrinhos',
        name: 'Monte Carlo Quadrinhos',
        logo: 'https://i.pinimg.com/736x/01/dd/c8/01ddc86a61fa1eec9002b6a5176082ba.jpg',
        initialSealCount: 1,
        country: 'Reino Unido',
        marketShare: 5,
        prestige: 68,
        cash: 118000,
        description: 'Editora de luxo focada em adaptações literárias e biografias em quadrinhos.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_kings_manor", initialSealCount: 1, initialEmployeeCount: 2, name: "King's Manor", description: "Um estúdio elegante que produz edições de luxo e adaptações de clássicos da literatura.", cost: 380000, initialEmployeeCount: 3, location: { id: "loc_kings_manor", name: "King's Manor", cost: 0, upkeep: 1900, capacity: 12 }, studio: { name: "King's Manor", cash: 35000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    }
];