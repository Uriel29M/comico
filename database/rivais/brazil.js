/*
==========================================================
 CÔMICO - DATABASE: BRAZIL RIVAL PUBLISHERS
==========================================================
*/
const BrazilRivals = [
    {
        id: 'mauro_da_silva_producoes',
        name: 'Mauro da Silva Produções',
        logo: 'https://i.pinimg.com/736x/26/23/89/262389f0cd2478db925c0b49517a59cb.jpg',
        country: 'Brasil',
        marketShare: 40,
        prestige: 85,
        cash: 485000,
        description: 'O império dos quadrinhos infantis que marcou gerações.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            {
                id: "target_estudio_limoeiro",
                name: "Estúdio Limoeiro",
                description: "O coração criativo da Mauro da Silva Produções, onde os personagens mais amados do Brasil ganham vida.",
                cost: 700000,
                initialEmployeeCount: 3, 
                initialSealCount: 3,
                initialCharacters: [
               ],
                location: { id: "location_limoeiro_template", name: "Estúdio Limoeiro", description: "Um complexo de estúdios coloridos e vibrantes, um verdadeiro parque de diversões criativo.", cost: 0, upkeep: 4500, capacity: 40, bonus: 1.3, prestige: 38, potentialFeatures: ['museu', 'loja_fisica', 'auditorio'] },
                studio: { name: "Estúdio Limoeiro", cash: 80000, specializationId: "infantil", cultureId: "descontraido" },                
                employees: [],
                series: []
            },
            { id: "target_casa_da_turma", name: "Casa da Turma", description: "Estúdio focado em spin-offs e novas aventuras dos personagens clássicos.", cost: 400000, initialEmployeeCount: 4, initialSealCount: 1, initialCharacters: [], location: { id: "location_casa_turma_template", name: "Casa da Turma", cost: 0, upkeep: 2000, capacity: 20, bonus: 1.1, prestige: 25 }, studio: { name: "Casa da Turma", cash: 40000, specializationId: "infantil", cultureId: "criativo" }, employees: [], series: [] },
            { id: "target_vila_do_bairro", initialSealCount: 2, name: "Vila do Bairro", description: "Divisão responsável pelas animações e licenciamento de produtos.", cost: 550000, initialEmployeeCount: 3, location: { id: "location_vila_bairro_template", name: "Vila do Bairro", cost: 0, upkeep: 3000, capacity: 25, bonus: 1.15, prestige: 30 }, studio: { name: "Vila do Bairro", cash: 60000, specializationId: "licensing", cultureId: "corporativo" }, employees: [], series: [] },
            { id: "target_galpao_do_riso", initialSealCount: 2, name: "Galpão do Riso", description: "Estúdio de desenvolvimento de piadas e roteiros de comédia.", cost: 250000, initialEmployeeCount: 3, location: { id: "location_galpao_riso_template", name: "Galpão do Riso", cost: 0, upkeep: 1500, capacity: 15, bonus: 1.05, prestige: 18 }, studio: { name: "Galpão do Riso", cash: 20000, specializationId: "none", cultureId: "descontraido" }, employees: [], series: [] },
            { id: "target_oficina_brasileira", initialSealCount: 2, name: "Oficina Brasileira", description: "Selo para novos talentos e quadrinhos com temática nacional.", cost: 300000, initialEmployeeCount: 2, location: { id: "location_oficina_br_template", name: "Oficina Brasileira", cost: 0, upkeep: 1800, capacity: 18, bonus: 1.1, prestige: 22 }, studio: { name: "Oficina Brasileira", cash: 25000, specializationId: "indie", cultureId: "criativo" }, employees: [], series: [] }
        ]
    },
    {
        id: 'jbg_editora',
        name: 'JBG Editora',
        logo: 'https://i.pinimg.com/736x/50/73/b6/5073b64b2ff69fa541fe802f6b420c89.jpg',
        country: 'Brasil',
        marketShare: 30,
        prestige: 78,
        cash: 378000,
        description: 'A principal publicadora de mangás e quadrinhos japoneses no Brasil.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            { 
                id: "target_nucleo_oriente", name: "Núcleo Oriente", description: "Principal estúdio de tradução e adaptação de mangás da JBG.", cost: 350000, initialEmployeeCount: 3, initialSealCount: 1, location: { id: "location_nucleo_oriente_template", name: "Núcleo Oriente", cost: 0, upkeep: 1800, capacity: 20, bonus: 1.1, prestige: 28 }, studio: { name: "Núcleo Oriente", cash: 30000, specializationId: "manga", cultureId: "corporativo" },
                employees: [
                    // Employees can be added here in the future
                ],
                series: []
            },
            { 
                id: "target_laboratorio_sakura", initialSealCount: 1, name: "Laboratório Sakura", description: "Divisão focada em descobrir e publicar novos talentos do mangá nacional.", cost: 250000, initialEmployeeCount: 3, location: { id: "location_lab_sakura_template", name: "Laboratório Sakura", cost: 0, upkeep: 1200, capacity: 15, bonus: 1.05, prestige: 20 }, studio: { name: "Laboratório Sakura", cash: 20000, specializationId: "manga", cultureId: "criativo" }, employees: [], series: [] 
            }
        ]
    },
    {
        id: 'pipoca_e_caneta',
        name: 'Pipoca & Caneta',
        logo: 'https://i.pinimg.com/736x/4d/aa/26/4daa26e94973989130a764811720b450.jpg',
        country: 'Brasil',
        marketShare: 15,
        prestige: 75,
        cash: 225000,
        description: 'Editora que nasceu na internet, focada em edições de luxo e financiamento coletivo.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            { 
                id: "target_sala_pipoca", name: "Sala Pipoca", description: "O estúdio de curadoria da Pipoca & Caneta, especializado em encontrar e publicar clássicos e obras de luxo.", cost: 280000, initialEmployeeCount: 2, initialSealCount: 1, location: { id: "location_sala_pipoca_template", name: "Sala Pipoca", cost: 0, upkeep: 1500, capacity: 10, bonus: 1.1, prestige: 24 }, studio: { name: "Sala Pipoca", cash: 25000, specializationId: "premium", cultureId: "academico" },
                employees: [
                    // Employees can be added here in the future
                ],
                series: []
            },
            { 
                id: "target_fabrica_de_ideias", initialSealCount: 1, name: "Fábrica de Ideias", description: "Divisão que gerencia os projetos de financiamento coletivo e o contato com a comunidade.", cost: 180000, initialEmployeeCount: 2, location: { id: "location_fabrica_ideias_template", name: "Fábrica de Ideias", cost: 0, upkeep: 900, capacity: 8, bonus: 1.05, prestige: 18 }, studio: { name: "Fábrica de Ideias", cash: 15000, specializationId: "indie", cultureId: "descontraido" }, employees: [], series: [] 
            }
        ]
    },
    {
        id: 'mithada_editora',
        name: 'Mithada Editora',
        logo: 'https://i.pinimg.com/736x/b6/0a/57/b60a5749d8f84a400dbe732cefd3071f.jpg',
        country: 'Brasil',
        marketShare: 8,
        prestige: 72,
        cash: 152000,
        description: 'Especializada em quadrinhos de fantasia, terror e mitologia.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: [
            { 
                id: "target_oficina_dos_mitos", name: "Oficina dos Mitos", description: "Estúdio especializado em quadrinhos de fantasia, terror e mitologia, com foco em autores europeus e americanos.", cost: 220000, initialEmployeeCount: 3, initialSealCount: 1, location: { id: "location_oficina_mitos_template", name: "Oficina dos Mitos", cost: 0, upkeep: 1100, capacity: 12, bonus: 1.08, prestige: 20 }, studio: { name: "Oficina dos Mitos", cash: 20000, specializationId: "fantasy", cultureId: "academico" },
                employees: [
                    // Employees can be added here in the future
                ],
                series: []
            }
        ]
    },
    {
        id: 'medina',
        name: 'Medina',
        logo: 'https://i.pinimg.com/736x/6c/67/17/6c6717ded7e55719e637e0be4b6afa91.jpg',
        country: 'Brasil',
        marketShare: 5,
        prestige: 68,
        cash: 118000,
        description: 'Editora tradicional focada em autores nacionais e histórias urbanas.',
        employees: [],
        magazines: [],
        characters: [],
        acquirableStudios: []
    }
];