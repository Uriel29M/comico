/*
==========================================================
 CÔMICO - RANDOM RIVAL GENERATOR v1.0
==========================================================
*/

const RivalGenerator = {
    // Componentes para geração de nomes
    nameParts: {
        adjectives: ["Dynamic", "Golden", "Silver", "Modern", "Cosmic", "Urban", "Crimson", "Azure", "Emerald", "Obsidian", "Atomic", "Rocket", "Future", "Ancient"],
        nouns: ["Comics", "Press", "Publications", "Studios", "Group", "Entertainment", "Media", "Works", "Ventures", "Chronicle"],
        prefixes: ["Mega", "Hyper", "Ultra", "Astro", "Robo", "Psycho", "War", "Star", "Dark", "Light"],
        suffixes: ["Verse", "Corp", "Co", "Ltd", "Inc", "Publishing"]
    },

    /**
     * Gera um nome aleatório e plausível para uma editora.
     */
    _generatePublisherName: function() {
        const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

        const formats = [
            () => `${getRandomElement(this.nameParts.adjectives)} ${getRandomElement(this.nameParts.nouns)}`,
            () => `${getRandomElement(this.nameParts.prefixes)}${getRandomElement(this.nameParts.suffixes)}`,
            () => `${getRandomElement(this.nameParts.adjectives)} Age ${getRandomElement(this.nameParts.nouns)}`
        ];
        // Seleciona uma função de formato aleatoriamente e a executa para gerar o nome.
        return getRandomElement(formats)();
    },

    /**
     * Gera um funcionário aleatório para um estúdio adquirível.
     * @param {string} studioId - O ID do estúdio ao qual o funcionário pertence.
     * @returns {object} Um novo objeto de funcionário.
     */
    _generateStudioEmployee: function(studioId) {
        const name = `${RivalManagementGenerator.firstNames[Math.floor(Math.random() * RivalManagementGenerator.firstNames.length)]} ${RivalManagementGenerator.lastNames[Math.floor(Math.random() * RivalManagementGenerator.lastNames.length)]}`;
        const roles = EmployeeRoles.getRolesByCategory('production');
        const role = roles[Math.floor(Math.random() * roles.length)];

        const stats = {};
        const requiredStats = ['creativity', 'productivity', 'discipline', 'leadership', 'ego', 'relationship', 'escrita', 'desenho', 'coloracao', 'fama'];
        requiredStats.forEach(stat => {
            stats[stat] = Math.floor(Math.random() * 50) + 10; // Stats mais baixos para funcionários de estúdio
        });

        const gender = Math.random() < 0.5 ? 'male' : 'female';
        const randomIndex = Math.floor(Math.random() * 80);

        return {
            id: `rand_emp_${studioId}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            name: name,
            role: role.id,
            roleId: role.id,
            stats: stats,
            traitId: TraitsDatabase.getRandomTrait().id,
            faceImage: `https://xsgames.co/randomusers/assets/avatars/${gender}/${randomIndex}.jpg`
        };
    },

    /**
     * Gera um conjunto de estúdios adquiríveis aleatórios para um novo rival.
     * @param {number} count - O número de estúdios a serem gerados.
     * @returns {Array<object>} Um array de objetos de estúdios adquiríveis.
     */
    _generateRandomAcquirableStudios: function(count) {
        const studios = [];
        for (let i = 0; i < count; i++) {
            const studioName = this._generatePublisherName();
            const studioId = `rand_studio_${Date.now()}_${i}`;
            const employeeCount = Math.floor(Math.random() * 3) + 2; // 2-4 funcionários
            
            const employees = [];
            for (let j = 0; j < employeeCount; j++) {
                employees.push(this._generateStudioEmployee(studioId));
            }

            studios.push({
                id: studioId,
                name: studioName,
                logo: Game.generateLogoUrl(studioName, 'studio'),
                description: `Um promissor estúdio criativo conhecido por sua abordagem única.`,
                cost: Math.floor(Math.random() * 150000) + 50000, // 50k - 200k
                initialEmployeeCount: employeeCount,
                initialSealCount: 1,
                location: {
                    id: `loc_${studioId}`,
                    name: `${studioName} Office`,
                    cost: 0,
                    upkeep: Math.floor(Math.random() * 1000) + 500,
                    capacity: Math.floor(Math.random() * 10) + 8, // 8-17 de capacidade
                },
                studio: {
                    name: studioName,
                    cash: Math.floor(Math.random() * 20000) + 10000, // 10k - 30k
                    specializationId: "indie",
                    cultureId: "criativo"
                },
                employees: employees,
                series: [] // Rivais aleatórios começam sem séries ativas para adquirir
            });
        }
        return studios;
    },

    /**
     * Gera uma nova editora concorrente completamente aleatória.
     * @param {string} country - O país da nova concorrente.
     * @returns {object} Um novo objeto de editora concorrente.
     */
    generateRandomRival: function(country) {
        const name = this._generatePublisherName();
        const id = `random_rival_${country.toLowerCase().replace(' ', '_')}_${Date.now()}`;

        const newRival = {
            id: id,
            name: name,
            logo: Game.generateLogoUrl(name, 'publisher', true), // Força o uso do banco de dados de logos aleatórias
            country: country,
            marketShare: Math.random() * 4 + 1, // 1% a 5%
            prestige: Math.floor(Math.random() * 26) + 40, // 40 a 65
            cash: Math.floor(Math.random() * 100001) + 50000, // 50k a 150k
            description: 'Uma nova e ambiciosa editora em cena, procurando deixar sua marca.',
            employees: [], // A equipe de gestão será gerada separadamente
            magazines: [],
            characters: [],
            acquirableStudios: this._generateRandomAcquirableStudios(Math.floor(Math.random() * 2) + 1) // 1 ou 2 estúdios
        };

        // Gera a equipe de gestão para esta nova concorrente
        const managementTeam = RivalManagementGenerator.generateRivalManagementTeam({ id: 'random_publisher_template' });
        newRival.employees = managementTeam;

        return newRival;
    },

    /**
     * Cria e adiciona uma concorrente aleatória para cada país que possui concorrentes predefinidos.
     * Deve ser chamado uma vez no início do jogo.
     */
    initializeRandomRivals: function() {
        if (!CompaniesDatabase || !CompaniesDatabase.list) {
            console.error("RivalGenerator: CompaniesDatabase não está inicializado.");
            return;
        }

        const countries = new Set(CompaniesDatabase.list.map(r => r.country));

        countries.forEach(country => {
            const newRival = this.generateRandomRival(country);
            CompaniesDatabase.list.push(newRival);
            Game.log(`- 🌐 Uma nova editora, "${newRival.name}", surgiu no cenário de ${country}!`);
        });
    }
};