/*
==========================================================
 CÔMICO - PERSONAL ASSISTANT AI v1.0
==========================================================
*/

const AssistantManager = {
    FEE: 2000, // Base monthly fee for the service

    init: function() {
        if (!Game.company.personalAssistant) {
            Game.company.personalAssistant = {
                employeeId: null,
                isActive: false
            };
        }
    },

    getAssistant: function() {
        if (!Game.company.personalAssistant || !Game.company.personalAssistant.employeeId) {
            return null;
        }
        return Game.company.employees.find(e => e.id === Game.company.personalAssistant.employeeId);
    },

    appointAssistant: function(employeeId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee || employee.isDirector) {
            UIPages.openInfoModal("Ação Inválida", "Funcionário inválido ou você não pode nomear a si mesmo.");
            return;
        }

        if (Game.company.personalAssistant && Game.company.personalAssistant.employeeId) {
            // Demote old assistant if one exists
            this.removeAssistant();
        }

        Game.company.personalAssistant.employeeId = employeeId;
        Game.company.personalAssistant.isActive = true;
        Game.log(`🤖 ${employee.name} foi nomeado(a) seu/sua Assistente Pessoal e já começou a trabalhar.`);
        UI.refresh();
    },

    removeAssistant: function() {
        const assistant = this.getAssistant();
        if (assistant) {
            Game.log(`🤖 ${assistant.name} não é mais seu/sua Assistente Pessoal.`);
        }
        Game.company.personalAssistant.employeeId = null;
        Game.company.personalAssistant.isActive = false;
        UI.refresh();
    },

    toggleActivity: function() {
        const assistant = this.getAssistant();
        if (!assistant) return;

        Game.company.personalAssistant.isActive = !Game.company.personalAssistant.isActive;
        const status = Game.company.personalAssistant.isActive ? "retomou suas atividades" : "pausou suas atividades";
        Game.log(`🤖 ${assistant.name} ${status}.`);
        UI.refresh();
    },

    runDailyLogic: function() {
        if (!Game.company.personalAssistant || !Game.company.personalAssistant.isActive || !Game.company.personalAssistant.employeeId) {
            return;
        }

        const assistant = this.getAssistant();
        if (!assistant) {
            // Assistente pode ter sido demitido ou é inválido, então desativa.
            Game.company.personalAssistant.isActive = false;
            return;
        }

        // O assistente agora tentará executar uma ação bem-sucedida por dia.
        // A ordem define a prioridade das ações.

        // Prioridade 1: Publicar edições prontas.
        if (this.autoPublish(assistant, assistant.stats.leadership || 0)) return;

        // Prioridade 2: Lidar com finanças (empréstimos de emergência ou grandes upgrades).
        if (this.manageFinances(assistant)) return;

        // Prioridade 3: Contratar novos talentos se necessário.
        if (this.manageHiring(assistant)) return;

        // Prioridade 4: Gerenciar estúdios criativos (fundar novos, financiar existentes).
        if (this.manageCreativeStudios(assistant)) return;

        // Prioridade 5: Iniciar novas séries se houver capacidade.
        if (this.manageSeriesProduction(assistant)) return;

        // Prioridade 6: Lançar campanhas de marketing se todo o resto estiver em ordem.
        if (this.autoMarket(assistant, assistant.stats.leadership || 0)) return;

        // Se nenhuma ação foi possível, registra no log.
        this.performTrivialAction(assistant);
    },

    processMonthlyFee: function() {
        const assistant = this.getAssistant();
        if (!assistant || !Game.company.personalAssistant.isActive) return;

        const fee = this.FEE + (assistant.salary * 0.5); // Taxa é base + 50% do salário do assistente
        if (Game.company.money < fee) {
            Game.log(`🤖 ${assistant.name} não pôde trabalhar este mês por falta de fundos para pagar a taxa de serviço (R$ ${fee.toLocaleString('pt-BR')}). A IA foi desativada.`);
            Game.company.personalAssistant.isActive = false;
            return;
        }

        Game.company.money -= fee;
        Game.log(`🤖 ${assistant.name} está gerenciando a editora este mês. (Custo do serviço: R$ ${fee.toLocaleString('pt-BR')})`);
    },

    autoPublish: function(assistant, leadership) {
        const seriesToPublish = Game.company.ongoingSeries.filter(s => {
            if (s.status !== 'active' || s.isOutsourced || s.formatId === 'webcomic') return false;
            
            const periodicity = ComicsManager.getPeriodicityById(s.periodicityId);
            if (!periodicity || !s.lastPublishedDate) return false;

            const getTotalDays = (time) => (time.year * 365) + (time.month * 31) + time.day;
            const daysSincePublication = getTotalDays(Game.time) - getTotalDays(s.lastPublishedDate);
            
            let isReadyToPublish = false;
            if (periodicity.id === 'monthly') {
                // Verifica se é um novo mês desde a última publicação
                if (s.lastPublishedDate.month !== Game.time.month || s.lastPublishedDate.year !== Game.time.year) {
                    isReadyToPublish = true;
                }
            } else {
                isReadyToPublish = daysSincePublication >= periodicity.days;
            }
            return isReadyToPublish;
        });

        if (seriesToPublish.length === 0) return false;

        // Escolhe uma série para publicar para evitar publicar todas de uma vez
        const series = seriesToPublish[Math.floor(Math.random() * seriesToPublish.length)];

        // Verifica se a equipe está disponível
        const team = series.creativeTeam || {};
        const getEmployee = (empId) => Game.company.employees.find(e => e.id === empId);
        const requiredTeamMembers = [team.writerId, team.artistId, team.inkerId, team.editorId, team.coverArtistId];
        const isTeamAvailable = requiredTeamMembers.every(empId => {
            const emp = getEmployee(empId);
            return emp && !emp.onVacation && !emp.inTraining;
        });

        if (!isTeamAvailable) {
            Game.log(`- 🤖 O Assistente Pessoal notou que a equipe de "${series.baseTitle}" está indisponível e não publicou a edição.`);
            return false;
        }

        // Decide a tiragem
        let printRun = 5000;
        const lastIssue = series.history.length > 0 ? series.history[series.history.length - 1] : null;
        if (lastIssue) {
            const baseSuggestion = lastIssue.isSoldOut ? (lastIssue.potentialSales || lastIssue.sales * 1.2) : lastIssue.sales * 1.1;
            // A liderança afeta a precisão. Alta liderança = mais próximo da sugestão. Baixa = mais aleatório.
            const accuracy = leadership / 100; // 0 a 1
            const randomFactor = (Math.random() - 0.5) * (1 - accuracy); // Mais aleatoriedade para baixa liderança
            printRun = baseSuggestion * (1 + randomFactor);
        }
        printRun = Math.max(1000, Math.ceil(printRun / 100) * 100);

        Game.log(`- 🤖 O Assistente Pessoal (${assistant.name}) decidiu publicar a edição #${series.currentIssue + 1} de "${series.baseTitle}" com uma tiragem de ${printRun.toLocaleString('pt-BR')}.`);
        return ComicsManager.publishPlayerIssue(series.id, printRun);
    },

    autoMarket: function(assistant, leadership) {
        if (typeof MarketingManager === 'undefined' || !EmployeeManager.getManagementRole('social_media')) {
            return false;
        }

        const campaignsUsed = Game.company.marketingCampaignsThisMonth || [];
        const activeSeries = Game.company.ongoingSeries.filter(s => s.status === 'active' && !s.isOutsourced);

        // Lógica simples: se tivermos dinheiro e uma série ativa, lançamos um anúncio online
        if (Game.company.money > 20000 && activeSeries.length > 0 && !campaignsUsed.includes('online_ad')) {
            // Assistente com alta liderança escolhe a série mais popular para impulsionar
            // Assistente com baixa liderança escolhe uma aleatória
            let seriesToBoost;
            if (leadership > 70) {
                seriesToBoost = activeSeries.sort((a, b) => b.popularity - a.popularity)[0];
            } else {
                seriesToBoost = activeSeries[Math.floor(Math.random() * activeSeries.length)];
            }

            const success = MarketingManager.launchCampaign('online_ad', seriesToBoost.id);
            if (success) {
                Game.log(`- 🤖 Por sugestão do Assistente Pessoal, uma campanha de anúncio online foi iniciada para a série "${seriesToBoost.baseTitle}".`);
                return true;
            }
        }
        return false;
    },

    performTrivialAction: function(assistant) {
        // Tries to find a small, positive action to take.
        const employees = EmployeeManager.getActiveEmployees().filter(e => !e.isDirector && !e.onVacation && !e.inTraining && (e.stress || 0) > 0);
        
        if (employees.length > 0) {
            // Find the most stressed employee to help
            employees.sort((a, b) => b.stress - a.stress);
            const targetEmployee = employees[0];
            
            targetEmployee.stress = Math.max(0, targetEmployee.stress - 1);
            Game.log(`🤖 ${assistant.name} ajudou a organizar as tarefas de ${targetEmployee.name}, reduzindo um pouco seu estresse.`);
            return true;
        }
        
        // Fallback if no one has stress or there are no employees
        Game.log(`🤖 ${assistant.name} revisou os relatórios de produção do dia para otimizar processos futuros.`);
        return true; // Always succeeds
    },

    // --- Sub-rotinas de Decisão da IA ---

    manageHiring: function(assistant) {
        const leadership = assistant.stats.leadership || 0;
        if (leadership < 30) return false; // Low leadership assistants don't hire

        const cashReserve = 50000;
        const unassignedCapacity = CreativeStudioManager.getUnassignedCapacity();
        const unassignedCount = CreativeStudioManager.getUnassignedEmployees().length;

        if (Game.company.money > cashReserve && unassignedCount < unassignedCapacity) {
            // 50% chance to search for candidates if conditions are met
            if (Game.company.candidatesForHire.length === 0) {
                Game.log(`🤖 ${assistant.name} iniciou uma busca por novos talentos.`);
                return EmployeeManager.generateCandidates();
            }

            if (Game.company.candidatesForHire.length > 0) {
                // Find the "best value" candidate
                let bestCandidate = null;
                let bestValue = 0;

                Game.company.candidatesForHire.forEach(cand => {
                    const totalStats = Object.values(cand.stats).reduce((s, v) => s + v, 0);
                    const value = totalStats / cand.salary;
                    if (value > bestValue) {
                        bestValue = value;
                        bestCandidate = cand;
                    }
                });

                if (bestCandidate && Game.company.money > (cashReserve + bestCandidate.salary)) {
                    const candIndex = Game.company.candidatesForHire.findIndex(c => c.id === bestCandidate.id);
                    Game.log(`🤖 ${assistant.name} decidiu contratar ${bestCandidate.name} por considerá-lo(a) um bom investimento.`);
                    return EmployeeManager.hireEmployee(candIndex);
                }
            }
        }
        return false;
    },

    manageCreativeStudios: function(assistant) {
        const leadership = assistant.stats.leadership || 0;
        if (leadership < 40) return false;

        const cashReserve = 100000;
        const unassigned = CreativeStudioManager.getUnassignedEmployees().filter(e => !e.isDirector);

        // Create a new studio if there are enough unassigned people
        if (unassigned.length >= 3 && Game.company.money > cashReserve) {
            const leader = unassigned.sort((a, b) => (b.stats.leadership || 0) - (a.stats.leadership || 0))[0];
            const ownedLocations = Game.company.studios.map(s => StudioManager.catalog.find(cat => cat.id === s.id)).filter(Boolean);
            const bestLocation = ownedLocations.sort((a, b) => b.capacity - a.capacity)[0];
            
            if (leader && bestLocation) {
                // Check if it's possible to create a new studio in the chosen location
                if (CreativeStudioManager.canCreateStudioInLocation(bestLocation.id)) {
                    const studioName = `Estúdio ${NamesDatabase.lastNames[Math.floor(Math.random() * NamesDatabase.lastNames.length)]}`;
                    const spec = StudioSpecializations.list[Math.floor(Math.random() * StudioSpecializations.list.length)];
                    const culture = StudioCultures.list[Math.floor(Math.random() * StudioCultures.list.length)];
                    
                    Game.log(`🤖 ${assistant.name} está fundando um novo estúdio, "${studioName}", com ${leader.name} na liderança.`);
                    CreativeStudioManager.createStudio(studioName, leader.id, spec.id, culture.id, bestLocation.id, true);
                    // After creating, assign the other 2 employees
                    const newStudio = CreativeStudioManager.getStudioById(leader.studioId);
                    if (newStudio) {
                        const staffToAssign = unassigned.filter(e => e.id !== leader.id).slice(0, 2);
                        staffToAssign.forEach(emp => CreativeStudioManager.assignEmployee(emp.id, newStudio.id));
                    }
                    return true; // Only one big action per month
                }
            }
        }

        // Manage existing studios
        let actionTaken = false;
        Game.company.creativeStudios.forEach(studio => {
            const monthlySalaries = CreativeStudioManager.getEmployeesForStudio(studio.id).reduce((sum, emp) => sum + emp.salary, 0);
            // If studio has less than 3 months of runway, transfer funds
            if (studio.cash < monthlySalaries * 3 && Game.company.money > cashReserve) {
                const amountToTransfer = monthlySalaries * 6; // Give them 6 months of runway
                if (Game.company.money > (cashReserve + amountToTransfer)) {
                    Game.log(`🤖 ${assistant.name} transferiu R$ ${amountToTransfer.toLocaleString('pt-BR')} para o estúdio "${studio.name}" para cobrir despesas.`);
                    CreativeStudioManager.transferMoneyToStudio(studio.id, amountToTransfer);
                    actionTaken = true;
                }
            }
        });
        return actionTaken;
    },

    manageSeriesProduction: function(assistant) {
        const leadership = assistant.stats.leadership || 0;
        if (leadership < 50) return false;

        const maxSeries = ComicsManager.getMaxSeriesLimit();
        const activeSeriesCount = Game.company.ongoingSeries.filter(s => s.status === 'active').length;

        if (activeSeriesCount >= maxSeries) return false;
        
        // Find a studio that can start a new series
        const eligibleStudio = Game.company.creativeStudios.find(studio => {
            const hasSeries = Game.company.ongoingSeries.some(s => s.studioId === studio.id && s.status === 'active');
            const hasEnoughMembers = CreativeStudioManager.getEmployeesForStudio(studio.id).length >= 3; // Needs a full team
            return !hasSeries && hasEnoughMembers;
        });

        if (eligibleStudio && Game.company.characters.length > 0) {
            Game.log(`🤖 ${assistant.name} instruiu o estúdio "${eligibleStudio.name}" a iniciar uma nova série.`);
            
            // Seleciona Personagem (similar a randomPublishByEmployee)
            const studioOwnedSeals = (Game.company.seals || []).filter(s => s.ownerId === eligibleStudio.id);
            const studioOwnedSealIds = new Set(studioOwnedSeals.map(s => s.id));
            const companyOwnedSeals = (Game.company.seals || []).filter(s => s.ownerId === 'unassigned');
            const companyOwnedSealIds = new Set(companyOwnedSeals.map(s => s.id));
            const allAccessibleSealIds = new Set([...studioOwnedSealIds, ...companyOwnedSealIds]);
            const availableChars = (Game.company.characters || []).filter(c => allAccessibleSealIds.has(c.sealId));

            if (availableChars.length === 0) {
                Game.log(`🤖 ...mas não há personagens disponíveis para o estúdio "${eligibleStudio.name}".`);
                return false;
            }
            const selectedChar = availableChars[Math.floor(Math.random() * availableChars.length)];

            const randomGenre = ComicsManager.genres[Math.floor(Math.random() * ComicsManager.genres.length)];
            const randomFormat = FormatData.formats[Math.floor(Math.random() * FormatData.formats.length)];
            const randomPeriodicity = FormatData.periodicities[Math.floor(Math.random() * FormatData.periodicities.length)];
            const titleAdjectives = ["Crônicas do", "As Aventuras de", "Contos de", "O Despertar de", "Lendas do"];
            const baseTitleName = `${titleAdjectives[Math.floor(Math.random() * titleAdjectives.length)]} ${selectedChar.name}`;

            const team = CreativeStudioManager.getAutoAssignedTeam(eligibleStudio.id);
            if (!team || !team.writerId || !team.artistId || !team.editorId || !team.coverArtistId || !team.inkerId) {
                Game.log(`🤖 ...mas o líder do estúdio não conseguiu formar uma equipe completa.`);
                return false;
            }

            ComicsManager.launchNewSeries(
                baseTitleName, randomGenre.id, randomFormat.id, randomPeriodicity.id, selectedChar.name,
                team.writerId, team.artistId, team.editorId, team.coverArtistId, team.coloristId, team.inkerId,
                eligibleStudio.id, 'none' // Sem incentivo cultural por padrão
            );
            return true;
        }
        return false;
    },

    manageFinances: function(assistant) {
        const leadership = assistant.stats.leadership || 0;
        if (leadership < 60) return false;

        // Buy a better studio if cash is very high
        const cashThresholdForUpgrade = 500000;
        if (Game.company.money > cashThresholdForUpgrade) {
            const currentStudio = StudioManager.getActiveStudioData();
            const availableUpgrades = StudioManager.catalog.filter(s => 
                s.cost > currentStudio.cost && 
                s.cost < Game.company.money &&
                !Game.company.studios.some(owned => owned.id === s.id)
            ).sort((a, b) => a.cost - b.cost);

            if (availableUpgrades.length > 0) {
                const nextUpgrade = availableUpgrades[0];
                Game.log(`🤖 ${assistant.name} acredita que é hora de expandir e comprou uma nova sede: ${nextUpgrade.name}.`);
                StudioManager.buyStudio(nextUpgrade.id);
                return true; // Big action
            }
        }

        // Take a loan if money is critically low and there's no active loan
        if (Game.company.money < 5000 && !Game.company.loan) {
            Game.log(`🤖 ${assistant.name} está preocupado(a) com o fluxo de caixa e decidiu pegar um empréstimo de emergência.`);
            LoanManager.takeLoan(50000, true);
            return true;
        }
        return false;
    }
};