/*
==========================================================
 CÔMICO - COMICS MANAGER v3.0 (Manual Publishing)
==========================================================
*/

const ComicsManager = {
    genres: [
        { id: 'super', name: 'Super-Herói' },
        { id: 'fantasy', name: 'Fantasia' },
        { id: 'scifi', name: 'Ficção Científica' },
        { id: 'noir', name: 'Noir' },
        { id: 'indie', name: 'Indie' },
    ],

    getFormatById: function(formatId) {
        return (typeof FormatData !== 'undefined') ? FormatData.getFormatById(formatId) : null;
    },
    getPeriodicityById: function(periodicityId) {
        return (typeof FormatData !== 'undefined') ? FormatData.getPeriodicityById(periodicityId) : null;
    },

    init: function() {
        if (!Game.company.seals) Game.company.seals = [];
        // Ensure the default seal for the main company exists
        if (!Game.company.seals.some(s => s.id === 'seal_default')) {
            Game.company.seals.push({
                id: 'seal_default',
                name: 'Editora Principal', // Default name for the main company's seal
                ownerId: 'unassigned' // Represents the main company's unassigned characters
            });
        }
    },
    /**
     * [NOVO] Calcula a qualidade de uma edição com base na equipe e sinergia.
     * @param {object} series - O objeto da série.
     * @param {object} team - O objeto da equipe criativa.
     * @returns {object} - Contém a qualidade final e o detalhamento das pontuações.
     */
    _calculateIssueQuality: function(series, team) {
        const getEmployee = (empId) => Game.company.employees.find(e => e.id === empId);
        const getStat = (emp, stat) => emp ? (emp.stats[stat] || 0) : 0;

        const writer = getEmployee(team.writerId);
        const artist = getEmployee(team.artistId);
        const inker = getEmployee(team.inkerId);
        const colorist = getEmployee(team.coloristId);
        const coverArtist = getEmployee(team.coverArtistId);
        const editor = getEmployee(team.editorId);

        // Calcula pontuações individuais (0-100)
        const plotScore = (getStat(writer, 'escrita') * 0.6) + (getStat(writer, 'creativity') * 0.4);
        const dialogueScore = (getStat(writer, 'escrita') * 0.7) + (getStat(writer, 'relationship') * 0.3);
        const artScore = (getStat(artist, 'desenho') * 0.8) + (getStat(artist, 'creativity') * 0.2);
        const inkingScore = (getStat(inker, 'desenho') * 0.6) + (getStat(inker, 'discipline') * 0.4);
        const coverScore = (getStat(coverArtist, 'desenho') * 0.5) + (getStat(coverArtist, 'creativity') * 0.5);
        const editingScore = (getStat(editor, 'discipline') * 0.7) + (getStat(editor, 'creativity') * 0.3);
        
        let colorsScore = 50; // Padrão se não houver colorista
        if (colorist) {
            colorsScore = (getStat(colorist, 'coloracao') * 0.8) + (getStat(colorist, 'creativity') * 0.2);
        }

        const layoutScore = (getStat(editor, 'creativity') * 0.5) + (getStat(artist, 'creativity') * 0.5);

        // Sinergia da Equipe
        let synergyBonus = 0;
        if (writer && artist && editor) {
            const getRelationship = (emp1, emp2) => (emp1 && emp1.relationships && emp1.relationships[emp2.id] !== undefined) ? emp1.relationships[emp2.id] : 0;
            const rel1 = getRelationship(writer, artist);
            const rel2 = getRelationship(writer, editor);
            const rel3 = getRelationship(artist, editor);
            const avgRelationship = (rel1 + rel2 + rel3) / 3;
            synergyBonus = avgRelationship / 20; // Bônus de -5 a +5 pontos
        }

        // [NOVO] Bônus de Afinidade de Gênero
        let genreAffinityBonus = 0;
        const seriesGenre = series.genreId;
        const genreStatMap = {
            'super': ['desenho', 'disciplina'],
            'fantasy': ['creativity', 'escrita'],
            'scifi': ['creativity', 'discipline'],
            'noir': ['escrita', 'desenho'],
            'indie': ['creativity', 'relationship']
        };
        const relevantStats = genreStatMap[seriesGenre] || [];
        if (relevantStats.length > 0) {
            let statSum = 0;
            let statCount = 0;
            const teamMembers = [writer, artist, editor].filter(Boolean); // Core team
            teamMembers.forEach(member => {
                relevantStats.forEach(stat => {
                    statSum += getStat(member, stat);
                    statCount++;
                });
            });
            const avgAffinityStat = statCount > 0 ? statSum / statCount : 50;
            genreAffinityBonus = (avgAffinityStat - 50) / 10; // Bônus de -5 a +5
        }

        const weights = {
            plot: 0.20, dialogue: 0.10, art: 0.20, inking: 0.10,
            colors: 0.10, cover: 0.10, editing: 0.10, layout: 0.10
        };

        const finalQuality = 
            (plotScore * weights.plot) + (dialogueScore * weights.dialogue) +
            (artScore * weights.art) + (inkingScore * weights.inking) +
            (colorsScore * weights.colors) + (coverScore * weights.cover) +
            (editingScore * weights.editing) + (layoutScore * weights.layout) +
            synergyBonus + genreAffinityBonus;

        const randomFactor = (Math.random() * 10) - 5; // Variação de -5 a +5
        
        const qualityScores = {
            plot: Math.round(plotScore), dialogue: Math.round(dialogueScore),
            art: Math.round(artScore), inking: Math.round(inkingScore),
            colors: Math.round(colorsScore), cover: Math.round(coverScore),
            editing: Math.round(editingScore), layout: Math.round(layoutScore),
            synergy: Math.round(synergyBonus),
            genreAffinity: Math.round(genreAffinityBonus) // Para tooltip
        };

        return {
            finalQuality: Math.min(99, Math.max(1, Math.round(finalQuality + randomFactor))),
            qualityScores: qualityScores
        };
    },

    /**
     * [NOVO] Publica uma única edição de uma série do jogador, com base na tiragem definida.
     * @param {string} seriesId - O ID da série a ser publicada.
     * @param {number} printRun - A quantidade de cópias a serem impressas (tiragem).
     */
    publishPlayerIssue: function(seriesId, printRun) {
        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series || series.status !== 'active' || series.isOutsourced) return false;

        const format = this.getFormatById(series.formatId);
        if (!format) return false;

        const isWebcomic = format.id === 'webcomic';

        // [NOVO] Verificação de publicação apressada
        let isRushed = false;
        const lastPub = Game.company.lastPublicationDate;
        if (lastPub && lastPub.day === Game.time.day && lastPub.month === Game.time.month && lastPub.year === Game.time.year) {
            isRushed = true;
            Game.log(`- 🏃‍♂️ A edição foi apressada para publicação no mesmo dia que outra, resultando em uma queda na qualidade.`);
        }

        // [NOVO] Verificação de disponibilidade da equipe
        const team = series.creativeTeam || {};
        const getEmployee = (empId) => Game.company.employees.find(e => e.id === empId);
        const requiredTeamMembers = { writer: getEmployee(team.writerId), artist: getEmployee(team.artistId), inker: getEmployee(team.inkerId), editor: getEmployee(team.editorId), coverArtist: getEmployee(team.coverArtistId) };
        const unavailableMembers = Object.entries(requiredTeamMembers).filter(([role, emp]) => !emp || emp.onVacation || emp.inTraining);

        if (unavailableMembers.length > 0) {
            const unavailableNames = unavailableMembers.map(([role, emp]) => emp ? emp.name : `Membro Faltando (${role})`).join(', ');
            UIPages.openInfoModal("Equipe Indisponível", `Não é possível publicar. Os seguintes membros da equipe estão indisponíveis (férias, treinamento ou não alocados): ${unavailableNames}.`);
            return false;
        }

        let printingCost = 0;
        if (!isWebcomic) {
            printRun = parseInt(printRun, 10);
            if (isNaN(printRun) || printRun <= 0) {
                UIPages.openInfoModal("Tiragem Inválida", "Por favor, insira um número válido de cópias para imprimir.");
                return false;
            }

            printingCost = printRun * format.cost;
            if (Game.company.money < printingCost) {
                UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${printingCost.toLocaleString('pt-BR')} para imprimir ${printRun.toLocaleString('pt-BR')} cópias, mas você só tem R$ ${Game.company.money.toLocaleString('pt-BR')}.`);
                return false;
            }
            Game.company.money -= printingCost;
        }

        // --- Lógica de Vendas e Qualidade ---
        const { finalQuality, qualityScores } = this._calculateIssueQuality(series, team);
        let quality = finalQuality;

        if (isRushed) {
            quality = Math.floor(quality * 0.8); // Penalidade de 20% na qualidade por apressar
            qualityScores.rushPenalty = -20; // Para exibição opcional
        }

        const getFame = (empId) => {
            const emp = getEmployee(empId);
            return emp ? (emp.stats.fama || 0) : 0;
        };
        const totalFame = getFame(team.writerId) + getFame(team.artistId) + getFame(team.coverArtistId) + getFame(team.inkerId);

        let potentialSales = 0;
        potentialSales += series.popularity * 75; // Bônus de popularidade da série
        potentialSales += Game.company.fans / 20; // Bônus da base de fãs da editora
        
        const prestigeMultiplier = 1 + (Game.company.prestige / 200);
        potentialSales *= prestigeMultiplier;

        const fameMultiplier = 1 + (totalFame / 500);
        potentialSales *= fameMultiplier;

        potentialSales *= (0.85 + Math.random() * 0.3); // Variação de +/- 15%

        // [NOVO] Aplica tendências de mercado
        if (typeof TrendsManager !== 'undefined') {
            const genreMultiplier = TrendsManager.getGenreMultiplier(series.genreId);
            const globalMultiplier = TrendsManager.getGlobalMultiplier();
            potentialSales *= genreMultiplier;
            potentialSales *= globalMultiplier;
        }

        const finalSales = isWebcomic ? Math.floor(potentialSales) : Math.min(printRun, Math.floor(potentialSales));
        const isSoldOut = !isWebcomic && finalSales === printRun && printRun < Math.floor(potentialSales);

        const revenue = finalSales * format.price;
        const cost = printingCost; // Custo total agora é o custo de impressão
        const profit = revenue - cost;

        series.currentIssue++;

        // [NOVO] Lógica para Webtoon - Ganho de popularidade aumentado
        const basePopularityGain = Math.floor(quality / 25);
        let popularityGain = basePopularityGain;
        if (series.formatId === 'webcomic') {
            popularityGain = Math.floor(popularityGain * 1.5); // 50% mais popularidade
            if (popularityGain > basePopularityGain) {
                Game.log(`📱 Por ser um Webcomic, a série "${series.baseTitle}" ganhou popularidade extra!`);
            }
        }
        series.popularity = Math.min(99, series.popularity + popularityGain);
        series.lastPublishedDate = { ...Game.time }; // Atualiza a data da última publicação
        series.isLate = false; // Reseta o status de atraso

        const issueData = {
            issue: series.currentIssue, quality: quality, sales: finalSales,
            tiragem: isWebcomic ? 0 : printRun, revenue: revenue, cost: cost, profit: profit, isSoldOut: isSoldOut,
            potentialSales: Math.floor(potentialSales),
            qualityScores: qualityScores
        };

        if (!series.history) series.history = [];
        series.history.push(issueData);
        series.totalSales = (series.totalSales || 0) + finalSales;
        series.totalRevenue = (series.totalRevenue || 0) + profit;

        if (isWebcomic) {
            Game.log(`💻 Edição #${series.currentIssue} do webcomic "${series.baseTitle}" foi publicada! Leitores: ${finalSales.toLocaleString('pt-BR')}.`);
        } else {
            Game.log(`📖 Edição #${series.currentIssue} de "${series.baseTitle}" publicada! Vendas: ${finalSales.toLocaleString('pt-BR')} de ${printRun.toLocaleString('pt-BR')}. Lucro: R$ ${profit.toLocaleString('pt-BR')}.`);
        }
        if (isSoldOut) {
            Game.log(`🔥 ESGOTOU! A edição de "${series.baseTitle}" vendeu todas as cópias impressas!`);
        }

        // [NOVO] Atualiza a data da última publicação
        Game.company.lastPublicationDate = { ...Game.time };
        UI.refresh();
        return true;
    },

    /**
     * [NOVO] Verifica se as séries do jogador estão sendo publicadas no prazo.
     * Deve ser chamado periodicamente (ex: semanalmente).
     */
    checkPublicationSchedules: function() {
        const ongoingPlayerSeries = Game.company.ongoingSeries.filter(s => s.status === 'active' && !s.isOutsourced);
        if (ongoingPlayerSeries.length === 0) return;

        const getTotalDays = (time) => (time.year * 365) + (time.month * 31) + time.day;
        const currentTotalDays = getTotalDays(Game.time);

        ongoingPlayerSeries.forEach(series => {
            if (!series.lastPublishedDate) {
                series.lastPublishedDate = { ...Game.time }; // Define a data inicial se não existir
                return;
            }

            const periodicity = this.getPeriodicityById(series.periodicityId);
            if (!periodicity) return;

            const daysSincePublication = currentTotalDays - getTotalDays(series.lastPublishedDate);
            // Use the deadline from the new periodicity object
            const deadline = periodicity.deadline;

            if (daysSincePublication > deadline && !series.isLate) {
                series.isLate = true;
                series.popularity = Math.max(0, series.popularity - 1);
                Game.company.fans = Math.max(0, Game.company.fans - 50);
                Game.log(`⏰ A série "${series.baseTitle}" está atrasada! Os fãs estão ficando impacientes. (-1 Pop, -50 Fãs)`);
                UI.refresh();
            }
        });
    },

    /**
     * [MODIFICADO] Adiciona propriedades necessárias ao lançar uma nova série.
     * Esta é uma representação da sua função existente.
     */
    launchNewSeries: function(title, genre, formatId, periodicityId, character, writerId, artistId, editorId, coverArtistId, coloristId, inkerId, studioId, incentiveId) {
        // ... (sua lógica existente para validar e criar a série)
        // [CORREÇÃO] Busca o nome do estúdio para armazenar junto com os dados da série.
        let studioName = 'Funcionários Não Alocados';
        if (studioId !== 'unassigned' && typeof CreativeStudioManager !== 'undefined') {
            const studio = CreativeStudioManager.getStudioById(studioId);
            if (studio) {
                studioName = studio.name;
            }
        }
        const newSeries = {
            // ... (propriedades existentes da série)
            id: 'series_' + Date.now(),
            baseTitle: title,
            genreId: genre,
            formatId: formatId,
            periodicityId: periodicityId,
            character: character,
            studioId: studioId,
            studioName: studioName,
            creativeTeam: { writerId, artistId, editorId, coverArtistId, coloristId, inkerId },
            status: 'active',
            currentIssue: 0,
            popularity: 10,
            history: [],
            // [NOVO] Adicionar estas propriedades
            lastPublishedDate: { ...Game.time },
            isLate: false,
            isOutsourced: false, // Assumindo que esta função é para séries internas
            lastCollectedIssue: 0
        };

        // Simulação de que a função original existe e funciona
        if (!title.trim()) {
            UIPages.openInfoModal("Título Necessário", "A série precisa de um título para ser lançada.");
            return false;
        }

        if (!writerId || !artistId || !editorId || !coverArtistId || !inkerId) {
             UIPages.openInfoModal("Equipe Incompleta", "Uma série precisa de, no mínimo, um roteirista, desenhista, arte-finalista, capista e editor.");
             return false;
        }

        Game.company.ongoingSeries.push(newSeries);
        Game.log(`🚀 A nova série "${title}" foi lançada!`);
        UI.refresh();
        return true;
    },

    /**
     * [NOVO] Calcula o limite máximo de séries ativas que o jogador pode ter.
     * @returns {number} O número máximo de séries.
     */
    getMaxSeriesLimit: function() {
        const baseLimit = 3;
        let bonus = 0;

        const editorInChief = (typeof EmployeeManager !== 'undefined') ? EmployeeManager.getManagementRole('editor_in_chief') : null;
        if (editorInChief) {
            // Liderança do Editor-Chefe aumenta o limite
            bonus += Math.floor((editorInChief.stats.leadership || 0) / 20);
        }

        const marketDirector = (typeof EmployeeManager !== 'undefined') ? EmployeeManager.getManagementRole('market_director') : null;
        if (marketDirector) {
            // Produtividade do Diretor Editorial também aumenta
            bonus += Math.floor((marketDirector.stats.productivity || 0) / 25);
        }

        return baseLimit + bonus;
    },

    cancelSeries: function(seriesId, silent = false) {
        const seriesIndex = Game.company.ongoingSeries.findIndex(s => s.id === seriesId);
        if (seriesIndex === -1) return;

        const series = Game.company.ongoingSeries[seriesIndex];
        series.status = 'cancelled';
        
        if (!silent) {
            Game.log(`🚫 A série "${series.baseTitle}" foi cancelada.`);
            UIPages.openInfoModal("Série Cancelada", `A publicação de "${series.baseTitle}" foi encerrada.`);
        }
        UI.refresh();
    },

    changeSeriesTeamAndStudio: function(seriesId, newStudioId, newWriterId, newArtistId, newEditorId, newCoverArtistId, newColoristId, newInkerId) {
        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series) return false;

        if (!newWriterId || !newArtistId || !newEditorId || !newCoverArtistId || !newInkerId) {
            UIPages.openInfoModal("Equipe Incompleta", "Uma série precisa de, no mínimo, um roteirista, desenhista, arte-finalista, capista e editor.");
            return false;
        }

        const studio = (typeof CreativeStudioManager !== 'undefined') ? CreativeStudioManager.getStudioById(newStudioId) : { name: 'Não Alocados' };

        series.studioId = newStudioId;
        series.studioName = studio ? studio.name : 'Não Alocados';
        series.creativeTeam = {
            writerId: newWriterId,
            artistId: newArtistId,
            editorId: newEditorId,
            coverArtistId: newCoverArtistId,
            coloristId: newColoristId,
            inkerId: newInkerId
        };

        if (series.status === 'paused') {
            series.status = 'active';
            series.isLate = false;

            // [NOVO] Define a data de publicação para séries recém-adquiridas
            // para um mês antes da aquisição, tornando-as imediatamente publicáveis.
            if (series.acquisitionDate) {
                let newDate = { ...series.acquisitionDate };
                newDate.month -= 1;
                if (newDate.month < 1) {
                    newDate.month = 12;
                    newDate.year -= 1;
                }
                series.lastPublishedDate = newDate;
                delete series.acquisitionDate; // Remove a flag para não ser usada novamente
            } else {
                series.lastPublishedDate = { ...Game.time }; // Comportamento padrão
            }
            Game.log(`🔄 A série "${series.baseTitle}" foi reativada com uma nova equipe!`);
        } else {
            Game.log(`🔄 A equipe da série "${series.baseTitle}" foi alterada.`);
        }

        UI.refresh();
        return true;
    },

    commissionSeries: function(character, genre, competitorId) {
        const cost = 50000;
        if (Game.company.money < cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${cost.toLocaleString('pt-BR')} para comissionar uma série.`);
            return;
        }

        const competitor = (typeof AIManager !== 'undefined') ? AIManager.getCompetitorState(competitorId) : null;
        if (!competitor) {
            UIPages.openInfoModal("Erro", "Concorrente não encontrado.");
            return;
        }

        Game.company.money -= cost;

        const newSeries = {
            id: 'series_comm_' + Date.now(),
            baseTitle: `${character} por ${competitor.name}`,
            status: 'active',
            isOutsourced: true,
            studioName: competitor.name,
            studioId: competitor.id,
            character: character,
            genreId: genre,
            formatId: 'mensal', // Assume-se mensal para comissões
            periodicityId: 'monthly', // Assume-se mensal para comissões
            currentIssue: 0,
            popularity: 15,
            history: [],
            creativeTeam: {} // Equipe é gerenciada pela IA
        };

        Game.company.ongoingSeries.push(newSeries);
        Game.log(`🤝 Você comissionou a série "${newSeries.baseTitle}" para a editora ${competitor.name}. Custo: R$ ${cost.toLocaleString('pt-BR')}.`);
        UI.refresh();
    },

    randomPublishByEmployee: function() { // Implementação da função
        // 1. Verificar pré-requisitos
        if (!Game.company.characters || Game.company.characters.length === 0) {
            UIPages.openInfoModal("Personagem Necessário", "Você precisa criar pelo menos um personagem na aba 'Personagens' antes de poder lançar uma série!");
            return;
        }

        const allEmployees = Game.company.employees.filter(e => !e.isFreelancer && !e.onVacation && !e.inTraining);
        if (allEmployees.length < 1) { // Mínimo de 1 funcionário
            UIPages.openInfoModal("Equipe Insuficiente", "Você precisa de pelo menos 1 funcionário disponível (não freelancer, de férias ou em treinamento) para lançar uma série aleatória.");
            return;
        }

        // 2. Selecionar Estúdio/Pool
        let studioId;
        let employeesForSelection = [];
        const creativeStudios = Game.company.creativeStudios.filter(s => CreativeStudioManager.getEmployeesForStudio(s.id).length >= 1); // Apenas estúdios com equipe suficiente

        if (creativeStudios.length > 0) {
            const randomStudio = creativeStudios[Math.floor(Math.random() * creativeStudios.length)];
            studioId = randomStudio.id;
            employeesForSelection = CreativeStudioManager.getEmployeesForStudio(studioId);
        } else {
            studioId = 'unassigned';
            employeesForSelection = CreativeStudioManager.getUnassignedEmployees().filter(e => !e.onVacation && !e.inTraining);
            if (employeesForSelection.length < 1) {
                UIPages.openInfoModal("Equipe Insuficiente", "Não há estúdios criativos com equipe suficiente e nem funcionários não alocados o bastante para lançar uma série aleatória.");
                return;
            }
        }

        // 3. Selecionar Personagem
        const studioOwnedSeals = (Game.company.seals || []).filter(s => s.ownerId === studioId);
        const studioOwnedSealIds = new Set(studioOwnedSeals.map(s => s.id));
        const companyOwnedSeals = (Game.company.seals || []).filter(s => s.ownerId === 'unassigned');
        const companyOwnedSealIds = new Set(companyOwnedSeals.map(s => s.id));
        const allAccessibleSealIds = new Set([...studioOwnedSealIds, ...companyOwnedSealIds]);
        const availableChars = (Game.company.characters || []).filter(c => allAccessibleSealIds.has(c.sealId));

        if (availableChars.length === 0) {
            UIPages.openInfoModal("Personagem Necessário", `Não há personagens disponíveis para o estúdio/pool selecionado (${studioId === 'unassigned' ? 'Funcionários Não Alocados' : CreativeStudioManager.getStudioById(studioId).name}).`);
            return;
        }
        const randomCharacter = availableChars[Math.floor(Math.random() * availableChars.length)];

        // 4. Selecionar Gênero, Formato, Periodicidade
        const randomGenre = ComicsManager.genres[Math.floor(Math.random() * ComicsManager.genres.length)];
        const randomFormat = FormatData.formats[Math.floor(Math.random() * FormatData.formats.length)];
        const randomPeriodicity = FormatData.periodicities[Math.floor(Math.random() * FormatData.periodicities.length)];

        // 5. Atribuir Equipe
        let team = {};
        let availableTeamMembers = [...employeesForSelection]; // Copia para não modificar o original

        const assignRandomEmployee = (roleFilter = null) => {
            const eligible = availableTeamMembers.filter(emp => {
                if (!roleFilter) return true;
                const roleData = EmployeeRoles.getById(emp.roleId);
                return roleData && roleData.id === roleFilter;
            });
            if (eligible.length > 0) {
                const selected = eligible[Math.floor(Math.random() * eligible.length)];
                availableTeamMembers = availableTeamMembers.filter(e => e.id !== selected.id); // Remove para evitar duplicidade
                return selected.id;
            }
            // Fallback: if no specific role, just pick any available
            if (availableTeamMembers.length > 0) {
                const selected = availableTeamMembers[Math.floor(Math.random() * availableTeamMembers.length)];
                availableTeamMembers = availableTeamMembers.filter(e => e.id !== selected.id);
                return selected.id;
            }
            return null;
        };

        team.writerId = assignRandomEmployee('writer');
        team.artistId = assignRandomEmployee('penciller');
        team.editorId = assignRandomEmployee('editor');
        team.coverArtistId = assignRandomEmployee('cover_artist');
        team.inkerId = assignRandomEmployee('arte-finalista');
        team.coloristId = Math.random() < 0.5 ? assignRandomEmployee('colorist') : null; // Colorista opcional

        // Se faltar alguém, tenta preencher com qualquer um disponível
        if (!team.writerId) team.writerId = assignRandomEmployee();
        if (!team.artistId) team.artistId = assignRandomEmployee();
        if (!team.editorId) team.editorId = assignRandomEmployee();
        if (!team.coverArtistId) team.coverArtistId = assignRandomEmployee();
        if (!team.inkerId) team.inkerId = assignRandomEmployee();

        // [NOVO] Se ainda faltarem funções essenciais, preenche com o(s) funcionário(s) já selecionado(s).
        // Isso garante que a série possa ser lançada mesmo com uma equipe muito pequena (até mesmo 1 pessoa).
        const assignedIds = Object.values(team).filter(id => id !== null && id !== undefined);
        if (assignedIds.length > 0) {
            const getFallbackId = () => assignedIds[Math.floor(Math.random() * assignedIds.length)];
            if (!team.writerId) team.writerId = getFallbackId();
            if (!team.artistId) team.artistId = getFallbackId();
            if (!team.editorId) team.editorId = getFallbackId();
            if (!team.coverArtistId) team.coverArtistId = getFallbackId();
            if (!team.inkerId) team.inkerId = getFallbackId();
        }

        // 6. Gerar Título Aleatório
        const randomTitle = `${randomCharacter.name}: ${randomGenre.name} Adventures`;

        // 7. Lançar a Série
        const success = this.launchNewSeries(
            randomTitle, randomGenre.id, randomFormat.id, randomPeriodicity.id, randomCharacter.name,
            team.writerId, team.artistId, team.editorId, team.coverArtistId, team.coloristId, team.inkerId,
            studioId, 'none' // Sem incentivo cultural por padrão
        );
        if (success) {
            Game.log(`🎲 A equipe lançou a série aleatória "${randomTitle}"!`);
        }
    },

    /**
     * [NOVO] Cria e publica uma edição de coletânea (encadernado).
     * @param {string} seriesId - O ID da série.
     * @param {string} collectionTitle - O título da coletânea.
     * @param {number} printRun - A tiragem.
     */
    createCollectedEdition: function(seriesId, collectionTitle, printRun) {
        const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
        if (!series) return false;

        const issuesToCollect = series.history.slice(series.lastCollectedIssue || 0);
        if (issuesToCollect.length < 6) {
            UIPages.openInfoModal("Poucas Edições", "São necessárias pelo menos 6 edições desde a última coletânea para criar uma nova.");
            return false;
        }

        printRun = parseInt(printRun, 10);
        if (isNaN(printRun) || printRun <= 0) {
            UIPages.openInfoModal("Tiragem Inválida", "Por favor, insira um número válido de cópias.");
            return false;
        }

        const collectionCostPerUnit = 4.50; // Custo de produção maior
        const collectionPrice = 19.99; // Preço de venda maior
        const totalCost = printRun * collectionCostPerUnit;

        if (Game.company.money < totalCost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${totalCost.toLocaleString('pt-BR')} para imprimir esta coletânea.`);
            return false;
        }

        Game.company.money -= totalCost;

        // Cálculo de vendas
        const avgQuality = issuesToCollect.reduce((sum, issue) => sum + issue.quality, 0) / issuesToCollect.length;
        let potentialSales = (series.popularity * 150) + (Game.company.fans / 15);
        potentialSales *= (1 + (avgQuality / 150)); // Bônus pela qualidade média do arco
        potentialSales *= (0.8 + Math.random() * 0.4); // Variação

        const finalSales = Math.min(printRun, Math.floor(potentialSales));
        const revenue = finalSales * collectionPrice;
        const profit = revenue - totalCost;

        const newCollection = {
            id: `col_${Date.now()}`,
            seriesId: series.id,
            title: collectionTitle,
            sales: finalSales,
            printRun: printRun,
            profit: profit
        };

        Game.company.collectedEditions.push(newCollection);
        series.lastCollectedIssue = series.currentIssue;
        Game.company.prestige += 2; // Bônus de prestígio por lançar um encadernado
        Game.log(`📚 A coletânea "${collectionTitle}" foi publicada! Vendas: ${finalSales.toLocaleString('pt-BR')}. Lucro: R$ ${profit.toLocaleString('pt-BR')}. (+2 Prestígio)`);
        return true;
    },

    getSealsForOwner: function(ownerId) {
        if (!Game.company.seals) Game.company.seals = [];
        return Game.company.seals.filter(s => s.ownerId === ownerId);
    },

    createSeal: function(name, ownerId) {
        if (!Game.company.seals) Game.company.seals = [];
        const newSeal = { id: `seal_${Date.now()}`, name: name, ownerId: ownerId };
        Game.company.seals.push(newSeal);
        Game.log(`🏷️ O selo "${name}" foi criado.`);
        UI.refresh();
    },

    dissolveSeal: function(sealId) {
        UIPages.openInfoModal("Função em Desenvolvimento", "Esta funcionalidade ainda não foi implementada.");
    },

    forgetSeal: function(sealId) {
        UIPages.openInfoModal("Função em Desenvolvimento", "Esta funcionalidade ainda não foi implementada.");
    },

    moveCharacterToSeal: function(characterId, newSealId) {
        const character = Game.company.characters.find(c => c.id === characterId);
        if (character) {
            character.sealId = newSealId;
            Game.log(`📦 O personagem "${character.name}" foi movido para um novo selo.`);
            UI.refresh();
        }
    },

    moveSealToOwner: function(sealId, newOwnerId) {
        const seal = Game.company.seals.find(s => s.id === sealId);
        if (seal) {
            seal.ownerId = newOwnerId;
            Game.log(`📦 O selo "${seal.name}" foi transferido para um novo proprietário.`);
            UI.refresh();
        }
    }
};