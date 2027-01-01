/*
==========================================================
 CÔMICO - DATABASE: ITALY RIVAL PUBLISHERS
==========================================================
*/
const ItalyRivals = [
    {
        id: 'sergay_bonille',
        name: 'Sergay Bonille',
        logo: 'https://i.pinimg.com/736x/24/43/85/244385475cd566b0cd1bb6a013771e84.jpg',
        country: 'Itália',
        marketShare: 50,
        prestige: 82,
        cash: 582000,
        description: 'A casa dos "fumetti", com personagens icônicos do western e terror.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_casa_bonille", initialEmployeeCount: 6, initialSealCount: 2, name: "Casa Bonille", description: "O estúdio lendário onde nascem os maiores heróis do fumetti.", cost: 600000, 
                initialCharacters: [
           ],
                location: { id: "loc_bonille", name: "Casa Bonille", cost: 0, upkeep: 3000, capacity: 30 }, studio: { name: "Casa Bonille", cash: 60000, specializationId: "classic", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_villa_romana", initialSealCount: 2, initialEmployeeCount: 5, name: "Villa Romana", description: "Divisão focada em épicos históricos e aventuras na Roma Antiga.", cost: 400000, location: { id: "loc_romana", name: "Villa Romana", cost: 0, upkeep: 2000, capacity: 20 }, studio: { name: "Villa Romana", cash: 35000, specializationId: "classic", cultureId: "academico" }, employees: [], series: [] },
            { id: "target_forte_vesuvio", initialSealCount: 2, initialEmployeeCount: 4, name: "Forte Vesúvio", description: "Estúdio de ação, aventura e histórias de mistério.", cost: 420000, location: { id: "loc_vesuvio", name: "Forte Vesúvio", cost: 0, upkeep: 2100, capacity: 22 }, studio: { name: "Forte Vesúvio", cash: 38000, specializationId: "noir", cultureId: "competitivo" }, employees: [], series: [] },
            { id: "target_palazzo_impero", initialSealCount: 2, initialEmployeeCount: 3, name: "Palazzo Impero", description: "Selo de luxo para edições de colecionador e grandes sagas.", cost: 500000, location: { id: "loc_impero", name: "Palazzo Impero", cost: 0, upkeep: 2500, capacity: 18 }, studio: { name: "Palazzo Impero", cash: 45000, specializationId: "premium", cultureId: "perfeccionista" }, employees: [], series: [] }
        ]
    },
    {
        id: 'pinana_italia',
        name: 'Pinana Itália',
        logo: 'https://i.pinimg.com/736x/cd/12/55/cd125531dbcea5ec4c9ccee72cc8a650.jpg',
        country: 'Itália',
        marketShare: 25,
        prestige: 78,
        cash: 328000,
        description: 'Grande publicadora de licenças americanas e mangás.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_palazzo_milano", initialEmployeeCount: 6, initialSealCount: 1, name: "Palazzo Milano", description: "Sede principal da Pinana, focada em licenciamento e tradução.", cost: 450000, location: { id: "loc_milano", name: "Palazzo Milano", cost: 0, upkeep: 2300, capacity: 28 }, studio: { name: "Palazzo Milano", cash: 40000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_canal_veneza", initialSealCount: 2, initialEmployeeCount: 5, name: "Canal Veneza", description: "Estúdio de romances e dramas com arte requintada.", cost: 320000, location: { id: "loc_veneza", name: "Canal Veneza", cost: 0, upkeep: 1600, capacity: 16 }, studio: { name: "Canal Veneza", cash: 28000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_piazza_firenze", initialSealCount: 2, initialEmployeeCount: 4, name: "Piazza Firenze", description: "Divisão de arte e álbuns de luxo.", cost: 380000, location: { id: "loc_firenze", name: "Piazza Firenze", cost: 0, upkeep: 1900, capacity: 14 }, studio: { name: "Piazza Firenze", cash: 32000, specializationId: "premium", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'estrela_quadrinhos',
        name: 'Estrela Quadrinhos',
        logo: 'https://i.pinimg.com/736x/5e/e7/6d/5ee76d0318ee5b2ed4185ef6c3a55af7.jpg',
        country: 'Itália',
        marketShare: 10,
        prestige: 70,
        cash: 170000,
        description: 'Editora focada em ficção científica e fantasia para o público jovem.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_stella_house", initialEmployeeCount: 5, initialSealCount: 1, name: "Stella House", description: "Estúdio principal, focado em space opera e aventura juvenil.", cost: 350000, location: { id: "loc_stella", name: "Stella House", cost: 0, upkeep: 1800, capacity: 20 }, studio: { name: "Stella House", cash: 30000, specializationId: "scifi", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_aurora_hall", initialSealCount: 1, initialEmployeeCount: 4, name: "Aurora Hall", description: "Divisão de fantasia e contos de fadas modernos.", cost: 300000, location: { id: "loc_aurora", name: "Aurora Hall", cost: 0, upkeep: 1500, capacity: 18 }, studio: { name: "Aurora Hall", cash: 25000, specializationId: "fantasy", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_via_galaxia", initialSealCount: 1, initialEmployeeCount: 3, name: "Via Galáxia", description: "Estúdio de ficção científica hard e exploração espacial.", cost: 380000, location: { id: "loc_galaxia", name: "Via Galáxia", cost: 0, upkeep: 1900, capacity: 16 }, studio: { name: "Via Galáxia", cash: 32000, specializationId: "scifi", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'edison_bd',
        name: 'Edison BD',
        logo: 'https://i.pinimg.com/736x/7f/c2/1b/7fc21bb108e0837f4e795aaea7cf343e.jpg',
        country: 'Itália',
        marketShare: 8,
        prestige: 68,
        cash: 148000,
        description: 'Selo de prestígio para romances gráficos e obras de autor.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_oficina_leonardo", initialEmployeeCount: 4, initialSealCount: 1, name: "Oficina Leonardo", description: "Estúdio de vanguarda para romances gráficos e obras de autor.", cost: 280000, location: { id: "loc_leonardo", name: "Oficina Leonardo", cost: 0, upkeep: 1400, capacity: 12 }, studio: { name: "Oficina Leonardo", cash: 22000, specializationId: "experimental", cultureId: "perfeccionista" }, employees: [], series: [] },
            { id: "target_atelier_vinci", initialSealCount: 1, initialEmployeeCount: 3, name: "Atelier Vinci", description: "Atelier de arte que produz obras de alta qualidade visual.", cost: 320000, location: { id: "loc_vinci", name: "Atelier Vinci", cost: 0, upkeep: 1600, capacity: 10 }, studio: { name: "Atelier Vinci", cash: 28000, specializationId: "premium", cultureId: "academico" }, employees: [], series: [] }
        ]
    },
    {
        id: 'boa_publicacoes',
        name: 'Boa Publicações',
        logo: 'https://i.pinimg.com/736x/5b/f0/ec/5bf0ec8d42af384ded48282b3633fca2.jpg',
        country: 'Itália',
        marketShare: 7,
        prestige: 65,
        cash: 135000,
        description: 'Editora infantil com forte presença em escolas e livrarias.',
        employees: [], magazines: [], characters: [],
        acquirableStudios: [
            { id: "target_villa_toscana", initialEmployeeCount: 3, initialSealCount: 1, name: "Villa Toscana", description: "Estúdio principal da Boa Publicações, focado em livros e HQs infantis.", cost: 250000, location: { id: "loc_toscana", name: "Villa Toscana", cost: 0, upkeep: 1300, capacity: 18 }, studio: { name: "Villa Toscana", cash: 20000, specializationId: "infantil", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_jardim_das_oliveiras", initialSealCount: 1, initialEmployeeCount: 3, name: "Jardim das Oliveiras", description: "Selo de histórias educativas e com temas de natureza.", cost: 200000, location: { id: "loc_oliveiras", name: "Jardim das Oliveiras", cost: 0, upkeep: 1000, capacity: 15 }, studio: { name: "Jardim das Oliveiras", cash: 15000, specializationId: "infantil", cultureId: "criativo" }, employees: [], series: [] }
        ]
    }
];