/*
==========================================================
 CÔMICO - EMPLOYEE MANAGER v3.0 (Hiring Market Update)
==========================================================
*/

const EmployeeManager = {
    getRoleById: function(id) {
        // This function now relies on the global EmployeeRoles object from database/roles.js
        if (typeof EmployeeRoles !== 'undefined') {
            return EmployeeRoles.getById(id);
        }
        return null;
    },

    getActiveEmployees: function() {
        // Retorna todos os funcionários contratados (não freelancers), incluindo o diretor.
        return Game.company.employees.filter(e => !e.isFreelancer);
    },

    getManagementRole: function(roleId) {
        return Game.company.employees.find(e => e.roleId === roleId);
    },

    generateCandidates: function() {
        const cost = 500;
        if (Game.company.money < cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${cost.toLocaleString("pt-BR")} para procurar novos talentos.`);
            return false;
        }
        Game.company.money -= cost;
        Game.company.candidatesForHire = [];
        const numCandidates = Math.floor(Math.random() * 3) + 3; // 3 to 5 candidates

        // Filter for hirable roles (exclude management)
        const hirableRoles = EmployeeRoles.list.filter(r => r.category !== 'management');

        for (let i = 0; i < numCandidates; i++) {
            const roleData = hirableRoles[Math.floor(Math.random() * hirableRoles.length)];
            const trait = TraitsDatabase.getRandomTrait();
            
            let age, experience;
            const stats = {
                creativity: 0, productivity: 0, discipline: 0, leadership: 0,
                ego: 0, relationship: 0, escrita: 0, desenho: 0, coloracao: 0, fama: 0
            };

            // --- Stat Generation based on Role ---
            const baseMin = 5, baseMax = 35;
            const primaryMin = 40, primaryMax = 85;
            const secondaryMin = 30, secondaryMax = 75;

            // 1. Initialize all stats with a base random value
            for (const key in stats) {
                stats[key] = this._generateStat(baseMin, baseMax);
            }
            stats.ego = this._generateStat(5, 40); // Ego is generally lower
            stats.fama = this._generateStat(0, 20); // Fame starts low

            // 2. Boost stats based on the selected role
            if (roleData.category === 'beginner') {
                age = this._generateStat(16, 22);
                for (const key in stats) {
                    stats[key] = this._generateStat(1, 25); // Beginners have low stats across the board
                }
            } else {
                age = this._generateStat(23, 45);
                
                if (roleData.primaryStat && stats.hasOwnProperty(roleData.primaryStat)) {
                    stats[roleData.primaryStat] = this._generateStat(primaryMin, primaryMax);
                }
                if (roleData.secondaryStat && stats.hasOwnProperty(roleData.secondaryStat)) {
                    stats[roleData.secondaryStat] = this._generateStat(secondaryMin, secondaryMax);
                }

                // Special handling for specific roles
                if (roleData.id === 'complete_author') {
                    stats.creativity = this._generateStat(primaryMin, primaryMax); // Primary
                    stats.escrita = this._generateStat(secondaryMin, secondaryMax - 10); // Balanced
                    stats.desenho = this._generateStat(secondaryMin, secondaryMax - 10); // Balanced
                }
                if (roleData.id === 'mangaka') {
                    stats.escrita = this._generateStat(primaryMin, primaryMax);
                    stats.desenho = this._generateStat(primaryMin - 10, primaryMax - 10); // Also high
                }
            }
            
            experience = Math.floor(Math.random() * (age - 17));

            // --- Name, Gender, and Face Generation ---
            // This now expects NamesDatabase.getRandomName() to return an object: { name: "...", gender: "..." }
            const nameData = NamesDatabase.getRandomName();
            const name = nameData.name;
            const gender = nameData.gender;
            const randomIndex = Math.floor(Math.random() * 80); // 0-79 for the new API
            const faceImageUrl = `https://xsgames.co/randomusers/assets/avatars/${gender}/${randomIndex}.jpg`;

            // 3. Apply trait modifiers
            this._applyTraitModifiers(stats, trait.id);
            // 4. Final cleanup: ensure stats are within 0-99
            for (const key in stats) {
                stats[key] = Math.min(99, Math.max(0, Math.round(stats[key])));
            }

            const totalStats = Object.values(stats).reduce((sum, val) => sum + val, 0);
            let salary = Math.floor((totalStats * 6 + experience * 50) / 50) * 50;
            if (roleData.category === 'beginner') {
                salary = Math.floor(salary * 0.4); // Beginners are cheaper
            }

            const candidate = {
                id: 'emp_' + Date.now() + Math.random(),
                name: name,
                age: age,
                gender: gender,
                faceImage: faceImageUrl,
                role: roleData.name, // Keep for display legacy, but roleId is the new standard
                roleId: roleData.id,
                stats: stats,
                baseStats: { ...stats },
                salary: salary,
                experience: experience,
                traitId: trait.id,
                monthsOwed: 0,
                hasAskedForRaise: false,
                isDirector: false,
                canFire: true
            };
            Game.company.candidatesForHire.push(candidate);
        }

        Game.log(`🔎 Sua equipe de RH encontrou ${numCandidates} novos candidatos.`);
        UI.refresh();
        return true;
    },

    _generateStat: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    _applyTraitModifiers: function(stats, traitId) {
        switch (traitId) {
            case 'creative':
                stats.creativity *= 1.3;
                stats.discipline *= 0.8;
                break;
            case 'perfectionist':
                stats.discipline *= 1.2;
                stats.productivity *= 0.9;
                break;
            case 'communicative':
                stats.relationship *= 1.4;
                stats.ego *= 0.7;
                break;
            case 'competitive':
                stats.productivity *= 1.2;
                stats.ego *= 1.3;
                stats.relationship *= 0.8;
                break;
            case 'lazy':
                stats.productivity *= 0.6;
                stats.discipline *= 0.7;
                break;
        }
    },

    hireEmployee: function(candidateIndex) {
        const candidate = Game.company.candidatesForHire[candidateIndex];
        if (!candidate) {
            console.error("Candidato inválido selecionado.");
            return false;
        }

        // NEW: Check for duplicate name before anything else
        if (this.isDuplicateName(candidate.name)) {
            UIPages.openInfoModal("Nome Duplicado", `Um funcionário com o nome "${candidate.name}" já existe na sua editora. A contratação foi cancelada para evitar duplicatas.`);
            // Remove just this candidate to allow hiring others
            Game.company.candidatesForHire.splice(candidateIndex, 1);
            UI.refresh();
            return false;
        }

        // 1. Check studio capacity
        const unassignedCapacity = CreativeStudioManager.getUnassignedCapacity();
        const unassignedCount = CreativeStudioManager.getUnassignedEmployees().length;

        if (unassignedCount >= unassignedCapacity) {
            UIPages.openInfoModal("Capacidade Insuficiente", `Sua sede principal não tem espaço para novos funcionários não alocados. A capacidade para eles na instalação atual é ${unassignedCapacity}.`);
            return false;
        }

        // 2. Check money for hiring fee
        const hireCost = candidate.salary;
        if (Game.company.money < hireCost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você não tem dinheiro suficiente para contratar! Custo (primeiro salário): R$ ${hireCost.toLocaleString("pt-BR")}`);
            return false;
        }

        Game.company.money -= hireCost;

        // 3. Hire the employee
        const newEmp = { ...candidate };
        newEmp.id = "emp_" + Date.now(); // Give a proper employee ID
        newEmp.studioId = 'unassigned'; // Assign to the unassigned pool
        newEmp.stress = 0; // Starts with no stress
        newEmp.monthsOwed = -1; // Start with a credit of one month, as the hiring cost is the first salary.
        newEmp.relationships = {}; // Initialize relationships object
        newEmp.vacationRequestCooldown = 0;

        Game.company.employees.push(newEmp);
        Game.log(`👤 O(A) profissional ${newEmp.name} (${newEmp.role}) foi contratado(a) com sucesso! Custo do primeiro salário: R$ ${hireCost.toLocaleString("pt-BR")}`);

        // 4. Clear the candidate list
        Game.company.candidatesForHire = [];

        UI.refresh();
        return true;
    },

    hireFreelancer: function(roleId, studioId) {
        const role = this.getRoleById(roleId);
        if (!role) return; // Note: This now uses EmployeeRoles.getById

        const projectCost = 100;
        if (Game.company.money < projectCost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${projectCost.toLocaleString('pt-BR')} para contratar um freelancer para este projeto.`);
            return;
        }

        const studio = CreativeStudioManager.getStudioById(studioId);
        if (!studio) return;

        Game.company.money -= projectCost;

        // [NOVO] Mapeamento de imagens para freelancers
        const freelancerImages = {
            'writer': 'https://i.pinimg.com/736x/54/0c/fc/540cfc23e4cc05f5448621484cbc1391.jpg',
            'penciller': 'https://i.pinimg.com/736x/79/30/db/7930db40fc6579d3f9713e7391c7904c.jpg',
            'arte-finalista': 'https://i.pinimg.com/736x/aa/12/c0/aa12c04da7f9b3fd80a1c96b456ea508.jpg',
            'colorist': 'https://i.pinimg.com/736x/be/19/b6/be19b60fa91f18c2618351028d018070.jpg',
            'cover_artist': 'https://i.pinimg.com/736x/2b/d2/26/2bd22666bf8752a62227d1322fe71358.jpg'
        };

        // Define base stats
        const baseStats = { 
            creativity: 60, productivity: 70, discipline: 50, leadership: 10, ego: 30, relationship: 40,
            escrita: 55,
            desenho: 55,
            coloracao: 55,
            fama: 20
        };

        // Aplica bônus de +10 na área principal do freelancer
        if (role.primaryStat && baseStats.hasOwnProperty(role.primaryStat)) {
            baseStats[role.primaryStat] += 10;
        }

        const freelancer = {
            id: "freelancer_" + Date.now(),
            name: `Freelancer ${role.name}`,
            faceImage: freelancerImages[roleId] || 'img/placeholder_face.png',
            role: role.name,
            roleId: role.id,
            studioId: studio.id,
            salary: 0,
            stats: baseStats,
            isFreelancer: true,
            canFire: false
        };

        Game.company.employees.push(freelancer);
        Game.log(`💼 Um(a) ${role.name} freelancer foi contratado(a) para um projeto no estúdio ${studio.name}. Custo: R$ ${projectCost.toLocaleString('pt-BR')}.`);
        UI.refresh();
    },

    grantVacation: function(employeeId, cost) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return;
    
        Game.company.money -= cost;
        employee.onVacation = true;
        employee.vacationMonthsRemaining = 1; // 1 mês de férias
    
        Game.log(`🌴 ${employee.name} saiu de férias por um mês para se recuperar do estresse. Custo: R$ ${cost.toLocaleString('pt-BR')}.`);
    },
    
    denyVacation: function(employeeId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return;
    
        employee.stress = Math.min(100, (employee.stress || 0) + 15);
        Game.log(`- Você negou o pedido de férias de ${employee.name}. O estresse dele(a) aumentou para ${employee.stress}%.`);
    
        // Chance de demissão
        const quitChance = (employee.stress - 80) / 2; // Até 10% de chance com 100 de estresse
        if (Math.random() * 100 < quitChance) {
            Game.log(`- 😡 Inaceitável! ${employee.name} não suportou a pressão e pediu demissão imediatamente após ter seu pedido de férias negado.`);
            const empIndex = Game.company.employees.findIndex(e => e.id === employeeId);
            if (empIndex > -1) {
                this.fireEmployee(empIndex, true); // Força a demissão sem confirmação
            }
        }
    },

    sendOnVacation: function(employeeId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return false;
    
        if (employee.onVacation) {
            UIPages.openInfoModal("Ação Inválida", `${employee.name} já está de férias.`);
            return false;
        }
    
        const cost = employee.salary;
        if (Game.company.money < cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você não tem dinheiro para pagar as férias do funcionário (Custo: R$ ${cost.toLocaleString('pt-BR')}).`);
            return false;
        }
    
        Game.company.money -= cost;
        employee.onVacation = true;
        employee.vacationMonthsRemaining = 1; // 1 mês de férias
    
        Game.log(`🌴 Por decisão da gerência, ${employee.name} foi enviado(a) em férias remuneradas por um mês. Custo: R$ ${cost.toLocaleString('pt-BR')}.`);
        return true;
    },

    // Changed to handle multiple training slots
    assignToTraining: function(employeeId, attribute) {
        const maxTrainingSlots = 4; // Allow up to 4 employees in training
        if (Game.company.trainingSlots.length >= maxTrainingSlots) {
            UIPages.openInfoModal("Vagas Ocupadas", `O centro de treinamento já está com ${maxTrainingSlots} funcionários. Remova um para adicionar outro.`);
            return false;
        }

        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return false;
        if (employee.inTraining) {
            UIPages.openInfoModal("Já em Treinamento", `${employee.name} já está em treinamento.`);
            return false;
        }
        if (employee.onVacation) {
            UIPages.openInfoModal("Indisponível", `${employee.name} está de férias e não pode ser treinado agora.`);
            return false;
        }

        Game.company.trainingSlots.push({ employeeId, attribute });
        employee.inTraining = true;

        const attributeName = Attributes.getNameById(attribute);
        Game.log(`🎓 ${employee.name} foi designado(a) para um curso intensivo de ${attributeName}.`);
        UI.refresh();
        return true;
    },

    // Changed to handle multiple training slots
    removeFromTraining: function(employeeIdToRemove) {
        const index = Game.company.trainingSlots.findIndex(slot => slot.employeeId === employeeIdToRemove);
        if (index === -1) {
            return;
        }

        const employee = Game.company.employees.find(e => e.id === employeeIdToRemove);
        if (employee) {
            employee.inTraining = false;
            Game.log(`- ${employee.name} concluiu seu treinamento e está de volta ao trabalho.`);
        }

        Game.company.trainingSlots.splice(index, 1);
        UI.refresh();
    },

    processWeeklyTraining: function() {
        if (!Game.company.trainingSlots || Game.company.trainingSlots.length === 0) {
            return;
        }

        const weeklyTrainingCost = 250; // Custo semanal (1000 / 4)

        // Itera sobre os slots de treinamento
        for (let i = Game.company.trainingSlots.length - 1; i >= 0; i--) {
            const slot = Game.company.trainingSlots[i];
            const emp = Game.company.employees.find(e => e.id === slot.employeeId);

            // Pula se o funcionário não for encontrado ou estiver de férias
            if (!emp || emp.onVacation) {
                continue;
            }

            if (Game.company.money < weeklyTrainingCost) {
                Game.log(`- ⚠️ Não foi possível pagar pelo treinamento semanal de ${emp.name} (R$ ${weeklyTrainingCost.toLocaleString('pt-BR')}). O treinamento foi cancelado.`);
                this.removeFromTraining(emp.id); // Remove o funcionário do treinamento
                continue;
            }

            Game.company.money -= weeklyTrainingCost;
            const attr = slot.attribute;
            const gain = 1; // 1 ponto por semana
            
            if (!emp.baseStats) emp.baseStats = { ...emp.stats };
            const max = Math.min(99, (emp.baseStats[attr] || 0) + 20);
            const oldStat = emp.stats[attr] || 0;

            if (oldStat < max) {
                emp.stats[attr] = Math.min(max, oldStat + gain);
                const attributeName = Attributes.getNameById(attr);
                Game.log(`🎓 ${emp.name} treinou ${attributeName} e ganhou +${gain} ponto. Custo semanal: R$ ${weeklyTrainingCost.toLocaleString('pt-BR')}.`);
            }
        }
    },

    createEmployeeFromTemplate: function(template, studioId) {
        const newEmp = { ...template }; // Copy the template data

        // Fill in missing/default properties
        newEmp.id = `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`; // Unique ID
        newEmp.studioId = studioId; // Assign to the correct new studio
        newEmp.stress = 0;
        newEmp.monthsOwed = 0; // They are transferred, not hired, so no salary advance
        newEmp.relationships = {};
        newEmp.canFire = true;
        newEmp.isDirector = false;
        newEmp.hasAskedForRaise = false;
        newEmp.vacationRequestCooldown = 0;

        // Ensure baseStats exists
        if (!newEmp.baseStats && newEmp.stats) {
            newEmp.baseStats = { ...newEmp.stats };
        } else if (!newEmp.baseStats) {
            newEmp.baseStats = {}; // Initialize if stats are also missing
        }

        Game.company.employees.push(newEmp);
    },

    promoteToManagement: function(employeeId, newRoleId) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        const newRole = this.getRoleById(newRoleId);
        if (!employee || !newRole) return;
 
        // Demote the old manager if there is one
        const oldManager = this.getManagementRole(newRoleId);
        if (oldManager) {
            // Force demotion without confirmation. This will correctly restore the old manager's previous role.
            this.demoteManager(oldManager.id, true); 
        } 
 
         // Save the current role before promoting, if it's not a management role
         const isCurrentRoleManagement = ['editor_in_chief', 'financial_director', 'market_director', 'social_media'].includes(employee.roleId);
         employee.previousRole = {
             role: employee.role,
             roleId: employee.roleId
         };
 
        employee.role = newRole.name;
        employee.roleId = newRole.id;
        Game.log(`👔 ${employee.name} foi promovido(a) para ${newRole.name}!`);
        UI.refresh();
    },

    demoteManager: function(employeeId, force = false) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return;

        const oldRole = this.getRoleById(employee.roleId);
        const isManagementRole = ['editor_in_chief', 'financial_director', 'market_director', 'social_media'].includes(employee.roleId);

        if (!isManagementRole) return; // Not a manager

        const performDemotion = () => { 
            let newRole, newRoleId; 
            // Special case for the Director
            if (employee.isDirector) {
                newRole = "Fundador(a)";
                newRoleId = undefined; // Director has no standard roleId
            }
            // Restore previous role if it exists
            else if (employee.previousRole && employee.previousRole.roleId) { 
                newRole = employee.previousRole.role; 
                newRoleId = employee.previousRole.roleId; 
                delete employee.previousRole; // Clean up the saved role 
            } else { 
                const defaultRole = this.getRoleById('writer'); // Fallback role 
                newRole = defaultRole.name; 
                newRoleId = defaultRole.id; 
            } 
            employee.role = newRole; 
            employee.roleId = newRoleId; 
            Game.log(`- ${employee.name} deixou o cargo de ${oldRole.name} e agora é um(a) ${newRole}.`); 
            UI.refresh();
        };

        if (force) {
            performDemotion();
        } else {
            UIPages.openConfirmationModal(
                `Remover do Cargo`,
                `Tem certeza que deseja remover ${employee.name} do cargo de ${oldRole.name}?`,
                performDemotion
            );
        }
    },

    isDuplicateName: function(name) {
        if (!name) return false;
        // Case-insensitive and trims whitespace
        return Game.company.employees.some(e => e.name.trim().toLowerCase() === name.trim().toLowerCase());
    },

    paySalary: function(employeeId, monthsToPay) {
        const employee = Game.company.employees.find(e => e.id === employeeId);
        if (!employee) return;

        monthsToPay = parseInt(monthsToPay, 10);
        if (isNaN(monthsToPay) || monthsToPay <= 0) {
            UIPages.openInfoModal("Valor Inválido", "Número de meses inválido.");
            return;
        }

        const totalCost = employee.salary * monthsToPay;
        if (Game.company.money < totalCost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Dinheiro insuficiente. Você precisa de R$ ${totalCost.toLocaleString('pt-BR')} para pagar ${monthsToPay} mes(es) de salário.`);
            return;
        }

        Game.company.money -= totalCost;
        employee.monthsOwed = (employee.monthsOwed || 0) - monthsToPay;

        const message = monthsToPay > 1 ? `adiantou ${monthsToPay} meses de` : `pagou o`;
        Game.log(`💸 Você ${message} salário para ${employee.name} (R$ ${totalCost.toLocaleString('pt-BR')}).`);
        UI.refresh();
    },

    fireEmployee: function(index, forced = false) {
        const employee = Game.company.employees[index];
        
        if (!employee) return; // Safety check to prevent crash

        if (employee.isDirector) {
            UIPages.openInfoModal("Ação Inválida", "Você não pode demitir o Diretor(a) / Fundador(a)!");
            return;
        }

        const doFire = () => {
            const studioId = employee.studioId;
            Game.company.employees.splice(index, 1);
            Game.log(`🚪 O(A) funcionário(a) ${employee.name} foi demitido(a).`);

            // Recalculate quality for the studio the employee was in
            if (studioId && studioId !== 'unassigned') {
                const studio = CreativeStudioManager.getStudioById(studioId);
                if (studio) CreativeStudioManager.calculateAndSetStudioPrestige(studio);
            }
            
            UI.refresh();
        };

        if (forced) {
            doFire();
        } else {
            UIPages.openConfirmationModal(
                `Demitir ${employee.name}`,
                `Tem certeza que deseja demitir ${employee.name} (${employee.role})?`,
                doFire
            );
        }
    },

    _processDirectorStress: function(director) {
        let stressChange = 1; // Estresse base por gerenciar a empresa
        if (Game.company.money < 20000) stressChange += 2;
        if (Game.company.money < 0) stressChange += 5;

        director.stress = Math.min(100, (director.stress || 0) + stressChange);

        // Delega a verificação do evento para o EventManager
        if (typeof EventManager !== 'undefined') {
            EventManager.checkFounderStress(director);
        }
    },

    _handleStressPenalties: function(emp) {
        if (!emp.stats) return 'ok';

        if (emp.stress >= 100) {
            // A chance to quit, influenced by discipline.
            const discipline = emp.stats.discipline || 50;
            const quitChance = 60 - (discipline / 2.5); // Ranges from 60% (0 discipline) to 20% (100 discipline).
            
            if (Math.random() * 100 < quitChance) {
                Game.log(`- 😫 ESGOTAMENTO! ${emp.name} não aguentou o estresse acumulado e pediu demissão.`);
                return 'quit';
            } else {
                // If they don't quit, they suffer a major productivity hit and get some stress relief.
                Game.log(`- ⚠️ ${emp.name} está à beira de um colapso por estresse, mas decidiu ficar. Sua produtividade foi severamente afetada.`);
                emp.stats.productivity = Math.max(1, Math.floor(emp.stats.productivity * 0.6));
                emp.stress = 80; // Reduce stress significantly as a "close call".
            }
        } else if (emp.stress >= 90) {
            // At 90+, they get a productivity penalty.
            const productivityPenalty = 1 - ((emp.stress - 89) / 100); // Penalty from 1% to 10%
            const oldProd = emp.stats.productivity;
            emp.stats.productivity = Math.max(1, Math.floor(oldProd * productivityPenalty));
            if (emp.stats.productivity < oldProd) {
                Game.log(`- 😥 ${emp.name} está extremamente estressado(a) (${emp.stress}%). Sua produtividade caiu.`);
            }
        }
        return 'ok';
    },

    _handleSalaryPenalties: function(emp) {
        if (emp.monthsOwed >= 3) {
            Game.log(`- ${emp.name} se demitiu por falta de pagamento após ${emp.monthsOwed} meses de atraso.`);
            return 'quit'; // Sinaliza que o funcionário se demitiu
        }

        if (emp.monthsOwed === 2) {
            for (const stat in emp.stats) {
                emp.stats[stat] = Math.max(1, Math.floor(emp.stats[stat] * 0.9));
            }
            Game.log(`- ${emp.name} está desmotivado(a) por atraso no salário (2 meses). Todos os seus atributos diminuíram 10%.`);
        }
        return 'ok';
    },

    _updateSkillGains: function(emp, didParticipate, rolesThisMonth) {
        const isManager = ['editor_in_chief', 'financial_director', 'market_director', 'social_media'].includes(emp.roleId);
        const isLeader = Game.company.creativeStudios.some(s => s.leaderId === emp.id);

        // --- Leadership Gain ---
        if (isManager || isLeader) {
            const maxLeadership = (emp.baseStats.leadership || 0) + 20;
            emp.stats.leadership = Math.min(99, maxLeadership, (emp.stats.leadership || 0) + 1);
        }

        // --- Decay or Gain ---
        if (!didParticipate && !isManager && !isLeader) {
            // Decay for inactivity (less harsh)
            for (const stat in emp.stats) {
                if (stat === 'ego' || stat === 'fama') continue;
                const min = (emp.baseStats[stat] || 0) - 20;
                emp.stats[stat] = Math.max(0, min, (emp.stats[stat] || 0) - 1); // Reduced decay from -5 to -1
            }
        } else if (didParticipate) {
            let learningRate = 1.0;
            const roleData = (typeof EmployeeRoles !== 'undefined') ? EmployeeRoles.getById(emp.roleId) : null;

            if (roleData && roleData.category === 'beginner') {
                if (roleData.id === 'apprentice') learningRate = 3.0;
                else if (roleData.id === 'intern') learningRate = 2.0;
            }

            const gains = { creativity: 0.5, productivity: 1, discipline: 0.5 }; // Reduced general gains
            const roleGains = {
                writer: ['escrita', 'relationship'], artist: ['desenho'], editor: ['leadership', 'discipline'],
                coverArtist: ['desenho', 'coloracao'], colorist: ['coloracao'], inker: ['desenho', 'discipline']
            };

            rolesThisMonth.forEach(role => {
                if (roleGains[role]) {
                    roleGains[role].forEach(statToGain => {
                        gains[statToGain] = (gains[statToGain] || 0) + 2.5; // Increased role-specific gains
                    });
                }
            });

            for (const stat in gains) {
                const max = Math.min(99, (emp.baseStats[stat] || 0) + 20);
                const oldStat = emp.stats[stat] || 0;

                // Diminishing returns: gain is smaller as stat approaches its max potential
                const proximityToMax = (max - oldStat) / (max || 99); // Value from ~1 (far) to 0 (at max)
                const diminishingReturnsFactor = 0.5 + (proximityToMax * 0.5); // Gain is reduced by up to 50%

                const gainAmount = Math.round(gains[stat] * learningRate * diminishingReturnsFactor);
                const newStat = Math.min(99, max, oldStat + gainAmount);

                if (newStat > oldStat && roleData && roleData.category === 'beginner') {
                    Game.log(`🎓 ${emp.name} (${roleData.name}) está aprendendo rápido e melhorou ${stat}!`);
                }
                emp.stats[stat] = newStat;

                // --- Raise Request Check ---
                if (newStat >= max && oldStat < max && !emp.hasAskedForRaise && !emp.isDirector) {
                    EventManager.triggerRaiseRequest(emp);
                    emp.hasAskedForRaise = true;
                }
            }
        }
    },

    _updateFame: function(emp, seriesWorkedOn) {
        const createdChars = Game.company.characters.filter(c => c.creator.startsWith(emp.name));
        const totalCharPop = createdChars.reduce((sum, char) => sum + (char.popularity || 0), 0);
        const lastSeriesPop = seriesWorkedOn.length > 0 ? Math.max(...seriesWorkedOn.map(s => s.popularity || 0)) : 0;
        const fameScore = (totalCharPop + lastSeriesPop) / 2;
        const maxFame = (emp.baseStats.fama || 0) + 20;
        emp.stats.fama = Math.min(99, maxFame, Math.round(fameScore));
    },

    updateEmployeeSkills: function() { // This entire function is replaced
        const activeSeries = Game.company.ongoingSeries.filter(s => s.status === 'active' && !s.isOutsourced);

        // Use a reverse loop to safely remove employees who quit.
        for (let i = Game.company.employees.length - 1; i >= 0; i--) {
            const emp = Game.company.employees[i];
            if (emp.isFreelancer) continue; // Freelancers don't gain skills

            // --- Handle Vacation Status ---
            if (emp.onVacation) {
                if (emp.vacationMonthsRemaining > 0) {
                    emp.vacationMonthsRemaining--;
                    emp.stress = Math.max(0, emp.stress - 50); // Alívio de estresse significativo
                    if (emp.vacationMonthsRemaining === 0) {
                        emp.onVacation = false;
                        Game.log(`- ${emp.name} retornou de suas férias, sentindo-se revigorado(a)!`);
                    }
                }
                continue; // Pula toda a outra lógica para este mês
            }

            // [NOVO] Decrementa o cooldown para pedir férias
            if (emp.vacationRequestCooldown > 0) {
                emp.vacationRequestCooldown--;
            }

            // --- Handle In Training Status ---
            if (emp.inTraining) {
                // O treinamento agora é processado semanalmente. Apenas pulamos as atualizações de trabalho mensais.
                continue;
            }

            // --- 1. Handle Director Stress ---
            if (emp.isDirector) {
                this._processDirectorStress(emp);
                continue; // Pula o resto do loop para o diretor
            }

            // --- 2. Ensure baseStats exists for old saves ---
            if (!emp.baseStats) emp.baseStats = { ...emp.stats };

            // --- 3. Handle Stress Penalties and Quitting ---
            const stressStatus = this._handleStressPenalties(emp);
            if (stressStatus === 'quit') {
                const studioId = emp.studioId;
                Game.company.employees.splice(i, 1); // Remove from array
                if (studioId && studioId !== 'unassigned') {
                    const studio = CreativeStudioManager.getStudioById(studioId);
                    if (studio) CreativeStudioManager.calculateAndSetStudioPrestige(studio);
                }
                continue; // Employee is gone, move to the next one
            }

            // --- 4. Handle Salary Penalties and Quitting ---
            const salaryStatus = this._handleSalaryPenalties(emp);
            if (salaryStatus === 'quit') {
                const studioId = emp.studioId;
                Game.company.employees.splice(i, 1); // Remove from array
                if (studioId && studioId !== 'unassigned') {
                    const studio = CreativeStudioManager.getStudioById(studioId);
                    if (studio) CreativeStudioManager.calculateAndSetStudioPrestige(studio);
                }
                continue; // Employee is gone, move to the next one
            }

            // --- 5. Determine Activity and Roles ---
            const rolesThisMonth = new Set();
            const seriesWorkedOn = activeSeries.filter(series => {
                const team = series.creativeTeam;
                const isParticipant = Object.values(team).includes(emp.id);
                if (isParticipant) {
                    if (team.writerId === emp.id) rolesThisMonth.add('writer');
                    if (team.artistId === emp.id) rolesThisMonth.add('artist');
                    if (team.editorId === emp.id) rolesThisMonth.add('editor');
                    if (team.coverArtistId === emp.id) rolesThisMonth.add('coverArtist');
                    if (team.coloristId === emp.id) rolesThisMonth.add('colorist');
                    if (team.inkerId === emp.id) rolesThisMonth.add('inker');
                }
                return isParticipant;
            });

            // --- 6. Update Skill Gains and Decay ---
            this._updateSkillGains(emp, seriesWorkedOn.length > 0, rolesThisMonth);

            // --- 7. Update Fame ---
            this._updateFame(emp, seriesWorkedOn);
        }

        // Remove freelancers at the end of the month
        const freelancers = Game.company.employees.filter(e => e.isFreelancer);
        if (freelancers.length > 0) Game.log(`💼 O(s) projeto(s) do(s) freelancer(s) foram concluídos.`);
        Game.company.employees = Game.company.employees.filter(e => !e.isFreelancer);
    },
 
    poachEmployee: function(competitorId, employeeId) {
        const unassignedCapacity = CreativeStudioManager.getUnassignedCapacity();
        const unassignedCount = CreativeStudioManager.getUnassignedEmployees().length;
        if (unassignedCount >= unassignedCapacity) {
            UIPages.openInfoModal("Capacidade Insuficiente", `Sua sede principal não tem espaço para novos funcionários não alocados. A capacidade para eles na instalação atual é ${unassignedCapacity}.`);
            return;
        }
 
        const competitorState = AIManager.getCompetitorState(competitorId);
        if (!competitorState) {
            UIPages.openInfoModal("Erro", "Concorrente não encontrado.");
            return;
        }
 
        // Find the employee and their studio within the competitor's acquirable studios
        let employeeData = null;
        let studioOfEmployee = null;
        if (competitorState.acquirableStudios) {
            for (const studio of competitorState.acquirableStudios) {
                if (studio.employees) {
                    const foundEmployee = studio.employees.find(e => (e.id && e.id === employeeId) || e.name === employeeId);
                    if (foundEmployee) {
                        employeeData = foundEmployee;
                        studioOfEmployee = studio;
                        break;
                    }
                }
            }
        }
 
        if (!employeeData) {
            UIPages.openInfoModal("Erro", `Funcionário não encontrado na equipe de ${competitorState.name}.`);
            return;
        }
 
        // Check if the player already has a guest version of this employee
        const isAlreadyGuest = Game.company.employees.some(e => e.isGuest && (e.originalId === employeeId || e.name === employeeData.name));
        if (isAlreadyGuest) {
            UIPages.openInfoModal("Ação Inválida", `${employeeData.name} já está trabalhando para você como convidado(a). Você não pode fazer uma proposta permanente enquanto o contrato de projeto estiver ativo.`);
            return;
        }

        const poachCost = (employeeData.salary * 24) + ((employeeData.stats.fama || 0) * 500);
        const negotiationFee = Math.floor(poachCost * 0.1);
 
        if (Game.company.money < poachCost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você não tem fundos para tentar contratar ${employeeData.name}. Você precisa de pelo menos R$ ${poachCost.toLocaleString('pt-BR')} para a oferta e bônus.`);
            return;
        }
 
        const poachMessage = `Tentar contratar ${employeeData.name} da ${competitorState.name}?\n\nIsso custará R$ ${poachCost.toLocaleString('pt-BR')} se for bem-sucedido, ou R$ ${negotiationFee.toLocaleString('pt-BR')} em taxas de negociação se falhar.`;

        UIPages.openConfirmationModal(
            `Fazer Proposta para ${employeeData.name}`,
            poachMessage,
            () => {
                // Success chance calculation
                let successChance = 20; // Base chance
                successChance += (Game.company.prestige - competitorState.prestige); // Difference in prestige
                successChance -= (employeeData.stats.ego / 5); // High ego makes them harder to please
                successChance = Math.max(5, Math.min(95, successChance)); // Clamp between 5% and 95%
        
                if (Math.random() * 100 < successChance) {
                    // SUCCESS
                    Game.company.money -= poachCost;
        
                    // Remove from competitor's studio
                    const employeeIndexInStudio = studioOfEmployee.employees.findIndex(e => (e.id && e.id === employeeId) || e.name === employeeId);
                    if (employeeIndexInStudio > -1) {
                        const [poachedEmployeeData] = studioOfEmployee.employees.splice(employeeIndexInStudio, 1);

                        if (this.isDuplicateName(poachedEmployeeData.name)) {
                            Game.log(`🎉 SUCESSO! ${poachedEmployeeData.name} aceitou sua proposta, mas não foi adicionado(a) para evitar duplicatas de nome. Custo da transferência: R$ ${poachCost.toLocaleString('pt-BR')}.`);
                            UI.refresh();
                            return;
                        }
        
                        const newEmp = { ...poachedEmployeeData };
                        newEmp.id = `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                        newEmp.studioId = 'unassigned';
                        newEmp.stress = 20;
                        newEmp.monthsOwed = 0;
                        newEmp.relationships = {};
                        newEmp.canFire = true;
                        newEmp.isDirector = false;
                        newEmp.hasAskedForRaise = false;
                        newEmp.vacationRequestCooldown = 0;
                        
                        Game.company.employees.push(newEmp);
                        Game.log(`🎉 SUCESSO! ${newEmp.name} aceitou sua proposta e agora faz parte da sua editora! Custo da transferência: R$ ${poachCost.toLocaleString('pt-BR')}.`);
                    }
                } else {
                    // FAILURE
                    Game.company.money -= negotiationFee;
                    Game.log(`- FRACASSO. ${employeeData.name} recusou sua proposta. Você perdeu R$ ${negotiationFee.toLocaleString('pt-BR')} em taxas de negociação.`);
                }
                UI.refresh();
            },
            { confirmText: 'Fazer Proposta', confirmClass: 'primary' }
        );
    },

    inviteForProject: function(competitorId, employeeId) {
        const unassignedCapacity = CreativeStudioManager.getUnassignedCapacity();
        const unassignedCount = CreativeStudioManager.getUnassignedEmployees().length;

        if (unassignedCount >= unassignedCapacity) {
            UIPages.openInfoModal("Capacidade Insuficiente", `Sua sede principal não tem espaço para novos funcionários não alocados. A capacidade para eles na instalação atual é ${unassignedCapacity}.`);
            return;
        }

        const competitorState = AIManager.getCompetitorState(competitorId);
        if (!competitorState) {
            UIPages.openInfoModal("Erro", "Concorrente não encontrado.");
            return;
        }

        // Find the employee within the competitor's acquirable studios
        let employeeData = null;
        if (competitorState.acquirableStudios) {
            for (const studio of competitorState.acquirableStudios) {
                if (studio.employees) {
                    const foundEmployee = studio.employees.find(e => (e.id && e.id === employeeId) || e.name === employeeId);
                    if (foundEmployee) {
                        employeeData = foundEmployee;
                        break;
                    }
                }
            }
        }

        if (!employeeData) {
            UIPages.openInfoModal("Erro", `Funcionário não encontrado na equipe de ${competitorState.name}.`);
            return;
        }

        // Check if the player already has a guest version of this employee
        const isAlreadyGuest = Game.company.employees.some(e => e.isGuest && (e.originalId === employeeId || e.name === employeeData.name));
        if (isAlreadyGuest) {
            UIPages.openInfoModal("Ação Inválida", `${employeeData.name} já está trabalhando para você como convidado(a).`);
            return;
        }

        const invitationCost = employeeData.salary * 6; // 6 months salary as a fee

        if (Game.company.money < invitationCost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${invitationCost.toLocaleString('pt-BR')} para convidar ${employeeData.name} para um projeto.`);
            return;
        }

        const inviteMessage = `Convidar ${employeeData.name} para um projeto de 12 meses na sua editora?\n\nCusto do contrato: R$ ${invitationCost.toLocaleString('pt-BR')}.`;

        UIPages.openConfirmationModal(
            `Convidar ${employeeData.name}`,
            inviteMessage,
            () => {
                // Success chance calculation
                let successChance = 60; // Base chance aumentada
                successChance += (Game.company.prestige - competitorState.prestige) / 4; // Impacto do prestígio reduzido
                successChance -= (employeeData.stats.ego / 10); // Funcionários com ego alto são menos propensos a aceitar projetos paralelos
                successChance = Math.max(15, Math.min(95, successChance)); // Limites ajustados

                if (Math.random() * 100 < successChance) {
                    // SUCCESS
                    Game.company.money -= invitationCost;

                    if (this.isDuplicateName(employeeData.name)) {
                        Game.log(`🤝 CONTRATO ASSINADO! ${employeeData.name} trabalharia para você, mas não foi adicionado(a) como convidado(a) para evitar duplicatas de nome. Custo: R$ ${invitationCost.toLocaleString('pt-BR')}.`);
                        UI.refresh();
                        return;
                    }

                    const guestEmp = { ...employeeData };
                    guestEmp.id = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                    guestEmp.originalId = employeeId;
                    guestEmp.studioId = 'unassigned';
                    guestEmp.isGuest = true;
                    guestEmp.contractDuration = 12;
                    guestEmp.originalOwnerName = competitorState.name;
                    guestEmp.salary = 0;
                    guestEmp.canFire = false;
                    guestEmp.isDirector = false;

                    Game.company.employees.push(guestEmp);
                    Game.log(`🤝 CONTRATO ASSINADO! ${guestEmp.name} trabalhará para você por 12 meses. Custo: R$ ${invitationCost.toLocaleString('pt-BR')}.`);
                } else {
                    // FAILURE
                    Game.log(`- ${employeeData.name} recusou seu convite para o projeto, citando conflitos de agenda.`);
                }
                UI.refresh();
            },
            { confirmText: 'Convidar', confirmClass: 'primary' }
        );
    },

    processGuestContracts: function() {
        if (!Game.company.employees || Game.company.employees.length === 0) return;

        for (let i = Game.company.employees.length - 1; i >= 0; i--) {
            const emp = Game.company.employees[i];
            if (emp.isGuest) {
                emp.contractDuration--;
                if (emp.contractDuration <= 0) {
                    Game.log(`- O contrato de projeto com ${emp.name} (da ${emp.originalOwnerName}) terminou. Ele(a) deixou sua editora.`);
                    Game.company.employees.splice(i, 1);
                }
            }
        }
    }
};