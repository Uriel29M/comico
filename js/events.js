/*
==========================================================
 CÔMICO - EVENT ENGINE v1.0 (Ego Conflicts)
==========================================================
*/

const EventManager = {
    init: function() {
        // Lógica de inicialização, se necessária no futuro.
    },

    checkAndTriggerEvents: function() {
        // Reseta flags mensais
        if (Game.company.investment) {
            Game.company.investment.hasInvestedThisMonth = false;
        }

        // [NOVO] Processa a taxa mensal do assistente no primeiro dia do mês.
        if (Game.time.day === 1 && typeof AssistantManager !== 'undefined') {
            AssistantManager.processMonthlyFee();
        }

        // Processa pagamentos de salário e eventos relacionados no início do ciclo mensal.
        this.processSalaryPayments();

        // Processa o retorno mensal dos investimentos
        if (typeof InvestmentManager !== 'undefined') {
            InvestmentManager.processMonthlyReturn();
        }

        // Diretor Editorial tenta reativar séries pausadas.
        this.autoAssignTeamsByDirector();

        // Cooldown reduction
        // Esta lógica foi movida para cima para garantir que sempre seja executada,
        // mesmo se um evento aleatório abaixo parar a execução da função.
        for (const eventId in Game.company.eventCooldowns) {
            if (Game.company.eventCooldowns[eventId] > 0) {
                Game.company.eventCooldowns[eventId]--;
            }
        }

        // Apenas processa eventos aleatórios se o tempo estiver correndo automaticamente.
        // Eventos determinísticos como salários atrasados (processados acima) ainda ocorrem.
        if (typeof UI !== 'undefined' && UI.playing) {
            // Garante que há pelo menos 2 funcionários para um conflito.
            if (EmployeeManager.getActiveEmployees().length < 2) {
                return;
            }

                // this.checkForSpinoffs(); // [CORREÇÃO] Função não implementada, removida para evitar erro.

            if (!Game.company.eventCooldowns) {
                Game.company.eventCooldowns = {};
            }

            // --- Evento: Conflito de Ego Elevado ---
            const highEgoEmployees = EmployeeManager.getActiveEmployees().filter(emp => emp.stats.ego >= 70);
            if (highEgoEmployees.length >= 2) {
                const triggerChance = highEgoEmployees.length * 3; // 3% de chance por funcionário com ego alto por mês
                if (Math.random() * 100 < triggerChance) {
                    this.triggerHighEgoConflict(highEgoEmployees);
                    return; // Impede que múltiplos eventos ocorram no mesmo mês
                }
            }

            // NEW: Evento de oferta de compra de personagem por concorrente.
            // this.checkForCharacterBuyoutOffer(); // [CORREÇÃO] Função não implementada, removida para evitar erro.
        }

        // --- Evento: Pedido de Férias por Estresse ---
        this.checkForVacationRequests();
    },

    checkForVacationRequests: function() {
        const stressedEmployees = EmployeeManager.getActiveEmployees().filter(emp => 
            !emp.isDirector && 
            !emp.onVacation && 
            !emp.inTraining && 
            (emp.stress || 0) >= 85 && 
            (!emp.vacationRequestCooldown || emp.vacationRequestCooldown <= 0)
        );

        if (stressedEmployees.length === 0) return;

        // To prevent modal spam, only one request per month.
        const employeeToAsk = stressedEmployees[Math.floor(Math.random() * stressedEmployees.length)];
        
        // Chance increases with stress and decreases with discipline
        const discipline = employeeToAsk.stats.discipline || 50;
        const chance = (employeeToAsk.stress - 80) - (discipline / 10); // e.g., 100 stress, 50 discipline -> 20 - 5 = 15% chance

        if (Math.random() * 100 < Math.max(1, chance)) { // Ensure at least 1% chance if conditions are met
            UIPages.openVacationRequestModal(employeeToAsk);
            employeeToAsk.vacationRequestCooldown = 3; // 3 month cooldown before asking again
        }
    },

    checkFounderStress: function(director) {
        if (!director.isDirector) return;

        const stress = director.stress || 0;
        const lastTrigger = director.stressEventLevelTriggered || 0;

        if (stress >= 100) {
            this.triggerFounderBurnout(director);
        } else if (stress >= 95 && lastTrigger < 95) {
            director.stressEventLevelTriggered = 95;
            UIPages.openFounderStressModal(director);
        } else if (stress >= 90 && lastTrigger < 90) {
            director.stressEventLevelTriggered = 90;
            UIPages.openFounderStressModal(director);
        }
    },

    simulateCompetitors: function() {
        if (typeof AIManager === 'undefined' || typeof TrendsManager === 'undefined' || typeof CompaniesDatabase === 'undefined') return;

        // [NOVO] Executa a lógica diária do assistente pessoal, se ativo.
        if (typeof AssistantManager !== 'undefined') {
            AssistantManager.runDailyLogic();
        }

        const allCompetitors = AIManager.getAllCompetitorStates();
        const daysInMonth = Game.getDaysInMonth(Game.time.month, Game.time.year);

        // --- Main Simulation Loop for each Competitor ---
        allCompetitors.forEach(competitorState => {
            // [CORREÇÃO] Garante que a lista de séries do concorrente exista para evitar erros.
            if (!competitorState.ongoingSeries) {
                competitorState.ongoingSeries = [];
            }

            // Reseta a flag de ação diária para evitar spam de logs no mesmo dia.
            competitorState.dailyActionTaken = false;

            const competitorBaseData = CompaniesDatabase.getCompanyById(competitorState.id);
            if (!competitorBaseData) return;

            const acquiredIds = new Set(Game.company.acquiredStudios || []);
            const availableStudios = (competitorState.acquirableStudios || []).filter(studio => !acquiredIds.has(studio.id));

            // --- Monthly Simulation on the competitor's billing day ---
            if (Game.time.day === (competitorState.billingDay || 1)) {
                // 1. Economic Simulation (Monthly Expenses)
                let totalUpkeep = 0;
                let totalSalaries = 0;
                availableStudios.forEach(studio => {
                    totalUpkeep += studio.location.upkeep || 0;
                    if (studio.employees) {
                        totalSalaries += studio.employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);
                    }
                });
                const totalExpenses = totalUpkeep + totalSalaries;
                competitorState.cash -= totalExpenses;
                if (totalExpenses > 0) {
                    Game.log(`- 💸 A concorrente ${competitorState.name} teve despesas de R$ ${totalExpenses.toLocaleString('pt-BR')} (salários e manutenção).`);
                }

                // 2. Series Simulation (Income & Logic)
                CompetitorSeriesManager.simulateSeries(competitorState, competitorBaseData, availableStudios);
                // 3. Bankruptcy Check (monthly)
                this.checkCompetitorBankruptcy(competitorState);
            }

            // --- Daily Actions ---

            // 1. Staff Management (Hiring/Firing)
            this.manageCompetitorStaff(competitorState, availableStudios, daysInMonth);

            // 2. Competitor Interactions (Acquisitions/Poaching)
            this.simulateCompetitorInteractions(competitorState, allCompetitors, daysInMonth);

            // 3. Studio Closure Check
            this.checkForStudioClosure(competitorState, availableStudios, daysInMonth);

            // 4. Expansion Simulation (Studio Creation)
            const prestigeThreshold = 70;
            const cashThreshold = 400000;
            const monthlyExpansionChance = 0.05; // 5% per month
            const dailyExpansionChance = 1 - Math.pow(1 - monthlyExpansionChance, 1 / daysInMonth);

            if (competitorState.prestige > prestigeThreshold && competitorState.cash > cashThreshold && Math.random() < dailyExpansionChance) {
                
                const creationCost = 150000; // Flat cost to create a new studio infrastructure
                if (competitorState.cash > cashThreshold + creationCost) {
                    
                    const newId = `ai_created_studio_${competitorState.id}_${Date.now()}`;
                    // [CORREÇÃO] AIStudioNamesDatabase não existe. Usando um fallback com NamesDatabase.
                    const newStudioName = `${NamesDatabase.lastNames[Math.floor(Math.random() * NamesDatabase.lastNames.length)]} Studios`;

                    const initialEmployees = Math.floor(Math.random() * 3) + 3; // 3-5 employees
                    
                    const newLocation = {
                        id: `location_ai_${newId}`, name: `Sede ${newStudioName}`,
                        description: "Uma nova instalação fundada para expandir as operações da editora.",
                        cost: 0, upkeep: Math.floor(Math.random() * 1500) + 1000,
                        capacity: Math.floor(Math.random() * 10) + 10, bonus: 1.0 + (Math.random() * 0.1),
                        prestige: Math.floor(Math.random() * 10) + 5
                    };

                    const existingSpecs = new Set(availableStudios.map(s => s.studio.specializationId));
                    let potentialSpecs = StudioSpecializations.list.filter(spec => !existingSpecs.has(spec.id) && spec.id !== 'none');
                    if (potentialSpecs.length === 0) potentialSpecs = StudioSpecializations.list.filter(spec => spec.id !== 'none');
                    const newSpecialization = potentialSpecs[Math.floor(Math.random() * potentialSpecs.length)];
                    const newCulture = StudioCultures.list[Math.floor(Math.random() * StudioCultures.list.length)];

                    const newStudio = {
                        id: newId, name: newStudioName, logo: Game.generateLogoUrl(newStudioName, 'studio'),
                        description: "Um novo estúdio fundado para expandir as operações da editora.",
                        cost: Math.floor(Math.random() * 200000) + 150000, initialEmployeeCount: initialEmployees,
                        employees: AIManager._generateInitialEmployees(initialEmployees, newId), location: newLocation,
                        studio: { name: newStudioName, cash: 50000, specializationId: newSpecialization.id, cultureId: newCulture.id },
                        createdByAI: true
                    };

                    competitorState.cash -= (creationCost + newStudio.studio.cash);
                    competitorState.acquirableStudios.push(newStudio);
                    Game.log(`- 📈 A concorrente ${competitorState.name} expandiu suas operações e fundou um novo estúdio: "${newStudioName}"!`);
                }
            }
        });

        // --- Post-Simulation Updates (Prestige & Market Share) - Staggered Daily ---
        const competitorsPerDay = Math.ceil(allCompetitors.length / daysInMonth);
        const startIndex = (Game.time.day - 1) * competitorsPerDay;
        const endIndex = startIndex + competitorsPerDay;

        // Update prestige for today's chunk of competitors
        for (let i = startIndex; i < endIndex && i < allCompetitors.length; i++) {
            const competitorState = allCompetitors[i];
            const oldPrestige = competitorState.prestige;
            const calculatedPrestige = this._calculateCompetitorPrestige(competitorState);
            const newPrestige = Math.min(99, Math.max(0, Math.floor(oldPrestige * 0.95 + calculatedPrestige * 0.05)));
            
            if (newPrestige !== oldPrestige) {
                const prestigeChange = newPrestige - oldPrestige;
                Game.log(`- ⭐ O prestígio da ${competitorState.name} mudou de ${oldPrestige} para ${newPrestige} (${prestigeChange > 0 ? '+' : ''}${prestigeChange}).`);
            }
            competitorState.prestige = newPrestige;
        }

        // Recalculate and smooth market share for ALL competitors daily, based on the latest prestige values.
        const playerEntity = { id: 'player', prestige: Game.company.prestige, marketShare: (Game.company.marketShare || (100 / (allCompetitors.length + 1))) };
        const allEntities = [...allCompetitors, playerEntity];
        const totalPrestige = allEntities.reduce((sum, entity) => sum + (entity.prestige || 0), 0);

        if (totalPrestige > 0) {
            const dailySmoothingFactor = 0.01; // Daily smoothing factor (monthly was 0.05)

            allCompetitors.forEach(competitorState => {
                const targetMarketShare = (competitorState.prestige / totalPrestige) * 100;
                competitorState.marketShare = (competitorState.marketShare || 0) * (1 - dailySmoothingFactor) + targetMarketShare * dailySmoothingFactor;
            });

            if (!Game.company.marketShare) { Game.company.marketShare = 100 / (allCompetitors.length + 1); }
            const targetPlayerShare = (Game.company.prestige / totalPrestige) * 100;
            Game.company.marketShare = Game.company.marketShare * (1 - dailySmoothingFactor) + targetPlayerShare * dailySmoothingFactor;
        }

        // Normalize all market shares to sum to 100 at the end of each day.
        this.normalizeMarketShares();
    },

    manageCompetitorStaff: function(competitorState, availableStudios, daysInMonth) {
        if (!AIManager) return;
        const prestige = competitorState.prestige || 0;
        const cash = competitorState.cash || 0;

        // --- Firing Logic ---
        // If cash is negative, there's a chance to fire someone.
        if (cash < 0) {
            const monthlyFireChance = 0.15 + Math.abs(cash) / 400000; // Chance increases as debt grows
            const dailyFireChance = 1 - Math.pow(1 - Math.min(0.99, monthlyFireChance), 1 / daysInMonth);
            if (Math.random() < dailyFireChance) {
                let employeeToFire = null;
                let studioOfEmployee = null;
                let maxSalary = -1;

                // Find the most expensive, non-essential employee to fire.
                availableStudios.forEach(studio => {
                    if (!studio.employees || studio.employees.length <= 2) return; // Don't fire from tiny studios

                    studio.employees.forEach(emp => {
                        if (emp.salary > maxSalary) {
                            maxSalary = emp.salary;
                            employeeToFire = emp;
                            studioOfEmployee = studio;
                        }
                    });
                });

                if (employeeToFire && studioOfEmployee) {
                    const empIndex = studioOfEmployee.employees.findIndex(e => e.id === employeeToFire.id);
                    if (empIndex > -1) {
                        studioOfEmployee.employees.splice(empIndex, 1);
                        Game.log(`- 📉 Por dificuldades financeiras, a concorrente ${competitorState.name} demitiu ${employeeToFire.name}.`);
                        return; // Only one major staff action per month
                    }
                }
            }
        }

        // --- Hiring Logic ---
        // If cash is good, consider hiring.
        const cashThresholdForHiring = 80000 + (prestige * 1200);
        if (cash > cashThresholdForHiring && availableStudios.length > 0) {
            const monthlyHireChance = 0.1 + (prestige / 400); // Up to 35% chance at 100 prestige
            const dailyHireChance = 1 - Math.pow(1 - Math.min(0.99, monthlyHireChance), 1 / daysInMonth);
            if (Math.random() < dailyHireChance) {
                // Find a studio with capacity
                const studioToHireFor = availableStudios.find(studio => {
                    const currentStaff = (studio.employees || []).length;
                    const capacity = studio.location ? (studio.location.capacity || 10) : 10;
                    return currentStaff < capacity;
                });

                if (studioToHireFor) {
                    const newEmployee = AIManager._generateInitialEmployees(1, studioToHireFor.id)[0];
                    if (!studioToHireFor.employees) {
                        studioToHireFor.employees = [];
                    }
                    studioToHireFor.employees.push(newEmployee);
                    competitorState.cash -= newEmployee.salary; // Pay first salary
                    Game.log(`- 📈 A concorrente ${competitorState.name} contratou um(a) novo(a) ${newEmployee.role}, ${newEmployee.name}, para o estúdio "${studioToHireFor.name}".`);
                    return; // Only one major staff action per month
                }
            }
        }
    },

    checkCompetitorBankruptcy: function(competitorState) {
        const bankruptcyThreshold = -250000;
        if (competitorState.cash < bankruptcyThreshold) {
            competitorState.monthsInDebt = (competitorState.monthsInDebt || 0) + 1;
        } else {
            competitorState.monthsInDebt = 0;
        }

        if (competitorState.monthsInDebt >= 4) { // 4 months in deep debt
            Game.log(`- 💥 FALÊNCIA! A concorrente ${competitorState.name} não conseguiu se recuperar e fechou as portas! Seus estúdios agora são independentes.`);
            
            // AIManager handles the logic of converting studios and removing the competitor
            if (typeof AIManager !== 'undefined' && AIManager.handleCompetitorBankruptcy) {
                AIManager.handleCompetitorBankruptcy(competitorState.id);
            }
            
            // Re-normalize market shares after removal
            this.normalizeMarketShares();
        }
    },

    simulateCompetitorInteractions: function(competitorState, allCompetitors, daysInMonth) {
        // Only one major interaction attempt per day to avoid log spam
        if (competitorState.dailyActionTaken) return;

        const actionType = Math.random();

        if (actionType < 0.5) { // 50% chance to try acquiring
            this.simulateCompetitorAcquisitions(competitorState, daysInMonth);
        } else { // 50% chance to try poaching
            this.simulateCompetitorPoaching(competitorState, allCompetitors, daysInMonth);
        }
    },

    simulateCompetitorAcquisitions: function(competitorState, daysInMonth) {
        if (typeof AcquisitionTargets === 'undefined' || !AcquisitionTargets.list) return;

        const prestigeThreshold = 65;
        const cashThreshold = 500000;
        const monthlyAcquisitionChance = 0.03; // 3% chance per month if conditions are met
        const dailyAcquisitionChance = 1 - Math.pow(1 - monthlyAcquisitionChance, 1 / daysInMonth);

        if (competitorState.prestige > prestigeThreshold && competitorState.cash > cashThreshold && Math.random() < dailyAcquisitionChance) {
            
            // Mark that an action was taken today to prevent other major interactions
            competitorState.dailyActionTaken = true;

            const affordableTargets = AcquisitionTargets.list.filter(target => {
                const isAcquiredByPlayer = (Game.company.acquiredStudios || []).includes(target.id);
                return !isAcquiredByPlayer && competitorState.cash > (cashThreshold + target.cost);
            });

            if (affordableTargets.length > 0) {
                const targetToAcquire = affordableTargets[Math.floor(Math.random() * affordableTargets.length)];

                competitorState.cash -= targetToAcquire.cost;
                
                const newStudio = {
                    ...JSON.parse(JSON.stringify(targetToAcquire)), // Deep copy
                    createdByAI: false,
                    acquiredByAI: true
                };
                // IPs and series are not automatically transferred in AI acquisitions
                delete newStudio.series;
                delete newStudio.characters;

                newStudio.employees.forEach(emp => emp.studioId = newStudio.id);

                competitorState.acquirableStudios.push(newStudio);

                const targetIndex = AcquisitionTargets.list.findIndex(t => t.id === targetToAcquire.id);
                if (targetIndex > -1) {
                    AcquisitionTargets.list.splice(targetIndex, 1);
                }

                Game.log(`- 🤝 Aquisição! A concorrente ${competitorState.name} adquiriu o estúdio independente "${targetToAcquire.name}"!`);
            }
        }
    },

    simulateCompetitorPoaching: function(poacherState, allCompetitors, daysInMonth) {
        const prestigeThreshold = 75;
        const cashThreshold = 600000;
        const monthlyPoachChance = 0.02; // 2% chance
        const dailyPoachChance = 1 - Math.pow(1 - monthlyPoachChance, 1 / daysInMonth);

        if (poacherState.prestige > prestigeThreshold && poacherState.cash > cashThreshold && Math.random() < dailyPoachChance) {
            
            // Mark that an action was taken today to prevent other major interactions
            poacherState.dailyActionTaken = true;

            const potentialTargets = allCompetitors.filter(c => c.id !== poacherState.id);
            if (potentialTargets.length === 0) return;

            const targetCompetitor = potentialTargets[Math.floor(Math.random() * potentialTargets.length)];

            let bestEmployee = null, bestEmployeeStudio = null, maxFame = -1;
            (targetCompetitor.acquirableStudios || []).forEach(studio => {
                (studio.employees || []).forEach(emp => {
                    if ((emp.stats.fama || 0) > maxFame) {
                        maxFame = emp.stats.fama;
                        bestEmployee = emp;
                        bestEmployeeStudio = studio;
                    }
                });
            });

            if (bestEmployee && maxFame > 30) { // Only poach somewhat famous employees
                const poachCost = (bestEmployee.salary * 24) + (maxFame * 500);
                if (poacherState.cash < (cashThreshold + poachCost)) return;

                let successChance = 20 + (poacherState.prestige - targetCompetitor.prestige) - (bestEmployee.stats.ego / 5);
                successChance = Math.max(5, Math.min(90, successChance));

                if (Math.random() * 100 < successChance) {
                    poacherState.cash -= poachCost; // Signing bonus
                    const empIndex = bestEmployeeStudio.employees.findIndex(e => e.id === bestEmployee.id);
                    if (empIndex > -1) {
                        const [poachedEmployee] = bestEmployeeStudio.employees.splice(empIndex, 1);
                        const studioToJoin = poacherState.acquirableStudios.find(s => (s.employees || []).length < (s.location.capacity || 10));
                        if (studioToJoin) {
                            poachedEmployee.studioId = studioToJoin.id;
                            if (!studioToJoin.employees) studioToJoin.employees = [];
                            studioToJoin.employees.push(poachedEmployee);
                            Game.log(`- 💼 Transferência! A concorrente ${poacherState.name} contratou ${poachedEmployee.name}, uma estrela da ${targetCompetitor.name}!`);
                        } else {
                            bestEmployeeStudio.employees.push(poachedEmployee); // Return if no space
                        }
                    }
                }
            }
        }
    },

    checkForStudioClosure: function(competitorState, availableStudios, daysInMonth) {
        // A company won't close its last studio.
        if (availableStudios.length <= 1) return;
    
        // The more financial trouble, the higher the chance of considering a closure.
        const monthlyBaseChance = 0.01; // 1% base chance per month
        const financialPressure = competitorState.cash < 0 ? Math.abs(competitorState.cash) / 500000 : 0;
        const monthlyConsiderationChance = Math.min(0.99, monthlyBaseChance + financialPressure);
        const dailyConsiderationChance = 1 - Math.pow(1 - monthlyConsiderationChance, 1 / daysInMonth);
    
        if (Math.random() >= dailyConsiderationChance) return;
    
        // If we are considering a closure, find the worst-performing studio.
        let worstStudio = null;
        let worstScore = Infinity;
    
        availableStudios.forEach(studio => {
            const seriesFromStudio = (competitorState.ongoingSeries || []).filter(s => s.studioId === studio.id);
            
            // Score calculation: Lower is worse.
            // High upkeep is bad. High salaries are bad.
            const upkeep = studio.location.upkeep || 0;
            const salaries = (studio.employees || []).reduce((sum, emp) => sum + (emp.salary || 0), 0);
            const costScore = upkeep + salaries;
    
            // Low series count is bad. Low popularity of series is bad.
            const seriesCount = seriesFromStudio.length;
            const avgPopularity = seriesFromStudio.length > 0 
                ? seriesFromStudio.reduce((sum, s) => sum + (s.popularity || 0), 0) / seriesFromStudio.length
                : 0;
            
            // A studio with 0 series is a prime target.
            const productivityScore = (seriesCount * 1000) + (avgPopularity * 100);
    
            // Final score: costs vs productivity.
            const finalScore = productivityScore - costScore;
    
            if (finalScore < worstScore) {
                worstScore = finalScore;
                worstStudio = studio;
            }
        });
    
        if (worstStudio) {
            // Now, there's a final chance to actually close the worst studio.
            // A very poorly performing studio (negative score) is almost certain to be closed.
            const closureChance = 0.5 - (worstScore / 50000); // Increases chance as score gets more negative.
            
            if (Math.random() < Math.min(0.95, Math.max(0.1, closureChance))) {
                this.executeStudioClosure(competitorState, worstStudio.id);
            }
        }
    },

    executeStudioClosure: function(competitorState, studioIdToClose) {
        const studioIndex = competitorState.acquirableStudios.findIndex(s => s.id === studioIdToClose);
        if (studioIndex === -1) return;
    
        const [closedStudio] = competitorState.acquirableStudios.splice(studioIndex, 1);
        Game.log(`- 📉 Reestruturação! A concorrente ${competitorState.name} fechou o estúdio "${closedStudio.name}" para cortar custos.`);
    
        // Cancel all series from this studio.
        const cancelledSeriesNames = [];
        competitorState.ongoingSeries = (competitorState.ongoingSeries || []).filter(series => {
            if (series.studioId === studioIdToClose) {
                cancelledSeriesNames.push(series.baseTitle);
                return false;
            }
            return true;
        });
        if (cancelledSeriesNames.length > 0) {
            Game.log(`- Como resultado, a(s) série(s) ${cancelledSeriesNames.join(', ')} foram canceladas.`);
        }
    
        // Reassign IPs to another random studio.
        const remainingStudios = competitorState.acquirableStudios;
        if (remainingStudios.length > 0) {
            const newOwnerStudio = remainingStudios[Math.floor(Math.random() * remainingStudios.length)];
            (competitorState.seals || []).forEach(seal => {
                if (seal.ownerId === studioIdToClose) {
                    seal.ownerId = newOwnerStudio.id;
                }
            });
            Game.log(`- Os selos e personagens do estúdio fechado foram transferidos para "${newOwnerStudio.name}".`);
        }
    },

    autoAssignTeamsByDirector: function() {
        const marketDirector = EmployeeManager.getManagementRole('market_director');
        // Só roda se o Diretor Editorial existir.
        if (!marketDirector) {
            return;
        }

        const pausedSeries = Game.company.ongoingSeries.filter(s => s.status === 'paused' && !s.isOutsourced);
        if (pausedSeries.length === 0) {
            return;
        }

        Game.log(`📈 O Diretor Editorial (${marketDirector.name}) está reorganizando as equipes das séries pausadas...`);

        pausedSeries.forEach(series => {
            const studioId = series.studioId;
            if (!studioId || studioId === 'unassigned') {
                return; // Não pode auto-alocar para funcionários não alocados.
            }

            const studio = CreativeStudioManager.getStudioById(studioId);
            if (!studio || !studio.leaderId) {
                return; // Estúdio ou seu líder não existe.
            }
            
            const newTeam = CreativeStudioManager.getAutoAssignedTeam(studioId);

            if (newTeam && newTeam.writerId && newTeam.artistId && newTeam.editorId && newTeam.coverArtistId && newTeam.inkerId) {
                ComicsManager.changeSeriesTeamAndStudio(
                    series.id, studioId, newTeam.writerId, newTeam.artistId, newTeam.editorId,
                    newTeam.coverArtistId, newTeam.coloristId, newTeam.inkerId
                );
                Game.log(`🔄 Por decisão do Diretor Editorial, uma nova equipe foi montada para "${series.baseTitle}" no estúdio "${studio.name}".`);
            } else {
                Game.log(`🚫 O Diretor Editorial tentou, mas não conseguiu formar uma equipe completa para "${series.baseTitle}" no estúdio "${studio.name}".`);
            }
        });
    },

    _calculateCompetitorPrestige: function(competitorState) {
        const competitorBaseData = CompaniesDatabase.getCompanyById(competitorState.id);
        if (!competitorBaseData) return 0;

        const acquiredIds = new Set(Game.company.acquiredStudios || []);
        const availableStudios = (competitorState.acquirableStudios || []).filter(studio => !acquiredIds.has(studio.id));

        // 1. IP Strength (0-99)
        let ipScore = 0;
        if (competitorState.characters && competitorState.characters.length > 0) {
            const topCharacters = [...competitorState.characters]
                .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
                .slice(0, 5);
            const totalPopularity = topCharacters.reduce((sum, char) => sum + (char.popularity || 0), 0);
            ipScore = topCharacters.length > 0 ? totalPopularity / topCharacters.length : 0;
        }

        // 2. Publication Quality (0-99)
        let publicationScore = 0;
        if (competitorState.ongoingSeries && competitorState.ongoingSeries.length > 0) {
            const topSeries = [...competitorState.ongoingSeries]
                .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
                .slice(0, 5);
            
            if (topSeries.length > 0) {
                const totalQuality = topSeries.reduce((sum, series) => {
                    return sum + (series.lastIssue ? series.lastIssue.quality : 0);
                }, 0);
                publicationScore = totalQuality / topSeries.length;
            }
        }

        // 3. Structure Score (0-99)
        const maxStudios = 5;
        const structureScore = Math.min(99, (availableStudios.length / maxStudios) * 99);

        // 4. Brand Power (0-99)
        const brandScore = Math.min(99, (competitorState.marketShare / 25) * 99);

        return (ipScore + publicationScore + structureScore + brandScore) / 4;
    },

    processIncentiveApplications: function() {
        if (!Game.company.ongoingSeries) return;

        Game.company.ongoingSeries.forEach(series => {
            if (series.incentiveId && !series.incentiveProcessed) {
                const incentive = IncentivesDatabase.getById(series.incentiveId);
                if (!incentive) return;

                // A chance de aprovação agora é baseada no prestígio da empresa.
                const approvalChance = incentive.baseChance + (Game.company.prestige / 4);

                if (Math.random() * 100 < approvalChance) {
                    Game.company.money += incentive.reward;
                    series.incentiveProcessed = true; // Mark as processed
                    Game.log(`⭐ SUCESSO! Sua série "${series.baseTitle}" foi aprovada no programa de incentivo "${incentive.name}" e recebeu um aporte de R$ ${incentive.reward.toLocaleString('pt-BR')}!`);
                    UI.refresh();
                }
            }
        });
    },

    processSalaryPayments: function() {
        // 1. Increment debt for all employees
        Game.company.employees.forEach(emp => {
            if (!emp.isFreelancer && emp.salary > 0) {
                emp.monthsOwed = (emp.monthsOwed || 0) + 1;
            }
        });

        // 2. Pay unassigned employees (if auto-pay is on)
        const financialDirector = EmployeeManager.getManagementRole('financial_director');
        if (Game.company.autoPayUnassignedSalaries && financialDirector) {
            const autoPayFee = 500;
            if (Game.company.money >= autoPayFee) {
                Game.company.money -= autoPayFee;
                let salariesPaid = 0;

                while (financialDirector.monthsOwed > 0 && Game.company.money >= financialDirector.salary) {
                    Game.company.money -= financialDirector.salary;
                    financialDirector.monthsOwed--;
                    salariesPaid++;
                }

                const unassigned = CreativeStudioManager.getUnassignedEmployees().filter(e => !e.isDirector && e.id !== financialDirector.id);
                unassigned.forEach(emp => {
                    while (emp.monthsOwed > 0 && Game.company.money >= emp.salary) {
                        Game.company.money -= emp.salary;
                        emp.monthsOwed--;
                        salariesPaid++;
                    }
                });

                if (salariesPaid > 0) {
                    const stressGain = Math.floor(salariesPaid / 2);
                    if (stressGain > 0) {
                        financialDirector.stress = Math.min(100, (financialDirector.stress || 0) + stressGain);
                        Game.log(`- ${financialDirector.name} pagou ${salariesPaid} salário(s) automaticamente. Seu estresse aumentou.`);
                    }
                }
            } else {
                Game.log(`🚫 A taxa de R$ ${autoPayFee} para pagamento automático não pôde ser paga. O serviço não foi executado.`);
            }
        }

        // 3. Process studio payments
        Game.company.creativeStudios.forEach(studio => {
            const members = CreativeStudioManager.getEmployeesForStudio(studio.id);
            if (members.length === 0) return;

            const totalPayroll = members.reduce((sum, emp) => sum + (emp.salary || 0), 0);

            if (studio.cash < totalPayroll) {
                const shortfall = totalPayroll - studio.cash;

                if (Game.company.autoPayUnassignedSalaries && financialDirector) {
                    if (Game.company.money >= shortfall) {
                        Game.company.money -= shortfall;
                        studio.cash += shortfall;
                        Game.log(`💸 O Diretor Financeiro transferiu automaticamente R$ ${shortfall.toLocaleString('pt-BR')} para o estúdio "${studio.name}" para cobrir a folha de pagamento.`);
                        this.payStudioSalaries(studio);
                    } else {
                        Game.log(`🚫 O Diretor Financeiro tentou socorrer o estúdio "${studio.name}", mas a editora não tem caixa suficiente. Os salários não foram pagos.`);
                    }
                } else {
                    this.triggerStudioBailoutRequest(studio, shortfall);
                }
            } else {
                this.payStudioSalaries(studio);
            }
        });

        // 4. After all payment attempts, trigger events for anyone still unpaid
        [...Game.company.employees].forEach(emp => {
            if (emp.monthsOwed > 0 && !emp.isDirector && !emp.isFreelancer) {
                if (!emp.salaryEventCooldown || emp.salaryEventCooldown <= 0) {
                    if (emp.monthsOwed === 2) {
                        this.triggerUnpaidSalaryEvent(emp);
                        emp.salaryEventCooldown = 2;
                    }
                }
            }
            if (emp.salaryEventCooldown > 0) {
                emp.salaryEventCooldown--;
            }
        });
    },

    payStudioSalaries: function(studio) {
        const members = CreativeStudioManager.getEmployeesForStudio(studio.id);
        let salariesPaidCount = 0;
        let totalPaidAmount = 0;

        members.forEach(emp => {
            if (!emp || !emp.salary || emp.salary <= 0) return;

            while (emp.monthsOwed > 0 && parseFloat(studio.cash) >= parseFloat(emp.salary)) {
                studio.cash -= parseFloat(emp.salary);
                emp.monthsOwed--;
                salariesPaidCount++;
                totalPaidAmount += parseFloat(emp.salary);
            }
        });

        if (salariesPaidCount > 0) {
            Game.log(`💸 O estúdio "${studio.name}" pagou ${salariesPaidCount} salário(s), totalizando R$ ${totalPaidAmount.toLocaleString('pt-BR')}.`);
        }
    },

    triggerStudioBailoutRequest: function(studio, shortfall) {
        // This will just open the modal. The modal's buttons will handle the logic.
        UIPages.openStudioBailoutModal(studio, shortfall);
    },

    triggerUnpaidSalaryEvent: function(employee) {
        Game.log(`💢 O salário de ${employee.name} está atrasado há ${employee.monthsOwed} mes(es)!`);

        const debt = employee.salary * employee.monthsOwed;
        const isUnassigned = employee.studioId === 'unassigned';

        let choicesHtml = '';
        if (isUnassigned) {
            choicesHtml = `
                <button class="modal-choice-button" id="choice-pay-debt">1. Pagar dívida (R$ ${debt.toLocaleString('pt-BR')}).</button>
                <button class="modal-choice-button" id="choice-fire">2. Demitir funcionário.</button>
            `;
        } else {
            choicesHtml = `
                <button class="modal-choice-button" id="choice-unassign-pay">1. Pagar dívida com caixa da editora e desalocar (R$ ${debt.toLocaleString('pt-BR')}).</button>
                <button class="modal-choice-button" id="choice-transfer-pay">2. Mover para outro estúdio (que pagará a dívida).</button>
                <button class="modal-choice-button" id="choice-fire">3. Demitir funcionário.</button>
            `;
        }

        const title = "💸 Salário Atrasado!";
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p><b>${employee.name}</b> (${UIPages.getEmployeeTitle(employee)}) está extremamente insatisfeito(a) com o atraso de <b>${employee.monthsOwed} mes(es)</b> no salário.</p>
                <p>A dívida atual é de <b>R$ ${debt.toLocaleString('pt-BR')}</b>. Se nada for feito, a produtividade e o moral da equipe serão severamente afetados, e o funcionário pode pedir demissão.</p>
                <p>Como proceder?</p>
                ${choicesHtml}
            </div>
        `;

        const modalElement = UI.openModal(title, html);

        modalElement.addEventListener('click', (event) => {
            const targetId = event.target.id;
            const empIndex = Game.company.employees.findIndex(e => e.id === employee.id);

            if (targetId === "choice-pay-debt") { // Apenas para não alocados
                if (Game.company.money >= debt) {
                    Game.company.money -= debt; employee.monthsOwed = 0;
                    Game.log(`💸 Você pagou a dívida de ${employee.name}.`);
                    UI.closeModal(); UI.refresh();
                } else { UIPages.openInfoModal("Dinheiro Insuficiente", "A editora não possui caixa suficiente para pagar esta dívida."); }
            } else if (targetId === "choice-unassign-pay") { // Apenas para funcionários de estúdio
                if (Game.company.money >= debt) {
                    Game.company.money -= debt; employee.monthsOwed = 0;
                    CreativeStudioManager.assignEmployee(employee.id, 'unassigned');
                    Game.log(`💸 Você pagou a dívida de ${employee.name} e o moveu para os não alocados.`);
                    UI.closeModal(); UI.refresh();
                } else { UIPages.openInfoModal("Dinheiro Insuficiente", "A editora não possui caixa suficiente para pagar esta dívida."); }
            } else if (targetId === "choice-transfer-pay") { // Apenas para funcionários de estúdio
                UI.closeModal();
                UIPages.openStudioTransferAndPayModal(employee);
            } else if (targetId === "choice-fire") {
                if (empIndex > -1) {
                    Game.log(`🚫 Você demitiu ${employee.name} por justa causa devido aos problemas de pagamento.`);
                    EmployeeManager.fireEmployee(empIndex);
                }
                UI.closeModal(); UI.refresh();
            }
        }, { once: true });
    },

    triggerHighEgoConflict: function(candidates) {
        // Escolhe dois funcionários diferentes da lista de candidatos
        let emp1 = candidates[Math.floor(Math.random() * candidates.length)];
        let emp2 = candidates[Math.floor(Math.random() * candidates.length)];
        while (emp1.id === emp2.id) {
            emp2 = candidates[Math.floor(Math.random() * candidates.length)];
        }

        Game.log(`💢 Um conflito está se formando entre ${emp1.name} e ${emp2.name}.`);

        const director = Game.company.employees.find(e => e.isDirector);

        const title = "🔥 Conflito Interno!";
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>Sua equipe informa que <b>${emp1.name}</b> e <b>${emp2.name}</b> tiveram uma discussão acalorada sobre a direção criativa de um projeto. O clima no estúdio está pesado.</p>
                <p>Como você, Diretor(a), irá lidar com isso?</p>
                
                <button class="modal-choice-button" id="choice-mediate">1. Mediar a briga pessoalmente (Teste de Relacionamento).</button>
                <button class="modal-choice-button" id="choice-ignore">2. Deixar que eles se resolvam sozinhos.</button>
                <button class="modal-choice-button" id="choice-threaten">3. Ameaçar demitir os dois se não pararem (Teste de Disciplina).</button>
            </div>
        `;

        // Abre o modal e obtém uma referência ao seu container.
        // Assumindo que UI.openModal retorna o elemento do modal. Se não, esta parte pode precisar de ajuste.
        const modalElement = UI.openModal(title, html);

        // Adiciona um único ouvinte de evento ao container do modal
        modalElement.addEventListener('click', function(event) {
            const targetId = event.target.id;

            if (targetId === "choice-mediate") {
                const successChance = director.stats.relationship / 99; // Chance from 0 to 1
                if (Math.random() < successChance) {
                    Game.log(`🤝 Sua intervenção foi um sucesso! Você acalmou os ânimos de ${emp1.name} e ${emp2.name}.`);
                    // Pequeno bônus de reputação ou popularidade poderia ser adicionado aqui no futuro.
                } else {
                    Game.log(`😠 Sua tentativa de mediação falhou. ${emp1.name} e ${emp2.name} parecem ainda mais irritados.`);
                }
                UI.closeModal();
                UI.refresh();
            }

            if (targetId === "choice-ignore") {
                if (Math.random() > 0.6) { // 40% de chance de se resolverem
                    Game.log(`😌 Para sua surpresa, ${emp1.name} e ${emp2.name} se desculparam e voltaram ao trabalho.`);
                } else {
                    Game.log(`😤 O conflito entre ${emp1.name} e ${emp2.name} piorou. Uma rivalidade nasceu, afetando a colaboração.`);
                    RelationshipManager.changeRelationship(emp1.id, emp2.id, -25); // Major relationship drop
                }
                UI.closeModal();
                UI.refresh();
            }

            if (targetId === "choice-threaten") {
                const avgDiscipline = (emp1.stats.discipline + emp2.stats.discipline) / 2;
                const successChance = avgDiscipline;
                if (Math.random() * 100 < successChance) {
                    Game.log(` disciplined! Sua mão de ferro funcionou. ${emp1.name} e ${emp2.name} voltaram à linha.`);
                    emp1.stats.ego = Math.max(1, emp1.stats.ego - 1);
                    emp2.stats.ego = Math.max(1, emp2.stats.ego - 1);
                } else {
                    Game.log(`🔥 Sua ameaça foi a gota d'água. ${emp1.name} ficou furioso(a) com a abordagem e pediu demissão!`);
                    const empIndex = Game.company.employees.findIndex(e => e.id === emp1.id);
                    if (empIndex > -1 && !Game.company.employees[empIndex].isDirector) {
                        Game.company.employees.splice(empIndex, 1);
                    }
                }
                UI.closeModal();
                UI.refresh();
            }
        }, { once: true });
    },

    triggerFounderBurnout: function(director) {
        Game.isOver = true;
        const title = "💔 Fim de Jogo: Burnout";
        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p>Após meses de estresse implacável, a pressão se tornou insuportável. <b>${director.name}</b> sofreu um ataque cardíaco fulminante devido ao esgotamento.</p>
                <p>A editora, sem sua liderança visionária, não conseguiu se sustentar e fechou as portas.</p>
                <p>Gerenciar a saúde mental é tão crucial quanto gerenciar as finanças. Lembre-se disso em sua próxima jornada.</p>
                <div style="text-align: center; margin-top: 15px;">
                    <button id="btnRestartGame" style="padding: 10px 20px; background-color: #f75a68; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">Reiniciar Jogo</button>
                </div>
            </div>
        `;

        if (typeof UI !== 'undefined') {
            if (UI.playing) UI.togglePlay(); // Pausa o jogo

            // Usa o pop-up de prioridade, que não tem botão de fechar e força uma ação.
            const modalElement = UI.openPriorityPopup(title, html);
            if (modalElement) {
                modalElement.querySelector('#btnRestartGame').onclick = () => {
                    Game.deleteSave(true); // Força o reinício do jogo sem pedir confirmação.
                };
            }
        }
    },

    hostFanEvent: function() {
        if (Game.company.eventCooldowns.fanEvent > 0) {
            UIPages.openInfoModal("Aguarde", `Você precisa esperar mais ${Game.company.eventCooldowns.fanEvent} mese(s) para realizar outro evento com fãs.`);
            return false;
        }

        const cost = 15000;
        if (Game.company.money < cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${cost.toLocaleString('pt-BR')} para realizar um evento com fãs.`);
            return false;
        }

        Game.company.money -= cost;
        const fansGain = 5000;

        Game.company.fans += fansGain;
        Game.company.eventCooldowns.fanEvent = 6; // 6 meses de cooldown

        Game.log(`🎉 Você realizou um evento com fãs no auditório! A reputação da sua editora cresceu e você ganhou +${fansGain.toLocaleString('pt-BR')} fãs.`);
        UI.refresh();
        return true;
    },

    recordPodcast: function(seriesId) {
        if (Game.company.eventCooldowns.podcast > 0) {
            UIPages.openInfoModal("Aguarde", `Você precisa esperar mais ${Game.company.eventCooldowns.podcast} mese(s) para gravar outro podcast.`);
            return false;
        }

        const cost = 8000;
        if (Game.company.money < cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${cost.toLocaleString('pt-BR')} para gravar um podcast.`);
            return false;
        }

        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series) {
            UIPages.openInfoModal("Erro", "Série não encontrada para promover.");
            return false;
        }

        Game.company.money -= cost;
        const popularityGain = 5;

        series.popularity += popularityGain;
        Game.company.eventCooldowns.podcast = 3; // 3 meses de cooldown

        Game.log(`🎙️ Seu novo podcast sobre "${series.baseTitle}" foi um sucesso! A popularidade da série aumentou (+${popularityGain}).`);
        UI.refresh();
        return true;
    },

    triggerRaiseRequest: function(employee) {
        Game.log(`💬 ${employee.name} se sente no auge de sua carreira e está pedindo um aumento.`);

        const title = "💰 Pedido de Aumento";
        const currentSalary = employee.salary;
        const raiseAmount = Math.floor(currentSalary * 0.20); // 20% raise
        const newSalary = currentSalary + raiseAmount;

        const html = `
            <div style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                <p><b>${employee.name}</b> marcou uma reunião com você. Ele(a) sente que atingiu um novo patamar de habilidade e que seu salário atual não reflete mais sua contribuição para a empresa.</p>
                <p>"Acho que meu trabalho fala por si só. Gostaria de discutir um aumento de 20%."</p>
                <p>Salário atual: R$ ${currentSalary.toLocaleString('pt-BR')}<br>Novo salário: R$ ${newSalary.toLocaleString('pt-BR')}</p>
                
                <button class="modal-choice-button" id="choice-grant-raise">1. Conceder o aumento. O talento deve ser recompensado.</button>
                <button class="modal-choice-button" id="choice-deny-raise">2. Negar. O orçamento está apertado no momento.</button>
            </div>
        `;

        const modalElement = UI.openModal(title, html);

        modalElement.addEventListener('click', function(event) {
            const targetId = event.target.id;

            if (targetId === "choice-grant-raise") {
                employee.salary = newSalary;
                Game.log(`💰 Você concedeu um aumento para ${employee.name}. O novo salário é R$ ${newSalary.toLocaleString('pt-BR')}.`);
                UI.closeModal();
            } else if (targetId === "choice-deny-raise") {
                employee.stress = Math.min(100, (employee.stress || 0) + 15);
                Game.log(`💬 Você negou o aumento para ${employee.name}. Ele(a) parece desapontado(a) e mais estressado(a).`);

                // Decrease productivity by 10%
                if (employee.stats && employee.stats.productivity) {
                    const oldProd = employee.stats.productivity;
                    employee.stats.productivity = Math.max(1, Math.floor(oldProd * 0.9));
                    Game.log(`📉 A produtividade de ${employee.name} diminuiu devido à desmotivação. (${oldProd} -> ${employee.stats.productivity})`);
                }

                UI.closeModal();
            }
        }, { once: true });
    },

    normalizeMarketShares: function() {
        const allCompetitors = AIManager.getAllCompetitorStates();
        if (!Game.company.marketShare) { Game.company.marketShare = 100 / (allCompetitors.length + 1); }

        const currentTotalMarketShare = allCompetitors.reduce((sum, c) => sum + c.marketShare, 0) + Game.company.marketShare;
        if (currentTotalMarketShare === 0) return;

        const normalizationFactor = 100 / currentTotalMarketShare;

        allCompetitors.forEach(c => {
            c.marketShare *= normalizationFactor;
        });
        Game.company.marketShare *= normalizationFactor;
    }
};