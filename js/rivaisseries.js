/*
==========================================================
 CÔMICO - COMPETITOR SERIES MANAGER v1.0
==========================================================
*/

const CompetitorSeriesManager = {

    // --- Private Helper: Generates a random employee for a rival studio ---
    _generateRivalEmployee: function(studioId) {
        const hirableRoles = EmployeeRoles.list.filter(r => r.category === 'production' || r.category === 'editorial');
        const roleData = hirableRoles[Math.floor(Math.random() * hirableRoles.length)];
        // This now expects NamesDatabase.getRandomName() to return an object: { name: "...", gender: "..." }
        const nameData = NamesDatabase.getRandomName();
        const name = nameData.name;
        const gender = nameData.gender;
        const age = Math.floor(Math.random() * (45 - 23 + 1)) + 23; // Age between 23 and 45
        const randomIndex = Math.floor(Math.random() * 80);
        const faceImageUrl = `https://xsgames.co/randomusers/assets/avatars/${gender}/${randomIndex}.jpg`;

        const stats = {
            creativity: Math.floor(Math.random() * 50) + 20, productivity: Math.floor(Math.random() * 50) + 20,
            discipline: Math.floor(Math.random() * 50) + 20, leadership: Math.floor(Math.random() * 40) + 10,
            ego: Math.floor(Math.random() * 50) + 10, relationship: Math.floor(Math.random() * 50) + 20,
            escrita: Math.floor(Math.random() * 50) + 20, desenho: Math.floor(Math.random() * 50) + 20,
            coloracao: Math.floor(Math.random() * 50) + 20, fama: Math.floor(Math.random() * 30)
        };
        return {
            id: 'rival_emp_' + Date.now() + Math.random(),
            name: name,
            age: age,
            gender: gender,
            faceImage: faceImageUrl,
            roleId: roleData.id,
            stats: stats,
            salary: Math.floor(Object.values(stats).reduce((s, v) => s + v, 0) * 3),
            studioId: studioId
        };
    },

    // --- Private Helper: Ensures rival studios have staff if they start empty ---
    _ensureStudioStaff: function(studios) {
        studios.forEach(studio => {
            if (!studio.employees || studio.employees.length === 0) {
                studio.employees = Array.from({ length: Math.floor(Math.random() * 3) + 2 }, () => this._generateRivalEmployee(studio.id)); // 2 to 4 employees
            }
        });
    },

    // --- Private Helper: Calculates quality scores for a competitor's series ---
    _calculateQualityScores: function(w, a, e, ca, co, ink) {
        const scores = { plot: 0, dialogue: 0, art: 0, layout: 0, cover: 0, colors: 0, editing: 0, inking: 0 };
        const getStat = (emp, stat) => (emp && emp.stats && emp.stats[stat]) ? emp.stats[stat] : 0;
        scores.plot = ((getStat(w, 'escrita') + getStat(w, 'creativity')) / 2 + (getStat(e, 'leadership') + getStat(e, 'discipline')) / 2) / 2;
        scores.dialogue = (getStat(w, 'escrita') + getStat(w, 'relationship')) / 2;
        scores.art = (getStat(a, 'desenho') + getStat(a, 'creativity')) / 2;
        scores.layout = ((getStat(a, 'discipline') + getStat(a, 'productivity')) / 2 + (getStat(e, 'discipline') + getStat(e, 'productivity')) / 2) / 2;
        scores.cover = ca ? ((getStat(ca, 'desenho') + getStat(ca, 'coloracao')) / 2) : (scores.art * 0.5);
        scores.colors = co ? ((getStat(co, 'coloracao') + getStat(co, 'productivity')) / 2) : 0;
        scores.inking = ink ? ((getStat(ink, 'discipline') + getStat(ink, 'desenho')) / 2) : 0;
        scores.editing = (getStat(e, 'discipline') + getStat(e, 'leadership')) / 2;
        for (const key in scores) { scores[key] = Math.min(99, Math.max(0, Math.round(scores[key]))); }
        return scores;
    },

    // --- Character Acquisition Logic ---
    buyCharacter: function(competitorId, characterId) {
        const competitor = AIManager.getCompetitorState(competitorId);
        if (!competitor || !competitor.characters) return;

        const charIndex = competitor.characters.findIndex(c => c.id === characterId);
        if (charIndex === -1) {
            UIPages.openInfoModal("Erro", "Personagem não encontrado.");
            return;
        }
        const character = competitor.characters[charIndex];

        // Cost calculation: based on popularity, prestige, and a random factor
        const baseCost = (character.popularity * 5000) + (competitor.prestige * 2000);
        const finalCost = Math.floor(baseCost * (0.8 + Math.random() * 0.4)); // +/- 20% variation

        const message = `Comprar os direitos totais de "${character.name}" da ${competitor.name} por R$ ${finalCost.toLocaleString('pt-BR')}? Esta ação é permanente e cancelará as séries atuais do personagem na editora concorrente.`;
        UIPages.openConfirmationModal(
            `Comprar Direitos de ${character.name}`,
            message,
            () => {
                if (Game.company.money < finalCost) {
                    UIPages.openInfoModal("Dinheiro Insuficiente", "Você não tem dinheiro suficiente para comprar os direitos deste personagem.");
                    return;
                }

                Game.company.money -= finalCost;
                competitor.cash += finalCost; // The rival gets the money

                // Move character from competitor to player
                const [boughtChar] = competitor.characters.splice(charIndex, 1);

                // Also cancel any of the competitor's series featuring this character
                if (competitor.ongoingSeries) {
                    for (let i = competitor.ongoingSeries.length - 1; i >= 0; i--) {
                        if (competitor.ongoingSeries[i].characterId === boughtChar.id) {
                            const cancelledSeries = competitor.ongoingSeries.splice(i, 1)[0];
                            Game.log(`- Com a compra de ${boughtChar.name}, a série "${cancelledSeries.baseTitle}" da ${competitor.name} foi cancelada.`);
                        }
                    }
                }

                // Clean up the character object for the player
                boughtChar.isLicensed = false;
                delete boughtChar.ownerId;
                delete boughtChar.originalId;
                boughtChar.sealId = null; // Player needs to assign it to a seal

                if (!Game.company.characters) Game.company.characters = [];
                Game.company.characters.push(boughtChar);

                Game.log(`💰 Você comprou os direitos de "${boughtChar.name}"! O personagem agora é seu e precisa ser alocado a um selo.`);
                UI.refresh();
                UI.closeModal(); // Close the competitor modal
            },
            { confirmText: 'Comprar', confirmClass: 'primary' }
        );
    },

    licenseCharacter: function(competitorId, characterId) {
        const competitor = AIManager.getCompetitorState(competitorId);
        if (!competitor || !competitor.characters) return;

        const character = competitor.characters.find(c => c.id === characterId);
        if (!character) {
            UIPages.openInfoModal("Erro", "Personagem não encontrado.");
            return;
        }

        // Check if already licensed
        const isAlreadyLicensed = Game.company.characters.some(c => c.isLicensed && c.originalId === character.id);
        if (isAlreadyLicensed) {
            UIPages.openInfoModal("Licença Existente", `Você já possui uma licença para "${character.name}".`);
            return;
        }

        // Cost calculation: a one-time fee
        const baseCost = (character.popularity * 1000) + (competitor.prestige * 500);
        const finalCost = Math.floor(baseCost * (0.9 + Math.random() * 0.2)); // +/- 10% variation

        const message = `Licenciar o personagem "${character.name}" da ${competitor.name} por uma taxa de R$ ${finalCost.toLocaleString('pt-BR')}? Você poderá usar o personagem em suas publicações.`;
        UIPages.openConfirmationModal(
            `Licenciar ${character.name}`,
            message,
            () => {
                if (Game.company.money < finalCost) {
                    UIPages.openInfoModal("Dinheiro Insuficiente", "Você não tem dinheiro suficiente para licenciar este personagem.");
                    return;
                }

                Game.company.money -= finalCost;
                competitor.cash += finalCost;

                // Create a licensed copy for the player
                const licensedChar = {
                    ...character, // Copy all properties
                    id: `char_licensed_${Date.now()}`, // New unique ID for the player's roster
                    isLicensed: true,
                    ownerId: competitorId,
                    originalId: character.id,
                    licenseDuration: 12, // 12 meses
                    sealId: null // Player needs to assign it to a seal
                };

                if (!Game.company.characters) Game.company.characters = [];
                Game.company.characters.push(licensedChar);

                Game.log(`🤝 Você licenciou "${licensedChar.name}"! O personagem já pode ser usado em suas séries.`);
                UI.refresh();
                UI.closeModal(); // Close the competitor modal
            },
            { confirmText: 'Licenciar', confirmClass: 'default' }
        );
    },

    // --- Core Simulation Logic ---
    simulateSeries: function(competitorState, competitorBaseData, availableStudios) {
        let totalRevenueThisMonth = 0;
        let totalSalesThisMonth = 0;
        let seriesUpdatedCount = 0;

        // Ensure that the studios have employees to work with.
        this._ensureStudioStaff(availableStudios);

        if (!competitorState.ongoingSeries) {
            competitorState.ongoingSeries = [];
        }

        // DATA INTEGRITY FIX: Ensure all employees in a studio's list have the correct studioId.
        // This corrects any data corruption from save files or other logic, ensuring the next steps work correctly.
        availableStudios.forEach(studio => {
            if (studio.employees) {
                studio.employees.forEach(emp => {
                    emp.studioId = studio.id;
                });
            }
        });

        // --- 1. Simulate existing series (New economic logic) ---
        for (let i = competitorState.ongoingSeries.length - 1; i >= 0; i--) {
            const series = competitorState.ongoingSeries[i];
            const studio = availableStudios.find(s => s.id === series.studioId);

            if (!studio) {
                Game.log(`- A série "${series.baseTitle}" da ${competitorState.name} foi cancelada pois seu estúdio não existe mais.`);
                competitorState.ongoingSeries.splice(i, 1);
                continue;
            }

            const studioEmployeesMap = new Map();
            (studio.employees || []).forEach(emp => {
                studioEmployeesMap.set(emp.id, emp);
            });

            let team = series.creativeTeam || {};
            let writer = studioEmployeesMap.get(team.writerId);
            let artist = studioEmployeesMap.get(team.artistId);
            let editor = studioEmployeesMap.get(team.editorId);
            let coverArtist = studioEmployeesMap.get(team.coverArtistId);
            let inker = studioEmployeesMap.get(team.inkerId);
            let colorist = studioEmployeesMap.get(team.coloristId);

            let isTeamValid = writer && artist && editor && coverArtist && inker;

            if (!isTeamValid) {
                const newTeam = AIManager._getAITeam(studio);
                if (newTeam && newTeam.writerId && newTeam.artistId && newTeam.editorId && newTeam.coverArtistId && newTeam.inkerId) {
                    series.creativeTeam = newTeam;
                    Game.log(`- A equipe da série "${series.baseTitle}" da ${competitorState.name} foi reorganizada com funcionários do estúdio "${studio.name}".`);
                    
                    writer = studioEmployeesMap.get(newTeam.writerId);
                    artist = studioEmployeesMap.get(newTeam.artistId);
                    editor = studioEmployeesMap.get(newTeam.editorId);
                    coverArtist = studioEmployeesMap.get(newTeam.coverArtistId);
                    inker = studioEmployeesMap.get(newTeam.inkerId);
                    colorist = studioEmployeesMap.get(newTeam.coloristId);
                    isTeamValid = true;
                }
            }

            if (isTeamValid) {
                const { genre, format } = series;
                if (!genre || !format) {
                    Game.log(`- A série "${series.baseTitle}" da ${competitorState.name} foi cancelada por dados inválidos (gênero/formato).`);
                    competitorState.ongoingSeries.splice(i, 1);
                    continue;
                }
                series.currentIssue++;
                series.monthsWithoutTeam = 0;

                const qualityScores = this._calculateQualityScores(writer, artist, editor, coverArtist, colorist, inker);
                const scoreSum = Object.values(qualityScores).reduce((sum, val) => sum + (val || 0), 0);
                const scoreCount = Object.values(qualityScores).filter(val => val > 0).length || 1;
                const finalQuality = Math.round(scoreSum / scoreCount);

                const trendMultiplier = TrendsManager.getGenreMultiplier(genre.id);
                const globalMultiplier = TrendsManager.getGlobalMultiplier();
                const baseDemand = (competitorState.prestige * 100) + (competitorState.marketShare * 500);
                const qualityMultiplier = 1 + (finalQuality - 50) / 50;
                const popularityMultiplier = 0.8 + (series.popularity / 100);
                const estimatedSales = Math.floor(baseDemand * qualityMultiplier * popularityMultiplier * trendMultiplier * globalMultiplier);

                let printRun;
                if (series.currentIssue === 1) {
                    const firstIssueDemandFactor = 0.7;
                    const estimatedFirstSales = Math.floor(estimatedSales * firstIssueDemandFactor);
                    printRun = Math.max(1500, Math.floor(estimatedFirstSales * 1.25));
                } else {
                    const lastSales = series.lastIssue.sales || (series.popularity * 150);
                    printRun = Math.max(1000, Math.floor(lastSales * 1.2));
                }

                const actualSales = Math.min(estimatedSales, printRun);
                const netRevenue = actualSales * (format.price - format.cost);

                totalRevenueThisMonth += netRevenue;
                totalSalesThisMonth += actualSales;
                seriesUpdatedCount++;
                competitorState.cash += netRevenue;

                series.lastIssue.sales = actualSales;
                series.lastIssue.tiragem = printRun;
                series.lastIssue.quality = finalQuality;
                series.lastIssue.qualityScores = qualityScores;

                const popChange = Math.round((finalQuality - 50) / 10);
                series.popularity = Math.max(1, Math.min(99, series.popularity + popChange));

            } else {
                series.monthsWithoutTeam = (series.monthsWithoutTeam || 0) + 1;
                if (series.monthsWithoutTeam >= 3) {
                    Game.log(`- A série "${series.baseTitle}" da ${competitorState.name} foi cancelada após 3 meses sem equipe.`);
                    competitorState.ongoingSeries.splice(i, 1);
                }
            }
        }

        // --- 1.5. Portfolio Review (Cancel underperforming series) ---
        const seriesToKeep = [];
        const cancelledForPerformance = [];

        competitorState.ongoingSeries.forEach(series => {
            // Don't cancel brand new series or very successful ones
            if (series.currentIssue < 6 || series.popularity > 70) {
                seriesToKeep.push(series);
                return;
            }

            const avgQuality = (series.lastIssue.quality || 0);
            const popularity = series.popularity || 0;

            // Conditions for being a candidate for cancellation
            const isUnderperforming = avgQuality < 45 && popularity < 30;

            if (isUnderperforming) {
                const prestige = competitorState.prestige || 0;
                // Chance to cancel is higher for low-prestige companies (more desperate)
                const cancelChance = 0.05 + ((50 - prestige) / 500) + ((45 - avgQuality) / 200);
                if (Math.random() < cancelChance) {
                    cancelledForPerformance.push(series.baseTitle);
                } else {
                    seriesToKeep.push(series);
                }
            } else {
                seriesToKeep.push(series);
            }
        });

        if (cancelledForPerformance.length > 0) {
            competitorState.ongoingSeries = seriesToKeep;
            Game.log(`- 📉 A concorrente ${competitorState.name} cancelou ${cancelledForPerformance.length} série(s) de baixo desempenho: ${cancelledForPerformance.join(', ')}.`);
        }

        // --- 2. Potentially create a new series ---
        const maxSeries = 2 + Math.floor(competitorState.prestige / 12); // 2-10 series, more aggressive
        const prestige = competitorState.prestige || 0;
        const chanceToCreate = 0.15 + (prestige / 400); // Base 15% + up to ~25% from prestige
        
        // --- Seal Logic for Competitors ---
        if (!competitorState.seals) competitorState.seals = [];
        availableStudios.forEach(studio => {
            const hasSeal = competitorState.seals.some(seal => seal.ownerId === studio.id);
            if (!hasSeal) {
                const newSeal = {
                    id: `seal_comp_${studio.id}_${Date.now()}`,
                    name: `${studio.name} Comics`,
                    ownerId: studio.id
                };
                competitorState.seals.push(newSeal);
            }
        });

        if (competitorState.ongoingSeries.length < maxSeries && Math.random() < chanceToCreate) {
            // Character Creation Logic: Chance to create a new character, especially if they have few.
            const characterCount = competitorState.characters ? competitorState.characters.length : 0;
            const createCharChance = 0.1 + (prestige / 200) + (Math.max(0, 5 - characterCount) * 0.1);
            if (Math.random() < createCharChance) {
                const studiosWithStaffCheck = availableStudios.filter(studio => studio.employees && studio.employees.length > 0);
                if (studiosWithStaffCheck.length > 0) {
                    const allStaff = studiosWithStaffCheck.flatMap(s => s.employees);
                    if (allStaff.length > 0) {
                        // O funcionário mais criativo será o criador.
                        const creator = allStaff.sort((a, b) => (b.stats.creativity || 0) - (a.stats.creativity || 0))[0];
                        const creatorStudio = availableStudios.find(s => (s.employees || []).some(e => e.id === creator.id));

                        const archetypes = ArchetypesDatabase.getArchetypesList();
                        const randomArchetype = archetypes[Math.floor(Math.random() * archetypes.length)];
                        const generatedName = ArchetypesDatabase.getRandomGeneratedName(randomArchetype);
                        const randomPower = PowersDatabase.getRandomPower();
                        const faceImageUrl = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(generatedName)}`;

                        const newCharacter = {
                            id: `char_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                            name: generatedName,
                            archetype: randomArchetype,
                            faceImage: faceImageUrl,
                            power: randomPower.name,
                            creator: creator.name,
                            popularity: Math.floor(((creator.stats.creativity + creator.stats.discipline) / 4 + competitorState.prestige / 4)),
                            sealId: creatorStudio ? (competitorState.seals.find(s => s.ownerId === creatorStudio.id) || {}).id : null
                        };

                        if (!competitorState.characters) competitorState.characters = [];
                        competitorState.characters.push(newCharacter);
                        Game.log(`- 💡 A concorrente ${competitorState.name} criou um novo personagem: "${newCharacter.name}".`);
                    }
                }
            }

            // Find studios that can publish (have staff AND characters in their seals)
            const publishableStudios = availableStudios.filter(studio => {
                if (!studio.employees || studio.employees.length === 0) return false;
                const studioSeals = (competitorState.seals || []).filter(s => s.ownerId === studio.id);
                if (studioSeals.length === 0) return false;
                const studioSealIds = studioSeals.map(s => s.id);
                return (competitorState.characters || []).some(c => studioSealIds.includes(c.sealId));
            });
            
            if (publishableStudios.length > 0) {
                const randomStudio = publishableStudios[Math.floor(Math.random() * publishableStudios.length)];
                const studioEmployees = randomStudio.employees || [];
                if (studioEmployees.length === 0) return;

                const studioSealIds = (competitorState.seals || []).filter(s => s.ownerId === randomStudio.id).map(s => s.id);
                const availableCharacters = (competitorState.characters || []).filter(c => studioSealIds.includes(c.sealId));
                if (availableCharacters.length === 0) return;

                const randomCharacter = availableCharacters[Math.floor(Math.random() * availableCharacters.length)];
                const randomGenre = ComicsManager.genres[Math.floor(Math.random() * ComicsManager.genres.length)];
                const randomFormat = FormatData.formats[Math.floor(Math.random() * FormatData.formats.length)];

                // Usa a função centralizada e robusta para montar a equipe
                const creativeTeam = AIManager._getAITeam(randomStudio);

                // Garante que uma equipe mínima foi formada antes de prosseguir
                if (!creativeTeam.writerId || !creativeTeam.artistId || !creativeTeam.editorId || !creativeTeam.coverArtistId || !creativeTeam.inkerId) {
                    return;
                }

                // Resolve os objetos completos dos funcionários para o cálculo de qualidade
                const getEmp = (id) => studioEmployees.find(e => e.id === id);
                const writer = getEmp(creativeTeam.writerId);
                const artist = getEmp(creativeTeam.artistId);
                const editor = getEmp(creativeTeam.editorId);
                const coverArtist = getEmp(creativeTeam.coverArtistId);
                const inker = getEmp(creativeTeam.inkerId);
                const colorist = getEmp(creativeTeam.coloristId);

                const qualityScores = this._calculateQualityScores(writer, artist, editor, coverArtist, colorist, inker);
                const scoreSum = Object.values(qualityScores).reduce((sum, val) => sum + (val || 0), 0);
                const scoreCount = Object.values(qualityScores).filter(val => val > 0).length || 1;
                const finalQuality = Math.round(scoreSum / scoreCount);

                const characterTitleTemplates = ["As Aventuras de", "As Crônicas de", "A Saga de", "O Legado de", "A Lenda de", "O Retorno de", "A Ascensão de"];
                const standaloneTitleTemplates = ["Projeto Fênix", "Operação Eclipse", "Crise Infinita", "Código Vermelho", "Horizonte Final", "Dias Sombrios", "A Queda do Herói"];
                const randomArray = (arr) => arr[Math.floor(Math.random() * arr.length)];
                let baseTitle;
                if (Math.random() < 0.7) {
                    const template = randomArray(characterTitleTemplates);
                    baseTitle = `${template} ${randomCharacter.name}`;
                } else {
                    const template = randomArray(standaloneTitleTemplates);
                    baseTitle = `${template}: ${competitorBaseData.name.split(" ")[0]}`;
                }

                const seriesData = {
                    baseTitle: baseTitle,
                    currentIssue: 0, // Starts at 0, first simulation will be for issue #1
                    studioId: randomStudio.id, studioName: randomStudio.name,
                    characterId: randomCharacter.id,
                    character: randomCharacter.name,
                    genre: randomGenre,
                    format: randomFormat,
                    creativeTeam: creativeTeam,
                    popularity: Math.floor(Math.random() * 20) + 10, // Lower initial popularity
                    lastIssue: {
                        quality: 0,
                        sales: 0,
                        tiragem: 0,
                        qualityScores: {}
                    },
                    monthsWithoutTeam: 0
                };

                competitorState.ongoingSeries.push(seriesData);
                Game.log(`- A concorrente ${competitorState.name} iniciou uma nova série: "${seriesData.baseTitle}".`);
            }
        }

        // --- 3. Logging ---
        if (seriesUpdatedCount > 0) {
            Game.log(`- A concorrente ${competitorState.name} faturou R$ ${Math.round(totalRevenueThisMonth).toLocaleString('pt-BR')} com a venda de ${totalSalesThisMonth.toLocaleString('pt-BR')} HQs este mês.`);
        }
    },

    // --- UI Rendering Logic ---
    renderCharacters: function(competitorState) {
        const title = 'Personagens Principais';
        const characters = competitorState.characters || [];

        if (characters.length === 0) {
            return `
                <div class="card">
                    <div class="cardTitle">🦸 ${title}</div>
                    <div class="cardText"><i>Esta editora ainda não possui personagens conhecidos.</i></div>
                </div>
            `;
        }

        let charactersHtml = `<div class="card"><div class="cardTitle">🦸 ${title}</div></div>`;
        characters.forEach(char => {
            const isLicensedByPlayer = Game.company.characters.some(c => c.isLicensed && c.originalId === char.id);
            
            let buttonsHtml = `
                <button class="button" onclick="CompetitorSeriesManager.licenseCharacter('${competitorState.id}', '${char.id}')">Licenciar</button>
                <button class="button button-danger" onclick="CompetitorSeriesManager.buyCharacter('${competitorState.id}', '${char.id}')">Comprar</button>
            `;
            if (isLicensedByPlayer) {
                buttonsHtml = `<div class="tag" style="background-color: #4caf50;">Já Licenciado</div>`;
            }

            charactersHtml += `
                <div class="card" style="border-left: 4px solid #f7c325;">
                    <div class="cardTitle"><span>${char.name}</span></div>
                    <div class="cardText">
                        <b>Arquétipo:</b> ${char.archetype.name}<br>
                        <b>Poder Principal:</b> ${char.power}<br>
                        <b>Criador:</b> ${char.creator}<br>
                        <b>Popularidade:</b> ${char.popularity} 📈<br>
                        <hr style="border-color: #323238; margin: 8px 0;">
                        <div class="h-flex" style="justify-content: flex-end; gap: 8px;">
                           ${buttonsHtml}
                        </div>
                    </div>
                </div>
            `;
        });
        return charactersHtml;
    },
    renderActiveSeries: function(competitorState) {
        const acquiredIds = new Set(Game.company.acquiredStudios || []);
        const availableStudios = (competitorState.acquirableStudios || []).filter(studio => !acquiredIds.has(studio.id));

        const activeSeries = (competitorState.ongoingSeries || []).filter(series => {
            // Only render series whose studio hasn't been acquired by the player
            return availableStudios.some(studio => studio.id === series.studioId);
        });

        if (activeSeries.length === 0) {
            return '<i>Nenhuma série ativa no momento.</i>';
        }

        // Cria um mapa com todos os funcionários do concorrente para uma busca rápida e eficiente.
        const allEmployees = new Map();
        availableStudios.forEach(studio => {
            (studio.employees || []).forEach(emp => {
                allEmployees.set(emp.id, emp);
            });
        });

        // Função auxiliar para encontrar o nome de um funcionário pelo ID.
        const findEmployeeName = (empId) => {
            if (!empId) return 'N/A';
            const employee = allEmployees.get(empId);
            // Retorna o nome completo se encontrado, ou 'N/A' se o funcionário não existe mais.
            return employee ? employee.name.split(' ')[0] : 'N/A';
        };

        let seriesHtml = '<h4>📖 Séries Ativas</h4>';
        activeSeries.forEach(seriesData => {
            const { genre, format } = seriesData;
            const genreName = genre ? genre.name : "Desconhecido"; // Safe access
            const formatName = format ? format.name : "Desconhecido"; // Safe access

            const qualityScores = seriesData.lastIssue.qualityScores || {};
            const qualityBreakdownHtml = `<div class="quality-breakdown"><small>Argumento: ${qualityScores.plot ?? 'N/A'} | Diálogos: ${qualityScores.dialogue ?? 'N/A'} <br> Arte: ${qualityScores.art ?? 'N/A'} | Arte-Final: ${qualityScores.inking ?? 'N/A'} | Capa: ${qualityScores.cover ?? 'N/A'} | Cores: ${qualityScores.colors ?? 'N/A'} | Diagramação: ${qualityScores.layout ?? 'N/A'} | Edição: ${qualityScores.editing ?? 'N/A'}</small></div>`;
            
            // FIX: Use creativeTeam IDs to find current employees
            const team = seriesData.creativeTeam || {};
            const writerName = findEmployeeName(team.writerId);
            const artistName = findEmployeeName(team.artistId);
            const inkerName = findEmployeeName(team.inkerId);
            const coloristName = findEmployeeName(team.coloristId);
            const coverArtistName = findEmployeeName(team.coverArtistId);
            const editorName = findEmployeeName(team.editorId);

            const teamString = [`✍️${writerName}`, `🎨${artistName}`, `✒️${inkerName}`, `🖌️${coloristName}`, `🖼️${coverArtistName}`, `📋${editorName}`].join(', ');

            seriesHtml += `
                <div class="card" style="border-left: 4px solid #00b37e; margin-bottom: 15px;">
                    <div class="cardTitle"><span>${seriesData.baseTitle}</span></div>
                    <div class="cardText">
                        <b>Estúdio:</b> ${seriesData.studioName}<br>
                        <b>Personagem:</b> ${seriesData.character}<br>
                        <b>Equipe:</b> ${teamString}<br>
                        <b>Edição Atual:</b> #${seriesData.currentIssue}<br>
                        <b>Gênero:</b> ${genreName} | <b>Formato:</b> ${formatName}<br>
                        <b>Popularidade da Série:</b> ${seriesData.popularity} 📈<br>
                        <hr style="border-color: #323238; margin: 8px 0;">
                        <b>Última Edição:</b> Qualidade ${seriesData.lastIssue.quality} ⭐ | Vendas: ${seriesData.lastIssue.sales.toLocaleString("pt-BR")} / ${seriesData.lastIssue.tiragem.toLocaleString("pt-BR")} 📦
                        ${qualityBreakdownHtml}
                    </div>
                </div>
            `;
        });
        return seriesHtml;
    }
};