/*
==========================================================
 CÔMICO - CREATIVE STUDIOS ENGINE v1.0
==========================================================
*/

// Garante que a função para gerar logos exista.
if (typeof Game.generateLogoUrl !== 'function') {
    Game.generateLogoUrl = function(name, type) {
        const seed = encodeURIComponent(name);
        // Usando 'bottts' para logos de estúdio para um visual mais "corporativo" ou robótico
        const sprite = (type === 'studio') ? 'bottts' : 'pixel-art';
        return `https://api.dicebear.com/7.x/${sprite}/svg?seed=${seed}`;
    };
}

const CreativeStudioManager = {
    init: function() {
        if (!Game.company.creativeStudios) {
            Game.company.creativeStudios = [];
        }
        // Ensure all employees have a studioId
        Game.company.employees.forEach(emp => {
            if (!emp.studioId) {
                emp.studioId = 'unassigned'; // Treat director as unassigned initially
            }
        });
    },

    createStudio: function(name, leaderId, specializationId, cultureId, locationId, skipConfirm = false) {
        const cost = 0; // The cost to found is 0
        const initialFunding = 5000;
        if (Game.company.money < (cost + initialFunding)) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${initialFunding.toLocaleString('pt-BR')} para fundar um novo estúdio e fornecer o capital inicial.`);
            return false;
        }

        const leader = Game.company.employees.find(e => e.id === leaderId);
        if (!leader) return;

        const specialization = StudioSpecializations.getById(specializationId);
        const culture = StudioCultures.getById(cultureId);
        const location = StudioManager.catalog.find(l => l.id === locationId);
        if (!specialization) {
            UIPages.openInfoModal("Erro Crítico", "Erro: Especialização inválida selecionada. A criação do estúdio foi cancelada.");
            console.error("Tentativa de criar estúdio com specializationId inválido:", specializationId);
            return false;
        }
        if (!culture) {
            UIPages.openInfoModal("Erro Crítico", "Erro: Cultura de trabalho inválida selecionada. A criação do estúdio foi cancelada.");
            console.error("Tentativa de criar estúdio com cultureId inválido:", cultureId);
            return false;
        }
        if (!location) {
            UIPages.openInfoModal("Erro Crítico", "Erro: Instalação inválida selecionada. A criação do estúdio foi cancelada.");
            console.error("Tentativa de criar estúdio com locationId inválido:", locationId);
            return false;
        }

        // Validação da capacidade da instalação
        const newOccupantCount = this._getLocationOccupants(locationId) + 1;

        if (newOccupantCount === 3 && location.capacity <= 30) {
            if (!skipConfirm) UIPages.openInfoModal("Capacidade Insuficiente", `A instalação "${location.name}" não tem capacidade para um terceiro estúdio. É necessário ter mais de 30 vagas.`);
            return false;
        }
        if (newOccupantCount === 4 && location.capacity <= 80) {
            if (!skipConfirm) UIPages.openInfoModal("Capacidade Insuficiente", `A instalação "${location.name}" não tem capacidade para um quarto estúdio. É necessário ter mais de 80 vagas.`);
            return false;
        }
        if (newOccupantCount > 4) {
            if (!skipConfirm) UIPages.openInfoModal("Capacidade Máxima Atingida", `A instalação "${location.name}" atingiu o limite máximo de 4 estúdios.`);
            return false;
        }

        Game.company.money -= initialFunding;
        const newStudio = {
            id: 'studio_' + Date.now(),
            name: name,
            logo: Game.generateLogoUrl(name, 'studio'),
            leaderId: leader.id,
            cash: initialFunding,
            specializationId: specializationId,
            cultureId: cultureId,
            locationId: locationId,
            revenueShare: 0.20 // Repasse padrão de 20% para a editora
        };

        Game.company.creativeStudios.push(newStudio);
        leader.studioId = newStudio.id;

        this.calculateAndSetStudioPrestige(newStudio); // Calculate initial quality

        Game.log(`🌙 O estúdio criativo "${name}" foi fundado na instalação "${location.name}", sob a liderança de ${leader.name}!`);
        UI.refresh();
        UI.showPage('studios');
        return true;
    },

    assignEmployee: function(employeeId, studioId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (employee) {
            if (studioId !== 'unassigned') {
                const studioMembers = this.getEmployeesForStudio(studioId);
                const studioCapacity = this.getStudioCapacity(studioId);
                if (studioMembers.length >= studioCapacity) {
                    UIPages.openInfoModal("Capacidade Máxima Atingida", `A capacidade da instalação para o estúdio "${this.getStudioById(studioId).name}" está cheia (${studioMembers.length}/${studioCapacity}). Não é possível alocar mais funcionários.`);
                    return;
                }
            }

            const oldStudioId = employee.studioId;
            const oldStudio = this.getStudioById(oldStudioId);

            employee.studioId = studioId;
            
            const newStudio = this.getStudioById(studioId);
            const newStudioName = newStudio ? newStudio.name : "Funcionários não Alocados";
            Game.log(`📌 ${employee.name} foi alocado para "${newStudioName}".`);

            // Recalculate quality for the old studio, if it exists
            if (oldStudio) {
                this.calculateAndSetStudioPrestige(oldStudio);
            }
            // Recalculate quality for the new studio, if it exists
            if (newStudio) {
                this.calculateAndSetStudioPrestige(newStudio);
            }

            UI.refresh();
        }
    },

    changeStudioLocation: function(studioId, newLocationId) {
        const studio = this.getStudioById(studioId);
        if (!studio) return false;

        if (studio.locationId === newLocationId) {
            UIPages.openInfoModal("Ação Inválida", "O estúdio já está nesta instalação.");
            return false;
        }

        const newLocation = StudioManager.catalog.find(l => l.id === newLocationId);
        if (!newLocation) {
            UIPages.openInfoModal("Erro", "Instalação não encontrada.");
            return false;
        }

        if (!Game.company.studios.some(s => s.id === newLocationId)) {
            UIPages.openInfoModal("Ação Inválida", "Sua editora não possui esta instalação.");
            return false;
        }

        if (!this.canCreateStudioInLocation(newLocationId)) {
            UIPages.openInfoModal("Capacidade Insuficiente", `A instalação "${newLocation.name}" não tem capacidade para abrigar mais um estúdio.`);
            return false;
        }

        const oldLocation = StudioManager.catalog.find(l => l.id === studio.locationId);
        studio.locationId = newLocationId;
        Game.log(`🏢 O estúdio "${studio.name}" foi realocado de "${oldLocation ? oldLocation.name : 'N/A'}" para "${newLocation.name}".`);
        UI.refresh();
        return true;
    },

    setRevenueShare: function(studioId, percentage) {
        const studio = this.getStudioById(studioId);
        if (!studio) return false;

        const share = parseFloat(percentage);
        if (isNaN(share) || share < 0 || share > 100) {
            UIPages.openInfoModal("Valor Inválido", "Por favor, insira uma porcentagem válida entre 0 e 100.");
            return false;
        }

        studio.revenueShare = share / 100;
        Game.log(`📊 O repasse de lucro do estúdio "${studio.name}" foi definido para ${parseFloat(percentage).toFixed(0)}%.`);
        UI.refresh();
        return true;
    },

    changeLeader: function(studioId, newLeaderId) {
        const studio = this.getStudioById(studioId);
        if (!studio) return;

        const newLeader = Game.company.employees.find(e => e.id === newLeaderId);
        if (!newLeader) return;
        if (newLeader.studioId !== studioId) {
            UIPages.openInfoModal("Ação Inválida", "O novo líder deve ser um membro do estúdio.");
            return;
        }

        const oldLeader = Game.company.employees.find(e => e.id === studio.leaderId);
        studio.leaderId = newLeaderId;
        Game.log(`👑 ${newLeader.name} é o(a) novo(a) líder do estúdio "${studio.name}"${oldLeader ? `, substituindo ${oldLeader.name}` : ''}.`);
        UI.refresh();
    },

    updateStudioSettings: function(studioId, newSpecializationId, newCultureId) {
        const studio = this.getStudioById(studioId);
        if (!studio) return false;

        const cost = 10000;

        const oldSpec = StudioSpecializations.getById(studio.specializationId);
        const oldCulture = StudioCultures.getById(studio.cultureId);
        const newSpec = StudioSpecializations.getById(newSpecializationId);
        const newCulture = StudioCultures.getById(newCultureId);

        if (!newSpec || !newCulture) {
            UIPages.openInfoModal("Seleção Inválida", "Erro: Especialização ou Cultura inválida.");
            return false;
        }

        if (studio.specializationId === newSpecializationId && studio.cultureId === newCultureId) {
            UIPages.openInfoModal("Nenhuma Mudança", "Nenhuma mudança foi feita.");
            return false;
        }

        Game.company.money -= cost;
        studio.specializationId = newSpecializationId;
        studio.cultureId = newCultureId;

        Game.log(`🔧 O estúdio "${studio.name}" foi reestruturado por R$ ${cost.toLocaleString('pt-BR')}. Nova especialização: ${newSpec.name}. Nova cultura: ${newCulture.name}.`);

        UI.refresh();
        return true;
    },

    transferMoneyToStudio: function(studioId, amount) {
        const studio = this.getStudioById(studioId);
        if (!studio) return false;

        amount = parseInt(amount, 10);
        if (isNaN(amount) || amount <= 0) {
            UIPages.openInfoModal("Valor Inválido", "Por favor, insira um valor válido.");
            return false;
        }

        if (Game.company.money < amount) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você só tem R$ ${Game.company.money.toLocaleString('pt-BR')} em caixa.`);
            return false;
        }

        Game.company.money -= amount;
        studio.cash += amount;

        Game.log(`💸 Você transferiu R$ ${amount.toLocaleString('pt-BR')} para o estúdio "${studio.name}".`);
        UI.refresh();
        return true;
    },

    withdrawMoneyFromStudio: function(studioId, amount) {
        const studio = this.getStudioById(studioId);
        if (!studio) return false;

        amount = parseInt(amount, 10);
        if (isNaN(amount) || amount <= 0) {
            UIPages.openInfoModal("Valor Inválido", "Por favor, insira um valor válido.");
            return false;
        }

        if (studio.cash < amount) {
            UIPages.openInfoModal("Fundos Insuficientes", `O estúdio "${studio.name}" não tem caixa suficiente. Ele possui apenas R$ ${studio.cash.toLocaleString('pt-BR')}.`);
            return false;
        }

        studio.cash -= amount;
        Game.company.money += amount;

        Game.log(`💰 Você sacou R$ ${amount.toLocaleString('pt-BR')} do estúdio "${studio.name}".`);
        UI.refresh();
        return true;
    },

    acquireStudio: function(targetId) {
        let target = null;
        let competitorOwner = null;
        let targetIndexInCompetitor = -1;

        // Search in competitors' live state first. This is crucial.
        const allCompetitors = AIManager.getAllCompetitorStates();
        for (const comp of allCompetitors) {
            if (comp.acquirableStudios) {
                const foundIndex = comp.acquirableStudios.findIndex(studio => studio.id === targetId);
                if (foundIndex > -1) {
                    // The target is the object from the live state.
                    target = comp.acquirableStudios[foundIndex];
                    competitorOwner = comp; // Store the object reference
                    targetIndexInCompetitor = foundIndex;
                    break;
                }
            }
        }

        // If not found in a competitor, check independent acquisition targets as a fallback.
        if (!target) {
            let independentTarget = (typeof AcquisitionTargets !== 'undefined') ? AcquisitionTargets.getTargetById(targetId) : null;
            if (independentTarget) {
                target = independentTarget;
            }
        }

        if (!target) { console.error(`Acquisition target with ID ${targetId} not found.`); return; }

        // Use cost from the found target
        if (Game.company.money < target.cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${target.cost.toLocaleString('pt-BR')} para adquirir o estúdio "${target.name}".`);
            return;
        }

        const message = `Adquirir o estúdio "${target.name}" por R$ ${target.cost.toLocaleString('pt-BR')}? A equipe e as séries em andamento serão integradas à sua editora. Esta ação não pode ser desfeita.`;
        UIPages.openConfirmationModal(
            `Adquirir ${target.name}`,
            message,
            () => {
                Game.company.money -= target.cost;
                if (!Game.company.acquiredStudios) Game.company.acquiredStudios = [];
                Game.company.acquiredStudios.push(targetId);

                if (competitorOwner) {
                    // Deixa o AIManager lidar com a transferência de ativos e a remoção do estúdio do concorrente.
                    AIManager.handleStudioAcquisition(competitorOwner.id, targetId);
                }

                // 1. Aplicar bônus de aquisição
                Game.company.fans += target.fans || 0;
                Game.company.prestige = Math.min(99, Game.company.prestige + (target.prestige || 0));
                Game.company.popularity = Math.min(99, Game.company.popularity + (target.popularity || 0));

                // 2. Criar e adicionar a nova instalação física que vem com a aquisição
                const newLocationData = { ...target.location };
                const newLocationId = 'location_instance_' + Date.now();
                newLocationData.id = newLocationId;

                if (!StudioManager.catalog.some(l => l.id === newLocationId)) {
                    StudioManager.catalog.push(newLocationData);
                }
                Game.company.studios.push({
                    id: newLocationId,
                    unlockedFeatures: newLocationData.potentialFeatures || []
                });

                // 3. Criar o novo estúdio criativo
                const newStudio = {
                    id: 'studio_' + Date.now(),
                    name: target.studio.name,
                logo: Game.generateLogoUrl(target.studio.name, 'studio'),
                    leaderId: null, // Será definido como o primeiro funcionário
                    cash: target.studio.cash,
                    specializationId: target.studio.specializationId || 'none',
                    cultureId: 'none', // Estúdios adquiridos começam com cultura neutra
                    locationId: newLocationId,
                    revenueShare: 0.20
                };

                // NEW STEP: Add Seals and create a mapping for character assignment
                const sealIdMap = {}; // Maps old seal IDs to new ones
                if (target.seals && target.seals.length > 0) {
                    target.seals.forEach(sealData => {
                        const oldSealId = sealData.id;
                        const newSeal = {
                            ...sealData,
                            id: `seal_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`, // New unique ID
                            ownerId: newStudio.id // Assign to the newly created studio
                        };
                        Game.company.seals.push(newSeal);
                        sealIdMap[oldSealId] = newSeal.id; // Map old to new
                    });
                    Game.log(`🏷️ A aquisição adicionou ${target.seals.length} novo(s) selo(s) ao estúdio "${newStudio.name}".`);
                }

                // 4. Adicionar funcionários e obter uma lista dos recém-adicionados
                const newEmployees = [];
                target.employees.forEach((empData, index) => {
                    if (EmployeeManager.isDuplicateName(empData.name)) {
                        Game.log(`⚠️ O funcionário "${empData.name}" do estúdio adquirido não foi adicionado, pois um funcionário com o mesmo nome já existe na sua editora.`);
                        return;
                    }

                    const newEmp = { ...empData };
                    // FIX: Garante que todo funcionário adquirido tenha uma imagem de rosto para evitar bugs de layout.
                    if (!newEmp.faceImage) {
                        const gender = newEmp.gender || (Math.random() < 0.5 ? 'male' : 'female');
                        const randomIndex = Math.floor(Math.random() * 80);
                        // Usa a API xsgames que é mais estável para avatares de funcionários.
                        newEmp.faceImage = `https://xsgames.co/randomusers/assets/avatars/${gender}/${randomIndex}.jpg`;
                    }

                    newEmp.id = "emp_" + Date.now() + index;
                    newEmp.studioId = newStudio.id;
                    if (!newEmp.relationships) newEmp.relationships = {};
                    if (newEmp.stress === undefined) newEmp.stress = 0;
                    newEmp.canFire = true;
                    newEmp.monthsOwed = -3;

                    if (!newEmp.stats) newEmp.stats = {};
                    const requiredStats = {
                        creativity: 1, productivity: 1, discipline: 1, leadership: 1,
                        ego: 1, relationship: 1, escrita: 1, desenho: 1, coloracao: 1, fama: 1
                    };
                    for (const stat in requiredStats) {
                        if (newEmp.stats[stat] === undefined) {
                            newEmp.stats[stat] = Math.floor(Math.random() * 40) + 15;
                        }
                    }

                    if (index === 0) {
                        newStudio.leaderId = newEmp.id;
                    }
                    Game.company.employees.push(newEmp);
                    newEmployees.push(newEmp);
                });

                // Adiciona o estúdio à lista da empresa ANTES de processar as séries, para que a equipe possa ser encontrada
                Game.company.creativeStudios.push(newStudio);

                // 5. Adicionar Personagens do Catálogo
                const newCharacters = [];
                const charactersToAcquire = target.initialCharacters || target.characters || [];
                if (charactersToAcquire.length > 0) {
                    charactersToAcquire.forEach((charData, i) => {
                        const newCharacter = {
                            ...charData,
                            id: `char_${Date.now()}_${i}`,
                            // Update sealId to the new one from the map
                            sealId: sealIdMap[charData.sealId] || charData.sealId,
                            creator: newEmployees.length > 0 ? newEmployees[Math.floor(Math.random() * newEmployees.length)].name : 'Desconhecido',
                            popularity: charData.popularity || (Math.floor((target.prestige || 0) / 4) + 5),
                            lastUsed: { ...Game.time }
                        };
                        if (!newCharacter.faceImage) {
                            newCharacter.faceImage = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(newCharacter.name)}`;
                        }
                        Game.company.characters.push(newCharacter);
                        newCharacters.push(newCharacter);
                    });
                    Game.log(`📜 O catálogo adquirido adicionou ${charactersToAcquire.length} novos personagens à sua editora.`);
                }

                // 6. Adicionar Séries do Catálogo
                if (target.series && target.series.length > 0) {
                    target.series.forEach((seriesData, i) => {
                        const newSeries = {
                            ...seriesData,
                            id: 'series_' + Date.now() + '_acq_' + i,
                            // Séries adquiridas sempre começam pausadas e sem equipe.
                            status: 'paused',
                            studioId: newStudio.id,
                            studioName: newStudio.name,
                            creativeTeam: {}, // Sem equipe definida
                            history: [],
                            incentiveId: null,
                            monthsWithoutTeam: 0,
                            totalSales: 0,
                            totalRevenue: 0,
                            acquisitionDate: { ...Game.time } // Marca a data de aquisição
                        };
                        
                        // [CORREÇÃO] Valida formato e periodicidade separadamente para evitar erros.
                        const formatIsValid = (typeof FormatData !== 'undefined') ? FormatData.getFormatById(newSeries.formatId) : false;
                        const periodicityIsValid = (typeof FormatData !== 'undefined') ? FormatData.getPeriodicityById(newSeries.periodicityId) : false;

                        if (!newSeries.formatId || !formatIsValid) {
                            newSeries.formatId = 'revista'; // Default to 'revista' format
                            Game.log(`- ⚠️ A série adquirida "${newSeries.baseTitle}" veio com um formato inválido. Definido como 'Revista' por padrão.`);
                        }
                        if (!newSeries.periodicityId || !periodicityIsValid) {
                            newSeries.periodicityId = 'monthly'; // Default to 'monthly' periodicity
                            Game.log(`- ⚠️ A série adquirida "${newSeries.baseTitle}" veio com uma periodicidade inválida. Definida como 'Mensal' por padrão.`);
                        }

                        // Garante que a série tenha um personagem, mesmo que genérico, se não estiver definido
                        if (!newSeries.character) {
                            newSeries.character = newCharacters.length > 0 ? newCharacters[0].name : 'Personagem Adquirido';
                        }
                        Game.company.ongoingSeries.push(newSeries);
                    });
                    Game.log(`📖 O catálogo adquirido adicionou ${target.series.length} novas séries. Elas estão na área "Séries Pausadas" e precisam de uma equipe para serem publicadas.`);
                }

                this.calculateAndSetStudioPrestige(newStudio);

                Game.log(`🎉 Aquisição concluída! O estúdio "${target.name}" agora faz parte da sua editora.`);
                UI.refresh();
            },
            { confirmText: 'Adquirir', confirmClass: 'primary' }
        );
    },

    dissolveStudio: function(studioId) {
        const studio = this.getStudioById(studioId);
        if (!studio) return;

        const message = `Tem certeza que deseja dissolver o estúdio "${studio.name}"? Todo o caixa do estúdio (R$ ${studio.cash.toLocaleString('pt-BR')}) será transferido para a editora principal e todos os membros se tornarão não alocados. Esta ação não pode ser desfeita.`;
        UIPages.openConfirmationModal(
            `Dissolver ${studio.name}`,
            message,
            () => {
                // 1. Transfer cash
                Game.company.money += studio.cash;
                Game.log(`💰 R$ ${studio.cash.toLocaleString('pt-BR')} foram transferidos do caixa de "${studio.name}" para a editora.`);

                // 2. Unassign all employees
                const members = this.getEmployeesForStudio(studioId);
                members.forEach(emp => {
                    emp.studioId = 'unassigned';
                });
                if (members.length > 0) {
                    Game.log(`📌 Os ${members.length} membros de "${studio.name}" agora estão não alocados.`);
                }

                // 3. Reassign series to the main company
                Game.company.ongoingSeries.forEach(series => {
                    if (series.studioId === studioId) {
                        series.studioId = 'unassigned';
                        series.studioName = Game.company.name;
                        Game.log(`📖 A série "${series.baseTitle}" agora é gerenciada pela editora principal.`);
                    }
                });

                // 4. Remove the studio from the array
                const studioIndex = Game.company.creativeStudios.findIndex(s => s.id === studioId);
                if (studioIndex > -1) {
                    Game.company.creativeStudios.splice(studioIndex, 1);
                }

                Game.log(`🌙 O estúdio criativo "${studio.name}" foi dissolvido.`);
                UI.refresh();
            },
            { confirmText: 'Dissolver', confirmClass: 'primary' }
        );
    },

    terminateStudio: function(studioId) {
        const studio = this.getStudioById(studioId);
        if (!studio) return;

        const members = this.getEmployeesForStudio(studioId);
        const message = `ATENÇÃO: Ação irreversível!\n\nTem certeza que deseja encerrar o estúdio "${studio.name}"? Todos os ${members.length} funcionário(s) serão demitidos e o caixa do estúdio (R$ ${studio.cash.toLocaleString('pt-BR')}) será transferido para a editora principal.`;
        
        UIPages.openConfirmationModal(
            `Encerrar Estúdio ${studio.name}`,
            message,
            () => {
                // 1. Transfer cash
                Game.company.money += studio.cash;
                Game.log(`💰 R$ ${studio.cash.toLocaleString('pt-BR')} foram transferidos do caixa de "${studio.name}" para a editora.`);

                // 2. Fire all employees
                const memberIds = new Set(members.map(emp => emp.id));
                let firedCount = 0;
                for (let i = Game.company.employees.length - 1; i >= 0; i--) {
                    const emp = Game.company.employees[i];
                    if (memberIds.has(emp.id)) {
                        Game.company.employees.splice(i, 1);
                        firedCount++;
                    }
                }
                if (firedCount > 0) {
                    Game.log(`🔥 ${firedCount} funcionário(s) do estúdio "${studio.name}" foram demitidos.`);
                }

                // 3. Reassign series to the main company (they will be paused)
                Game.company.ongoingSeries.forEach(series => {
                    if (series.studioId === studioId) {
                        series.studioId = 'unassigned';
                        series.studioName = Game.company.name;
                        series.status = 'paused'; // Pause because the team is gone
                        Game.log(`📖 A série "${series.baseTitle}" foi pausada e agora é gerenciada pela editora principal.`);
                    }
                });

                // 4. Remove the studio from the array
                const studioIndex = Game.company.creativeStudios.findIndex(s => s.id === studioId);
                if (studioIndex > -1) {
                    Game.company.creativeStudios.splice(studioIndex, 1);
                }

                Game.log(`🌙 O estúdio criativo "${studio.name}" foi encerrado permanentemente.`);
                UI.refresh();
            },
            { confirmText: 'Encerrar', confirmClass: 'danger' }
        );
    },

    getStudioById: function(studioId) {
        return Game.company.creativeStudios.find(s => s.id === studioId);
    },

    getEmployeesForStudio: function(studioId) {
        return Game.company.employees.filter(e => e.studioId === studioId);
    },

    _getLocationOccupants: function(locationId) {
        const studiosInLocation = Game.company.creativeStudios.filter(s => s.locationId === locationId);
        let occupantCount = studiosInLocation.length;
        // The pool of unassigned employees also counts as an occupant of the main HQ if it has members
        if (locationId === Game.company.activeStudio && this.getUnassignedEmployees().length > 0) {
            occupantCount++;
        }
        return occupantCount;
    },

    getStudioCapacity: function(studioId) {
        const studio = this.getStudioById(studioId);
        if (!studio || !studio.locationId) return 0;

        const location = StudioManager.catalog.find(l => l.id === studio.locationId);
        if (!location) return 0;

        const occupantCount = this._getLocationOccupants(studio.locationId);
        // Se houver apenas um ocupante (este estúdio), ele obtém a capacidade total.
        if (occupantCount === 1) {
            return location.capacity;
        }

        if (occupantCount === 0) return location.capacity; // Should not happen if a studio is in it

        const baseCapacity = Math.floor(location.capacity / occupantCount);
        const remainder = location.capacity % occupantCount;

        const studiosInLocation = Game.company.creativeStudios.filter(s => s.locationId === studio.locationId);
        const myIndex = studiosInLocation.findIndex(s => s.id === studioId);

        // The unassigned pool is considered occupant 0 if it's in this location
        const indexOffset = (studio.locationId === Game.company.activeStudio) ? 1 : 0;
        
        if ((myIndex + indexOffset) < remainder) {
            return baseCapacity + 1;
        }
        return baseCapacity;
    },

    getUnassignedCapacity: function() {
        const hqId = Game.company.activeStudio;
        if (!hqId) return 0;

        const hqLocation = StudioManager.catalog.find(l => l.id === hqId);
        if (!hqLocation) return 0;

        const occupantCount = this._getLocationOccupants(hqId);
        // Se o pool não alocado for o único ocupante, ele obtém a capacidade total.
        if (occupantCount === 1) {
            return hqLocation.capacity;
        }

        if (occupantCount === 0) return hqLocation.capacity;

        const baseCapacity = Math.floor(hqLocation.capacity / occupantCount);
        const remainder = hqLocation.capacity % occupantCount;

        // The unassigned pool is considered occupant 0, so it gets the first remainder slot
        return (remainder > 0) ? baseCapacity + 1 : baseCapacity;
    },

    canCreateStudioInLocation: function(locationId) {
        const location = StudioManager.catalog.find(l => l.id === locationId);
        if (!location) return false;

        const currentOccupants = this._getLocationOccupants(locationId);
        const newOccupantCount = currentOccupants + 1;

        if (newOccupantCount === 2 && location.capacity <= 10) return false;
        if (newOccupantCount === 3 && location.capacity <= 30) return false;
        if (newOccupantCount === 4 && location.capacity <= 80) return false;
        if (newOccupantCount > 4) return false;
        
        return true;
    },

    updateAllStudiosPrestige: function() {
        Game.company.creativeStudios.forEach(studio => {
            this.calculateAndSetStudioPrestige(studio);
        });
    },

    calculateAndSetStudioPrestige: function(studio) {
        if (!studio) return;

        const members = this.getEmployeesForStudio(studio.id);
        if (members.length === 0) {
            studio.prestige = 0;
            return;
        }

        const relevantStats = ['creativity', 'productivity', 'discipline', 'leadership', 'escrita', 'desenho', 'coloracao', 'fama'];
        let totalStatSum = 0;
        let totalStatCount = 0;

        members.forEach(emp => {
            if (emp.stats) {
                relevantStats.forEach(statName => {
                    totalStatSum += emp.stats[statName] || 0;
                });
                totalStatCount += relevantStats.length;
            }
        });

        if (totalStatCount === 0) {
            studio.prestige = 0;
            return;
        }

        const averageStat = totalStatSum / totalStatCount;
        studio.prestige = Math.min(99, Math.max(0, Math.round(averageStat)));
    },

    getUnassignedEmployees: function() {
        // Returns employees with studioId 'unassigned' (including the director if unassigned)
        return Game.company.employees.filter(e => e.studioId === 'unassigned' && !e.isFreelancer);
    },

    getAutoAssignedTeam: function(studioId) {
        const studio = this.getStudioById(studioId);
        if (!studio) return null;

        const leader = Game.company.employees.find(e => e.id === studio.leaderId);
        if (!leader || !leader.stats) return null;

        const employees = this.getEmployeesForStudio(studioId);
        if (employees.length === 0) return null;

        const scoreFunctions = {
            writer: emp => (emp.stats.escrita || 0) + (emp.stats.creativity || 0),
            artist: emp => (emp.stats.desenho || 0) + (emp.stats.creativity || 0),
            editor: emp => (emp.stats.discipline || 0) + (emp.stats.leadership || 0),
            coverArtist: emp => (emp.stats.desenho || 0) + (emp.stats.coloracao || 0),
            colorist: emp => (emp.stats.coloracao || 0) + (emp.stats.produtividade || 0),
            inker: emp => (emp.stats.discipline || 0) + (emp.stats.desenho || 0)
        };

        const findEmployeeForRole = (role, assignedIds) => {
            const leadership = leader.stats.leadership || 0;
            const sortedEmployees = [...employees].sort((a, b) => scoreFunctions[role](b) - scoreFunctions[role](a));

            let idealCandidate;
            if (leadership >= 85) {
                idealCandidate = sortedEmployees[0];
            } else if (leadership <= 20) {
                idealCandidate = sortedEmployees[sortedEmployees.length - 1];
            } else {
                const accuracy = (leadership - 20) / (85 - 20);
                if (Math.random() < accuracy) {
                    idealCandidate = sortedEmployees[0]; // Pick best
                } else {
                    idealCandidate = employees[Math.floor(Math.random() * employees.length)]; // Pick random
                }
            }

            // If the ideal candidate is taken, find the best available one.
            if (assignedIds.has(idealCandidate.id)) {
                const bestAvailable = sortedEmployees.find(emp => !assignedIds.has(emp.id));
                // If there is an available employee, use them. Otherwise, we must repeat, so use the ideal candidate.
                if (bestAvailable) {
                    return bestAvailable;
                }
            }
            return idealCandidate;
        };

        const team = {};
        const assignedIds = new Set();
        const requiredRoles = ['writer', 'artist', 'editor', 'coverArtist', 'inker'];

        requiredRoles.forEach(role => {
            const employee = findEmployeeForRole(role, assignedIds);
            if (employee) {
                team[`${role}Id`] = employee.id;
                // Only enforce unique assignments if the team is large enough
                if (employees.length >= requiredRoles.length) {
                    assignedIds.add(employee.id);
                }
            } else {
                team[`${role}Id`] = null;
            }
        });

        // Handle optional colorist
        const colorist = findEmployeeForRole('colorist', assignedIds);
        if (leader.stats.leadership < 30 && Math.random() > 0.5) { // Low leadership might forget optional roles
            team.coloristId = null;
        } else {
            team.coloristId = colorist ? colorist.id : null;
        }

        return team;
    },

    generateStudioReports: function() {
        Game.company.creativeStudios.forEach(studio => {
            const leader = Game.company.employees.find(e => e.id === studio.leaderId);
            if (!leader || !leader.stats) return;

            const leadership = leader.stats.leadership || 0;
            // Only high-leadership leaders are proactive
            if (leadership < 40) return;

            // Only one report/request per month per studio to avoid spam
            if (Math.random() * 100 > leadership / 2) return; // Chance of report based on leadership

            const members = this.getEmployeesForStudio(studio.id);
            if (members.length === 0) return;

            // 1. Request for money
            const monthlySalaries = members.reduce((sum, emp) => sum + (emp.salary || 0), 0);
            if (studio.cash < monthlySalaries * 2) { // Less than 2 months of runway
                const amountNeeded = monthlySalaries * 3; // Ask for 3 months
                Game.log(`💬 [Relatório de ${leader.name}] O estúdio "${studio.name}" está com pouco caixa. Ele solicita um aporte de R$ ${amountNeeded.toLocaleString('pt-BR')} para garantir as operações.`);
                return; // One request per month
            }

            // 2. Request for staff due to paused series
            const pausedSeries = Game.company.ongoingSeries.find(s => s.studioId === studio.id && s.status === 'paused');
            if (pausedSeries) {
                Game.log(`💬 [Relatório de ${leader.name}] A produção de "${pausedSeries.baseTitle}" está parada! O líder do estúdio "${studio.name}" pede a contratação de novos talentos para preencher as vagas.`);
                return;
            }

            // 3. Request to fire someone
            const mostHated = members.find(member => member.id !== leader.id && RelationshipManager.getRelationshipValue(leader.id, member.id) < -50);
            if (mostHated && leader.stats.discipline > 60) { // Disciplined leaders are more likely to take action
                EventManager.triggerFireRequest(leader, mostHated, studio);
                return;
            }

            // 4. Request for better location
            const capacity = this.getStudioCapacity(studio.id);
            if (members.length >= capacity && leadership > 70) {
                Game.log(`💬 [Relatório de ${leader.name}] O estúdio "${studio.name}" está lotado! O líder sugere uma mudança para uma instalação maior para podermos crescer.`);
                return;
            }
        });
    }
};