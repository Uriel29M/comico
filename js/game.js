/*
==========================================================
 CÔMICO - GAME CORE ENGINE v2.3
==========================================================
*/

const Game = {
    isOver: false,
    config: {
        dayDuration: 2000 // Duração de cada dia em milissegundos (1000 = 1 segundo)
    },

    time: {
        day: 1,
        month: 1,
        year: 2026,
        dayOfWeek: 1 // 1 to 7
    },

    company: {
        name: "Cômico Edições",
        director: "Diretor(a)",
        logo: "https://i.pinimg.com/736x/5c/c9/dc/5cc9dc20ccce774f443b74b11eb12e0c.jpg",
        founded: 2026,
        money: 10000,
        prestige: 0,
        popularity: 0,
        reputation: 0,
        fans: 0,
        activeStudio: null,
        studios: [{
            id: "quarto",
            unlockedFeatures: []
        }],
        employees: [
            {
                id: "director_emp",
                name: "Diretor(a)",
                role: "Fundador(a)",
                salary: 0,
                faceImage: "https://i.pinimg.com/736x/be/17/10/be1710edaace144c17bdaf6deb2d2cc8.jpg",
                stats: { // Diretor(a) tem stats balanceados
                    creativity: 9,
                    productivity: 9,
                    discipline: 9,
                    leadership: 9,
                    ego: 9,
                    relationship: 9,
                    escrita: 9,
                    desenho: 9,
                    coloracao: 9,
                    fama: 0
                },
                baseStats: {
                    creativity: 9,
                    productivity: 9,
                    discipline: 9,
                    leadership: 9,
                    ego: 9,
                    relationship: 9,
                    escrita: 9,
                    desenho: 9,
                    coloracao: 9,
                    fama: 0
                },
                stress: 0,
                stressEventLevelTriggered: 0,
                relationships: {},
                isDirector: true, // The only privilege is not being fireable and having 0 salary
                studioId: 'unassigned', 
                canFire: false,
                traitId: "neutral",
                hasAskedForRaise: false
            } 
        ],
        seals: [],
        characters: [],
        comics: [],
        ongoingSeries: [],
        acquiredStudios: [],
        activeTrends: [],
        activeCampaigns: [],
        creativeStudios: [],
        marketingCampaignsThisMonth: [],
        candidatesForHire: [],
        collectedEditions: [],
        lastPublicationDate: null,
        eventCooldowns: {},
        competitorState: {},
        trainingSlots: [], // Changed from trainingSlot object to trainingSlots array
    },
    personalAssistant: {
        employeeId: null,
        isActive: false
    },

    logs: [],

    generateLogoUrl: function(seed, type = 'studio', useRandomDb = true) { // Removida a verificação 'type === "publisher"'
        // Prioriza o novo banco de dados de logos, mas somente quando solicitado (useRandomDb = true).
        // Isso permite que tanto editoras quanto estúdios puxem logos do banco de dados.
        if (useRandomDb && typeof RivalLogosDatabase !== 'undefined' && RivalLogosDatabase.getRandomLogo) {
            const logo = RivalLogosDatabase.getRandomLogo();
            if (logo) {
                return logo;
            }
        }

        // Fallback para a geração procedural antiga se o banco de dados falhar.
        const colors = [
            'b6e3f4', 'c0aede', 'd1d4f9', 'ffd5dc', 'ffdfbf', 'a0c4ff', 'bdb2ff', 'ffc6ff',
            '8eecf5', '98f5e1', 'b9fbc0', 'fbf8cc', 'fde4cf', 'ffcfd2', 'f1c0e8', 'cfbaf0',
            'f72585', 'b5179e', '7209b7', '560bad', '480ca8', '3a0ca3', '3f37c9', '4361ee',
            '4895ef', '4cc9f0', '007f5f', '2b9348', '55a630', '80b918', 'aacc00', 'bfd200',
            'd4d700', 'dddf00', 'eeef20', 'ffff3f'
        ];

        const encodedSeed = encodeURIComponent(seed);

        if (type === 'studio') {
            // Pick 1-2 random colors for primary and 1 for secondary for bottts
            const numPrimaryColors = Math.random() > 0.5 ? 1 : 2;
            const primaryColors = [];
            for (let i = 0; i < numPrimaryColors; i++) {
                primaryColors.push(colors[Math.floor(Math.random() * colors.length)]);
            }
            const secondaryColor = colors[Math.floor(Math.random() * colors.length)];
            const primaryColorString = primaryColors.join(',');
            return `https://api.dicebear.com/7.x/bottts/svg?seed=${encodedSeed}&primaryColor=${primaryColorString}&secondaryColor=${secondaryColor}`;
        } else { // 'publisher'
            // Pick 2-3 random colors for a gradient effect for identicon
            const numColors = Math.random() > 0.5 ? 2 : 3;
            const selectedColors = [];
            for (let i = 0; i < numColors; i++) {
                selectedColors.push(colors[Math.floor(Math.random() * colors.length)]);
            }
            const colorString = selectedColors.join(',');
            return `https://api.dicebear.com/7.x/identicon/svg?seed=${encodedSeed}&backgroundColor=${colorString}&backgroundType=gradientLinear`;
        }
    },

    init: function() {
        this.loadGame();

        // Initialize Database first to resolve dependencies
        if (typeof CompaniesDatabase !== 'undefined' && CompaniesDatabase.init) CompaniesDatabase.init();
        // Generate one random rival per country after loading predefined ones
        if (typeof RivalGenerator !== 'undefined' && RivalGenerator.initializeRandomRivals) {
            RivalGenerator.initializeRandomRivals();
        }

        // Initialize ALL managers first
        if (typeof StudioManager !== 'undefined' && StudioManager.init) StudioManager.init();
        if (typeof EconomyManager !== 'undefined' && EconomyManager.init) EconomyManager.init();
        if (typeof PrestigeManager !== 'undefined' && PrestigeManager.init) PrestigeManager.init();
        if (typeof CreativeStudioManager !== 'undefined' && CreativeStudioManager.init) CreativeStudioManager.init();
        if (typeof EventManager !== 'undefined' && EventManager.init) EventManager.init();
        if (typeof RelationshipManager !== 'undefined' && RelationshipManager.init) RelationshipManager.init();
        if (typeof MarketingManager !== 'undefined' && MarketingManager.init) MarketingManager.init();
        if (typeof TrendsManager !== 'undefined' && TrendsManager.init) TrendsManager.init();
        if (typeof AIManager !== 'undefined' && AIManager.init) AIManager.init();
        if (typeof AssistantManager !== 'undefined' && AssistantManager.init) AssistantManager.init();
        if (typeof CharacterManager !== 'undefined' && CharacterManager.init) CharacterManager.init();
        if (typeof ComicsManager !== 'undefined' && ComicsManager.init) ComicsManager.init();
        if (typeof InvestmentManager !== 'undefined' && InvestmentManager.init) InvestmentManager.init();

        // THEN initialize the UI
        UI.init();
        
        this.log("🏢 Sua editora abriu as portas pela primeira vez. Boa sorte!");
    },

    getDaysInMonth: function(month, year) {
        // Month is 1-indexed (1 for January)
        if (month === 2) {
            const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
            return isLeap ? 29 : 28;
        } else if ([4, 6, 9, 11].includes(month)) {
            return 30;
        } else {
            return 31;
        }
    },

    nextDay: function(silent = false) {
        if (this.isOver) return;

        // --- Process Weekly Events ---
        this.time.dayOfWeek++;
        if (this.time.dayOfWeek > 7) {
            this.time.dayOfWeek = 1; // Reset for the next week
            if (typeof EmployeeManager !== 'undefined' && EmployeeManager.processWeeklyTraining) {
                // This is the new call that processes training every 7 days.
                EmployeeManager.processWeeklyTraining();
            }
            // [NOVO] Verifica se as séries do jogador estão atrasadas
            if (typeof ComicsManager !== 'undefined' && ComicsManager.checkPublicationSchedules) {
                ComicsManager.checkPublicationSchedules();
            }
        }

        // --- Advance Date ---
        this.time.day++;
        const daysInCurrentMonth = this.getDaysInMonth(this.time.month, this.time.year);

        if (this.time.day > daysInCurrentMonth) {
            // --- New Month ---
            this.time.day = 1;
            this.time.month++;
            if (this.time.month > 12) {
                this.time.month = 1;
                this.time.year++;
            }
            this._processMonthlyEvents(); // This will log the new month
        }

        // --- Daily Simulation ---
        if (typeof EventManager !== 'undefined' && EventManager.simulateCompetitors) {
            EventManager.simulateCompetitors();
        }

        if (!silent) {
            UI.refresh();
        }
    },

    nextWeek: function() {
        if (this.isOver) return;
        for (let i = 0; i < 6; i++) { // Simulate 6 days silently
            if (this.isOver) break;
            this.nextDay(true);
        }
        if (!this.isOver) {
            this.nextDay(false); // Simulate the 7th day and refresh UI
        }
    },

    // This is the function for the "Next Month" button
    nextMonth: function() {
        if (this.isOver) return;
        const targetMonth = (this.time.month % 12) + 1;
        const targetYear = (this.time.month === 12) ? this.time.year + 1 : this.time.year;

        // Loop until we reach the target month and year. Safety break included.
        let safetyCounter = 0;
        while ((this.time.month !== targetMonth || this.time.year !== targetYear) && safetyCounter < 100) {
            if (this.isOver) break;
            this.nextDay(true);
            safetyCounter++;
        }

        if (!this.isOver) {
            UI.refresh(); // Final refresh to show the correct date
        }
    },

    _processMonthlyEvents: function() {
        this.log(`📅 Um novo mês se iniciou (${this.time.month}/${this.time.year}). As contas mensais foram fechadas.`);
        try {
            if (typeof EconomyManager !== 'undefined' && EconomyManager.processMonthlyClose) {
                EconomyManager.processMonthlyClose();
            }
            if (typeof EmployeeManager !== 'undefined' && EmployeeManager.updateEmployeeSkills) {
                EmployeeManager.updateEmployeeSkills();
            }
            if (typeof EmployeeManager !== 'undefined' && EmployeeManager.processGuestContracts) {
                EmployeeManager.processGuestContracts();
            }
            if (typeof EventManager !== 'undefined' && EventManager.checkAndTriggerEvents) {
                EventManager.checkAndTriggerEvents();
            }
            if (typeof EventManager !== 'undefined' && EventManager.processIncentiveApplications) {
                EventManager.processIncentiveApplications();
            }
            if (typeof RelationshipManager !== 'undefined' && RelationshipManager.updateRelationships) {
                RelationshipManager.updateRelationships();
            }
            if (typeof MarketingManager !== 'undefined' && MarketingManager.processMonthlyCampaigns) {
                MarketingManager.processMonthlyCampaigns();
            }
            if (typeof TrendsManager !== 'undefined' && TrendsManager.updateTrends) {
                TrendsManager.updateTrends();
            }
            if (typeof CreativeStudioManager !== 'undefined' && CreativeStudioManager.updateAllStudiosPrestige) {
                CreativeStudioManager.updateAllStudiosPrestige();
            }
            if (typeof CreativeStudioManager !== 'undefined' && CreativeStudioManager.generateStudioReports) {
                CreativeStudioManager.generateStudioReports();
            }
            if (typeof CharacterManager !== 'undefined' && CharacterManager.processMonthlyLicenses) {
                CharacterManager.processMonthlyLicenses();
            }
            if (typeof CharacterManager !== 'undefined' && CharacterManager.processCharacterUsage) {
                CharacterManager.processCharacterUsage();
            }
            if (typeof AssistantManager !== 'undefined' && AssistantManager.runMonthlyLogic) {
                AssistantManager.runMonthlyLogic();
            }
            if (typeof PrestigeManager !== 'undefined' && PrestigeManager.calculateCompanyPrestige) {
                PrestigeManager.calculateCompanyPrestige();
            }
            if (typeof PopularityManager !== 'undefined' && PopularityManager.calculateCompanyPopularity) {
                PopularityManager.calculateCompanyPopularity();
            }
        } catch (e) {
            console.error("An error occurred during monthly processing:", e);
            this.log(`- ⚠️ Ocorreu um erro crítico durante o processamento mensal. O jogo pode se comportar de forma inesperada. Verifique o console para detalhes.`);
        }
    },

    log: function(text) {
        const entry = {
            day: this.time.day,
            month: this.time.month,
            year: this.time.year,
            text: text
        };
        this.logs.unshift(entry);
        if (this.logs.length > 50) {
            this.logs.pop();
        }
        UI.updateFeed();
    },

    renameCompany: function(newName) {
        if (!newName || newName.trim() === "") return;
        this.company.name = newName.trim();
        this.log(`✏️ A editora foi renomeada para "${this.company.name}".`);
        UI.refresh();
    },

    renameDirector: function(newDirector) {
        if (!newDirector || newDirector.trim() === "") return;
        this.company.director = newDirector.trim();
        
        let directorEmp = this.company.employees.find(e => e.isDirector);
        if (directorEmp) {
            directorEmp.name = this.company.director;
        } else {
            this.company.employees.unshift({
                id: "director_emp",
                name: this.company.director,
                role: "Fundador(a)",
                salary: 0,
                faceImage: "https://i.pinimg.com/736x/be/17/10/be1710edaace144c17bdaf6deb2d2cc8.jpg",
                isDirector: true,
                canFire: false,
                studioId: 'unassigned',
                stress: 0,
                relationships: {},
                traitId: "neutral",
                stats: {
                    creativity: 1,
                    productivity: 1,
                    discipline: 1,
                    leadership: 1,
                    ego: 1,
                    relationship: 1,
                }
            });
        }

        this.log(`✏️ O(A) diretor(a) agora se chama ${this.company.director}.`);
        UI.refresh();
    },

    setDirectorPhoto: function(photoUrl) {
        if (photoUrl === null) return; // User cancelled prompt
        let directorEmp = this.company.employees.find(e => e.isDirector);
        if (directorEmp) {
            directorEmp.faceImage = photoUrl.trim();
            this.log(`🖼️ A foto do(a) diretor(a) foi atualizada.`);
            UI.refresh();
        }
    },

    setCompanyLogo: function(logoUrl) {
        if (logoUrl === null || logoUrl.trim() === "") return;
        this.company.logo = logoUrl.trim();
        this.log(`🖼️ O logo da editora foi atualizado.`);
        UI.refresh();
    },

    acquireStudio: function(targetId) {
        // Delega a lógica complexa de aquisição para o gerenciador de estúdios,
        // que já contém a implementação correta para adicionar bônus, personagens e séries.
        if (typeof CreativeStudioManager !== 'undefined' && CreativeStudioManager.acquireStudio) {
            CreativeStudioManager.acquireStudio(targetId);
        } else {
            console.error("CreativeStudioManager ou sua função acquireStudio não está disponível.");
            UIPages.openInfoModal("Erro Crítico", "A funcionalidade de aquisição de estúdios não pôde ser executada.");
        }
    },

    saveGame: function() {
        const saveData = {
            time: this.time,
            company: this.company,
            logs: this.logs
        };
        localStorage.setItem("comico_save_v2", JSON.stringify(saveData));
        UIPages.openInfoModal("Jogo Salvo", "Seu progresso foi salvo com sucesso!");
        this.log("💾 O jogo foi salvo manualmente.");
    },

    deleteSave: function(force = false) {
        const doDelete = () => {
            localStorage.removeItem("comico_save_v2");
            location.reload();
        };

        if (force) {
            doDelete();
        } else {
            UIPages.openConfirmationModal(
                "Apagar Jogo Salvo",
                "Tem certeza que deseja apagar seu jogo salvo? Esta ação é irreversível e o jogo será reiniciado.",
                doDelete
            );
        }
    },

    applyHack: function() {
        this.company.money += 1000000000;
        let directorEmp = this.company.employees.find(e => e.isDirector);
        if (directorEmp && directorEmp.stats) {
            for (const stat in directorEmp.stats) {
                directorEmp.stats[stat] = 99;
            }
        }
        this.log("🤑 HACK ATIVADO! +R$ 1.000.000,00 e stats do diretor no máximo!");
        UI.refresh();
    },

    loadGame: function() {
        const savedData = localStorage.getItem("comico_save_v2");
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                this.time = parsed.time || this.time;
                this.company = parsed.company || this.company;
                this.logs = parsed.logs || this.logs;

                // --- Migration for weekly training ---
                if (this.time.dayOfWeek === undefined) {
                    this.time.dayOfWeek = 1;
                }

                // --- Augment static data with saved custom data ---
                // This must run before any other logic that uses the catalog.
                if (this.company.customLocations && Array.isArray(this.company.customLocations)) {
                    this.company.customLocations.forEach(customLoc => {
                        // Avoid duplicating if it's somehow already in the static catalog
                        if (!StudioManager.catalog.some(s => s.id === customLoc.id)) {
                            StudioManager.catalog.push(customLoc);
                        }
                    });
                }

                // --- Migration & Data Integrity Checks for loaded save ---
                if (!this.company.studios) this.company.studios = [{ id: "quarto", unlockedFeatures: [] }];
                if (this.company.studios.length > 0 && typeof this.company.studios[0] === 'string') {
                    this.company.studios = this.company.studios.map(studioId => ({ id: studioId, unlockedFeatures: [] }));
                }
                if (this.company.activeStudio === undefined) this.company.activeStudio = "quarto";
                if (this.company.reputation === undefined) this.company.reputation = 0;
                if (this.company.prestige === undefined) this.company.prestige = 0;
                if (this.company.popularity === undefined) this.company.popularity = 5;
                if (this.company.fans === undefined) this.company.fans = 0;
                if (!this.company.candidatesForHire) this.company.candidatesForHire = [];
                if (!this.company.comics) this.company.comics = [];
                if (!this.company.characters) this.company.characters = [];
                if (!this.company.ongoingSeries) this.company.ongoingSeries = [];
                if (!this.company.acquiredStudios) this.company.acquiredStudios = [];
                if (!this.company.creativeStudios) this.company.creativeStudios = [];
                // Migration from marketingCooldown to marketingCampaignsThisMonth
                if (this.company.marketingCooldown !== undefined) {
                    delete this.company.marketingCooldown;
                }
                if (this.company.marketingCampaignsThisMonth === undefined) {
                    this.company.marketingCampaignsThisMonth = [];
                }
                if (!this.company.competitorState) this.company.competitorState = {};
                
                // Migration for ongoingSeries to ensure formatId and new properties
                if (this.company.ongoingSeries && Array.isArray(this.company.ongoingSeries)) {
                    this.company.ongoingSeries.forEach(series => {
                        // Migration from old format system (mensal/semanal) to new one
                        if (series.formatId === 'mensal' || series.formatId === 'semanal' || !series.periodicityId) {
                            if (!series.periodicityId) {
                                series.periodicityId = series.formatId === 'semanal' ? 'weekly' : 'monthly';
                            }
                            series.formatId = 'revista'; // Standardize old formats to 'revista'
                        }

                        if (series.lastCollectedIssue === undefined) series.lastCollectedIssue = 0;
                        if (series.isLate === undefined) series.isLate = false;
                        if (series.lastPublishedDate === undefined) series.lastPublishedDate = { ...this.time };
                    });
                }
                if (!this.company.customLocations) this.company.customLocations = [];
                if (!this.company.personalAssistant) {
                    this.company.personalAssistant = { employeeId: null, isActive: false };
                }
                // Migrate old trainingSlot to new trainingSlots array
                if (this.company.trainingSlot && this.company.trainingSlot.employeeId) {
                    this.company.trainingSlots = [this.company.trainingSlot];
                    delete this.company.trainingSlot; // Remove old property
                } else if (!this.company.trainingSlots) {
                    this.company.trainingSlots = [];
                }
                if (!this.company.logo) {
                    this.company.logo = this.generateLogoUrl(this.company.name, 'publisher');
                }
                if (!this.company.employees) this.company.employees = [];

                // Migration for characters
                if (this.company.characters) {
                    this.company.characters.forEach(char => {
                        if (!char.id) {
                            // Generate a unique ID for characters from older saves
                            char.id = `char_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                        }
                        if (!char.lastUsed) {
                            // For old characters, set their last use to the game's current time
                            // to start the 10-year countdown from now.
                            char.lastUsed = { ...this.time };
                        }
                        if (!char.faceImage) {
                            char.faceImage = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(char.name)}`;
                        }
                        if (!char.sealId) { // Final fallback for any character without a seal
                            char.sealId = 'seal_default';
                        }
                    });
                }

                // Ensure director exists
                let directorEmp = this.company.employees.find(e => e.isDirector);
                if (!directorEmp) {
                    directorEmp = {
                        id: "director_emp",
                        name: this.company.director || "Diretor(a)",
                        role: "Fundador(a)",
                        salary: 0,
                        isDirector: true,
                    };
                    this.company.employees.unshift(directorEmp);
                }

                // Ensure all employees have required fields
                this.company.employees.forEach(emp => {
                    if (emp.isDirector) {
                        if (!emp.faceImage) {
                            emp.faceImage = "https://i.pinimg.com/736x/be/17/10/be1710edaace144c17bdaf6deb2d2cc8.jpg";
                        }
                        emp.name = this.company.director || "Diretor(a)";
                        if (emp.stressEventLevelTriggered === undefined) {
                            emp.stressEventLevelTriggered = 0;
                        }
                        emp.canFire = false;
                        emp.role = "Fundador(a)";
                    } else {
                        if (emp.canFire === undefined) emp.canFire = true;
                    }
                    if (!emp.studioId) emp.studioId = 'unassigned';
                    if (emp.stress === undefined) emp.stress = 0;
                    if (!emp.relationships) emp.relationships = {};
                    if (!emp.traitId) emp.traitId = "neutral";
                    if (emp.monthsOwed === undefined) emp.monthsOwed = 0;
                    if (emp.hasAskedForRaise === undefined) emp.hasAskedForRaise = false;
                    if (emp.onVacation === undefined) emp.onVacation = false;
                    if (emp.vacationMonthsRemaining === undefined) emp.vacationMonthsRemaining = 0;
                    if (emp.vacationRequestCooldown === undefined) emp.vacationRequestCooldown = 0;
                    if (emp.inTraining === undefined) emp.inTraining = false;

                    // Ensure a complete stats object
                    if (!emp.baseStats) {
                        emp.baseStats = emp.stats ? { ...emp.stats } : {};
                    }
                    if (!emp.stats) emp.stats = {};
                    const requiredStats = {
                        creativity: 1, productivity: 1, discipline: 1, leadership: 1,
                        ego: 1, relationship: 1, escrita: 1, desenho: 1, coloracao: 1, fama: 1
                    };

                    for (const stat in requiredStats) {
                        if (emp.baseStats[stat] === undefined) {
                            emp.baseStats[stat] = emp.isDirector ? 1 : Math.floor(Math.random() * 70) + 10;
                        }
                        if (emp.stats[stat] === undefined) {
                            if (emp.isDirector) {
                                emp.stats[stat] = 1;
                            } else {
                                // Give a random value for the missing stat
                                emp.stats[stat] = Math.floor(Math.random() * 30) + 5;
                            }
                        }
                    }
                });

                // Data migration for competitor employees on older saves
                if (this.company.competitorState) {
                    Object.values(this.company.competitorState).forEach(compState => {
                        const compData = (typeof CompaniesDatabase !== 'undefined') ? CompaniesDatabase.getCompanyById(compState.id) : null;
                        if (compState.acquirableStudios && compData && compData.acquirableStudios) {
                            compState.acquirableStudios.forEach(studioState => {
                                const studioData = compData.acquirableStudios.find(s => s.id === studioState.id);
                                // If the studio in the save is missing employees but should have them based on the database
                                if (studioData && studioData.initialEmployeeCount > 0 && (!studioState.employees || studioState.employees.length === 0)) {
                                    if (typeof AIManager !== 'undefined' && AIManager._generateInitialEmployees) {
                                        studioState.employees = AIManager._generateInitialEmployees(studioData.initialEmployeeCount, studioState.id);
                                    }
                                }
                            });
                        }

                        // NEW: Data migration for competitor characters to ensure they have images
                        if (compState.characters && Array.isArray(compState.characters)) {
                            compState.characters.forEach(char => {
                                // If a character is missing a face image but has a name, generate one.
                                if (!char.faceImage && char.name) {
                                    char.faceImage = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(char.name)}`;
                                }
                            });
                        }
                    });
                }

                this.log("📂 Jogo carregado com sucesso.");
            } catch (e) {
                console.error("Erro ao carregar o save:", e);
            }
        }
    }
};

window.addEventListener('DOMContentLoaded', () => {
    // This is the single entry point for the game.
    Game.init();
});