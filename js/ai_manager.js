/*
==========================================================
 CÔMICO - AI MANAGER v1.0
==========================================================
*/

// This is a simplified AIManager to demonstrate the integration.
// The full implementation would be much more complex.

const AIManager = {
    competitorStates: [],

    init: function() {
        // Reseta os bancos de dados que controlam nomes e logos usados para garantir um novo jogo limpo.
        if (typeof RivalSealNamesDatabase !== 'undefined') RivalSealNamesDatabase.reset();
        if (typeof RivalLogosDatabase !== 'undefined') RivalLogosDatabase.reset();

        // 1. Load base data for all competitors from the database
        const allRivals = CompaniesDatabase.getAllCompanies();
        this.competitorStates = JSON.parse(JSON.stringify(allRivals));

        // --- NEW: Generate production employees for all rivals ---
        this.competitorStates.forEach((rivalState, index) => {
            // Garante que as editoras PREDEFINIDAS (que não têm logo no DB) recebam uma logo procedural consistente.
            // As editoras aleatórias (com id 'random_rival_...') já são criadas com uma logo do banco de dados.
            // Esta verificação impede que uma logo aleatória seja substituída por uma procedural.
            if (rivalState.id && !rivalState.id.startsWith('random_rival_') && !rivalState.logo) {
                rivalState.logo = Game.generateLogoUrl(rivalState.name, 'publisher', false);
            }

            if (rivalState.acquirableStudios) {
                rivalState.acquirableStudios.forEach(studio => {
                    // Check if the studio should have employees but doesn't
                    if (studio.initialEmployeeCount > 0 && (!studio.employees || studio.employees.length === 0)) {
                        studio.employees = this._generateInitialEmployees(studio.initialEmployeeCount, studio.id);
                    }
                    // Adiciona a geração de logo para o estúdio.
                    studio.logo = Game.generateLogoUrl(studio.name, 'studio');
                });
            }

            // [NOVO] Define um "dia de faturamento" para cada concorrente, para espalhar os eventos mensais.
            rivalState.billingDay = (index % 28) + 1; // Distribui entre os dias 1 e 28.
        });

        // 2. Generate management teams for rivals that don't have them
        // This is the existing integration point.
        if (typeof RivalManagementGenerator !== 'undefined') {
            RivalManagementGenerator.initializeAllRivalManagers();
        } else {
            console.error("RivalManagementGenerator is not loaded. Rival managers will not be generated.");
        }

        // 3. Further AI initialization would go here...
        console.log("AIManager initialized with " + this.competitorStates.length + " competitors.");
    },

    // This function is called by the UI to get the current state of all competitors
    getAllCompetitorStates: function() {
        return this.competitorStates;
    },

    // This function is called by the UI to get a specific competitor's state
    getCompetitorState: function(competitorId) {
        return this.competitorStates.find(c => c.id === competitorId);
    },

    // Main AI logic loop, called every month
    processMonthlyAIActions: function() {
        this.competitorStates.forEach(rival => {            
            // --- 1. Expansion and Acquisition Logic ---
            this._processRivalExpansionDecisions(rival);

            // --- 2. Content and Strategy Logic (based on managers) ---
            const editorInChief = rival.employees.find(e => e.roleId === 'editor_in_chief');
            if (editorInChief) {
                // A rival with a high-creativity EIC might launch more risky, original series.
                const creativity = editorInChief.stats.creativity;
                if (creativity > 85 && Math.random() < 0.3) {
                    // Logic to launch a new, creative series for the rival
                    // Game.log(`💡 ${rival.name} está lançando uma nova série ousada, impulsionada por seu visionário Editor-Chefe!`);
                }

                // A rival with a high-discipline EIC might cancel underperforming series more aggressively.
                const discipline = editorInChief.stats.discipline;
                if (discipline > 90 && Math.random() < 0.4) {
                    // Logic to find and cancel a weak series for the rival
                    // Game.log(`✂️ ${rival.name} cancelou uma série devido ao baixo desempenho, uma decisão difícil, mas necessária.`);
                }
            }
        });
    },

    _processRivalExpansionDecisions: function(rival) {
        // Processa decisões importantes com menos frequência para evitar spam de ações.
        if (Game.time.month % 3 !== 1) return;

        const hasStudios = rival.acquirableStudios && rival.acquirableStudios.length > 0;
        const hasEmployees = hasStudios && rival.acquirableStudios.some(s => s.employees && s.employees.length > 0);

        // Decisão 1: Fundar um novo estúdio se não tiver nenhum.
        if (!hasStudios && rival.cash > 75000) {
            const newStudios = RivalGenerator._generateRandomAcquirableStudios(1);
            if (newStudios && newStudios.length > 0) {
                const newStudio = newStudios[0];
                rival.cash -= newStudio.cost / 2; // IA paga metade do custo estimado para fundar.
                rival.acquirableStudios.push(newStudio);
                Game.log(`- 🏢 A concorrente ${rival.name} fundou um novo estúdio: "${newStudio.name}"!`);
                return; // Apenas uma ação principal por ciclo.
            }
        }

        // Decisão 2: Contratar equipe inicial se um estúdio estiver vazio.
        if (hasStudios && !hasEmployees && rival.cash > 20000) {
            const emptyStudio = rival.acquirableStudios.find(s => !s.employees || s.employees.length === 0);
            if (emptyStudio) {
                const numToHire = Math.floor(Math.random() * 3) + 2; // 2-4 funcionários
                emptyStudio.employees = this._generateInitialEmployees(numToHire, emptyStudio.id);
                rival.cash -= 5000 * numToHire; // Simula custos de contratação.
                Game.log(`- 👥 A concorrente ${rival.name} contratou uma equipe inicial para o estúdio "${emptyStudio.name}".`);
                return; // Apenas uma ação principal por ciclo.
            }
        }

        // Decisão 3: Adquirir um estúdio de outra concorrente.
        const editorInChief = rival.employees.find(e => e.roleId === 'editor_in_chief');
        const ambition = (editorInChief ? editorInChief.stats.leadership : 40) + (rival.prestige / 2);

        if (ambition > 100 && rival.cash > 300000 && Math.random() < 0.25) { // Chance de 25% de tentar
            const potentialTargets = [];
            this.competitorStates.forEach(otherRival => {
                if (otherRival.id === rival.id) return;
                if (otherRival.acquirableStudios && otherRival.acquirableStudios.length > 1) { // Só compra de quem tem mais de 1 estúdio.
                    otherRival.acquirableStudios.forEach(studio => {
                        if (studio.cost < rival.cash * 0.75) {
                            potentialTargets.push({ studio: studio, owner: otherRival });
                        }
                    });
                }
            });

            if (potentialTargets.length > 0) {
                potentialTargets.sort((a, b) => (b.studio.prestige / b.studio.cost) - (a.studio.prestige / a.studio.cost));
                const target = potentialTargets[0];
                this._handleAIStudioAcquisition(rival, target.owner, target.studio);
                return; // Apenas uma ação principal por ciclo.
            }
        }
    },

    _handleAIStudioAcquisition: function(buyer, seller, studioToAcquire) {
        buyer.cash -= studioToAcquire.cost;
        seller.cash += studioToAcquire.cost;

        Game.log(`- 🤝 AQUISIÇÃO! A editora ${buyer.name} adquiriu o estúdio "${studioToAcquire.name}" da ${seller.name} por R$ ${studioToAcquire.cost.toLocaleString('pt-BR')}!`);

        const studioIndex = seller.acquirableStudios.findIndex(s => s.id === studioToAcquire.id);
        if (studioIndex > -1) {
            const [acquiredStudioData] = seller.acquirableStudios.splice(studioIndex, 1);
            buyer.acquirableStudios.push(acquiredStudioData);
        }

        // Lida com a reorganização de selos e séries do vendedor.
        this.handleStudioAcquisition(seller.id, studioToAcquire.id);
    },

    // Copiado de ai.js e adaptado para o contexto do AIManager.
    handleStudioAcquisition: function(competitorId, acquiredStudioId) {
        const competitorState = this.getCompetitorState(competitorId);
        if (!competitorState) return;

        const soldStudio = (competitorState.acquirableStudios || []).find(studio => studio.id === acquiredStudioId);
        // A função pode ser chamada depois que o estúdio já foi removido, então não retornamos se não for encontrado.

        const sealsToReassign = (competitorState.seals || []).filter(seal => seal.ownerId === acquiredStudioId);
        const seriesToReassign = (competitorState.ongoingSeries || []).filter(series => series.studioId === acquiredStudioId);

        if (sealsToReassign.length === 0 && seriesToReassign.length === 0) return;

        let availableStudios = competitorState.acquirableStudios.filter(studio => studio.id !== acquiredStudioId);
        let newOwnerStudio;

        if (availableStudios.length > 0) {
            newOwnerStudio = availableStudios[Math.floor(Math.random() * availableStudios.length)];
        } else {
            const newId = `ai_created_studio_${Date.now()}`;
            const newStudioName = (typeof AIStudioNamesDatabase !== 'undefined') ? AIStudioNamesDatabase.getRandomName() : `Estúdio Fênix`;
            newOwnerStudio = {
                id: newId,
                name: newStudioName,
                logo: Game.generateLogoUrl(newStudioName, 'studio'),
                description: "Estúdio criado após venda do último estúdio original da editora.",
                employees: this._generateInitialEmployees(8, newId),
                initialEmployeeCount: 8,
                studio: { specializationId: (soldStudio && soldStudio.studio) ? soldStudio.studio.specializationId : "default" },
                createdByAI: true
            };
            competitorState.acquirableStudios.push(newOwnerStudio);
        }

        sealsToReassign.forEach(seal => { seal.ownerId = newOwnerStudio.id; });
        seriesToReassign.forEach(series => {
            series.studioId = newOwnerStudio.id;
            series.studioName = newOwnerStudio.name;
            series.creativeTeam = this._getAITeam(newOwnerStudio);
        });

        Game.log(`- 📚 ${competitorState.name} transferiu os ativos restantes para o estúdio "${newOwnerStudio.name}".`);
    },

    // Copiado de ai.js para dar suporte à reorganização de equipes.
    _getAITeam: function(studio) {
        if (!studio || !studio.employees || studio.employees.length === 0) return {};
        
        const team = {};
        const assignedIds = new Set();
        const requiredRoles = ['writerId', 'artistId', 'editorId', 'coverArtistId', 'inkerId'];

        const findEmployeeForRole = () => {
            if (studio.employees.length >= requiredRoles.length) {
                let available = studio.employees.filter(e => !assignedIds.has(e.id));
                if (available.length > 0) {
                    const candidate = available[Math.floor(Math.random() * available.length)];
                    assignedIds.add(candidate.id);
                    return candidate;
                }
            }
            return studio.employees[Math.floor(Math.random() * studio.employees.length)];
        };
    
        requiredRoles.forEach(role => {
            const employee = findEmployeeForRole();
            if (employee) team[role] = employee.id;
        });
    
        if (Math.random() > 0.3) {
            const employee = findEmployeeForRole();
            if (employee) team['coloristId'] = employee.id;
        }
    
        return team;
    },
    
    // --- NEW: Copied from ai.js to ensure production employees are generated ---
    _generateInitialEmployees: function(count, studioId) {
        const employees = [];
        // Assuming EmployeeRoles is loaded and has a 'list' property
        const availableRoles = (typeof EmployeeRoles !== 'undefined' && EmployeeRoles.list) 
            ? EmployeeRoles.list.filter(r => r.category !== 'management' && r.category !== 'founder')
            : [{ id: 'writer', name: 'Roteirista' }]; // Fallback

        for (let i = 0; i < count; i++) {
            const role = availableRoles[Math.floor(Math.random() * availableRoles.length)];
            const trait = TraitsDatabase.getRandomTrait();
            const age = Math.floor(Math.random() * (45 - 23 + 1)) + 23;
            let name, gender;

            if (typeof NamesDatabase !== 'undefined' && NamesDatabase.getRandomName) {
                // This now expects NamesDatabase.getRandomName() to return an object: { name: "...", gender: "..." }
                const nameData = NamesDatabase.getRandomName();
                name = nameData.name;
                gender = nameData.gender;
            } else {
                name = `Concorrente ${Math.floor(Math.random() * 1000)}`;
                gender = Math.random() < 0.5 ? 'male' : 'female';
            }

            const randomIndex = Math.floor(Math.random() * 80);
            const faceImageUrl = `https://xsgames.co/randomusers/assets/avatars/${gender}/${randomIndex}.jpg`;

            const stats = {
                creativity: Math.floor(Math.random() * 50) + 10,
                productivity: Math.floor(Math.random() * 50) + 10,
                discipline: Math.floor(Math.random() * 50) + 10,
                leadership: Math.floor(Math.random() * 20) + 5,
                ego: Math.floor(Math.random() * 40) + 5,
                relationship: Math.floor(Math.random() * 60) + 20,
                escrita: Math.floor(Math.random() * 50) + 10,
                desenho: Math.floor(Math.random() * 50) + 10,
                coloracao: Math.floor(Math.random() * 50) + 10,
                fama: Math.floor(Math.random() * 20)
            };

            const totalStats = Object.values(stats).reduce((sum, val) => sum + val, 0);
            const salary = Math.floor(totalStats * 15 / 10) * 10;

            employees.push({
                id: `ai_emp_${Date.now()}_${i}`,
                name: name,
                age: age,
                gender: gender,
                faceImage: faceImageUrl,
                roleId: role.id,
                role: role.name,
                salary: salary,
                stats: stats,
                traitId: trait.id
            });
        }
        return employees;
    }
};