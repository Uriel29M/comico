/*
==========================================================
 CÔMICO - WORLD AI & COMPETITOR ENGINE v1.0
==========================================================
*/

const AIManager = {
    init: function() {
        if (!Game.company.competitorState || Object.keys(Game.company.competitorState).length === 0) {
            RivalSealNamesDatabase.reset(); // Reseta os nomes usados para um novo jogo
            if (typeof RivalLogosDatabase !== 'undefined') {
                RivalLogosDatabase.reset(); // Reseta os logos usados para um novo jogo
            }
            Game.company.competitorState = {};
            CompaniesDatabase.getAllCompanies().forEach(comp => {
                // Deep copy studios to avoid modifying the original database object
                const acquirableStudios = JSON.parse(JSON.stringify(comp.acquirableStudios || []));
                const competitorSeals = [];
                const competitorCharacters = []; // New array for all characters
                

                // Populate initial employees based on database configuration
                acquirableStudios.forEach(studio => {
                    // The user must add 'initialEmployeeCount' to the studio object in the database files.
                    if (studio.initialEmployeeCount > 0 && (!studio.employees || studio.employees.length === 0)) {
                        studio.employees = this._generateInitialEmployees(studio.initialEmployeeCount, studio.id);
                    }
                    studio.logo = Game.generateLogoUrl(studio.name, 'studio');

                    const sealsForThisStudio = [];
                    // NEW: Populate initial seals for each studio
                    if (studio.initialSealCount && studio.initialSealCount > 0) {
                        for (let i = 0; i < studio.initialSealCount; i++) {
                            const specialization = studio.studio ? studio.studio.specializationId : 'default';
                            const sealName = RivalSealNamesDatabase.getRandomSealName(specialization, comp.id);
                            const newSeal = {
                                id: `seal_ai_${studio.id}_${i}`,
                                name: sealName,
                                ownerId: studio.id
                            };
                            competitorSeals.push(newSeal);
                            sealsForThisStudio.push(newSeal); // Keep track of seals for this studio
                        }
                    }

                    // NEW: Populate and distribute initial characters for each studio
                    if (studio.initialCharacters && studio.initialCharacters.length > 0 && sealsForThisStudio.length > 0) {
                        studio.initialCharacters.forEach((char, index) => {
                            const assignedSeal = sealsForThisStudio[index % sealsForThisStudio.length]; // Distribute characters among the studio's seals
                            const newCharacter = {
                                ...char,
                                id: `char_ai_${studio.id}_${char.name.replace(/\s/g, '')}`,
                                sealId: assignedSeal.id,
                                popularity: char.popularity || 10
                            };
                            if (!newCharacter.faceImage) {
                                newCharacter.faceImage = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(newCharacter.name)}`;
                            }
                            competitorCharacters.push(newCharacter);
                        });
                    }
                });

                // NEW: Populate characters based on a total count for the company
                let totalCharsToCreate = comp.initialCharacterCount || 0;
                // Test case for HQs Maravilha
                if (comp.id === 'hqs_maravilha') {
                    totalCharsToCreate = 80;
                } else if (comp.id === 'cd_quadrinhos') {
                    totalCharsToCreate = 70;
                } else if (comp.id === 'editora_imagem') {
                    totalCharsToCreate = 35;
                } else if (comp.id === 'cavalo_negro') {
                    totalCharsToCreate = 20;
                } else if (comp.id === 'ydw_publicacoes') {
                    totalCharsToCreate = 15;
                } else if (comp.id === 'suzuka_shan') {
                    totalCharsToCreate = 220;
                } else if (comp.id === 'raposa_manga') {
                    totalCharsToCreate = 210;
                } else if (comp.id === 'shogunkaka') {
                    totalCharsToCreate = 180;
                } else if (comp.id === 'quadro_fenix_manga') {
                    totalCharsToCreate = 80;
                } else if (comp.id === 'akira_shoteen') {
                    totalCharsToCreate = 80;
                } else if (comp.id === 'degrau_bande') {
                    totalCharsToCreate = 70;
                } else if (comp.id === 'decolar_desenhadas') {
                    totalCharsToCreate = 65;
                } else if (comp.id === 'gentleman_bd') {
                    totalCharsToCreate = 60;
                } else if (comp.id === 'dupan_quadrinhos') {
                    totalCharsToCreate = 55;
                } else if (comp.id === 'catra_mann') {
                    totalCharsToCreate = 45;
                } else if (comp.id === 'china_hqs') {
                    totalCharsToCreate = 120;
                } else if (comp.id === 'zhejiang_boa_arte') {
                    totalCharsToCreate = 55;
                } else if (comp.id === 'guandong_novo_seculo') {
                    totalCharsToCreate = 45;
                } else if (comp.id === 'manhua_chineses') {
                    totalCharsToCreate = 40;
                } else if (comp.id === 'u29_hqs') {
                    totalCharsToCreate = 25;
                } else if (comp.id === 'daemon_hq') {
                    totalCharsToCreate = 70;
                } else if (comp.id === 'seoul_imagens') {
                    totalCharsToCreate = 60;
                } else if (comp.id === 'haskan') {
                    totalCharsToCreate = 50;
                } else if (comp.id === 'nunca_webtoon') {
                    totalCharsToCreate = 180;
                } else if (comp.id === 'kraken_entretenimento') {
                    totalCharsToCreate = 170;
                } else if (comp.id === 'carlossen_hq') {
                    totalCharsToCreate = 45;
                } else if (comp.id === 'ogment_manga') {
                    totalCharsToCreate = 40;
                } else if (comp.id === 'tesoura_verlag') {
                    totalCharsToCreate = 25;
                } else if (comp.id === 'reproducao_editora') {
                    totalCharsToCreate = 18;
                } else if (comp.id === 'sergay_bonille') {
                    totalCharsToCreate = 90;
                } else if (comp.id === 'pinana_italia') {
                    totalCharsToCreate = 60;
                } else if (comp.id === 'estrela_quadrinhos') {
                    totalCharsToCreate = 40;
                } else if (comp.id === 'edison_bd') {
                    totalCharsToCreate = 22;
                } else if (comp.id === 'boa_publicacoes') {
                    totalCharsToCreate = 18;
                } else if (comp.id === 'normal_editorial') {
                    totalCharsToCreate = 40;
                } else if (comp.id === 'globeta_quadros') {
                    totalCharsToCreate = 55;
                } else if (comp.id === 'egg_edicoes') {
                    totalCharsToCreate = 30;
                } else if (comp.id === 'astebirre') {
                    totalCharsToCreate = 18;
                } else if (comp.id === 'mauro_da_silva_producoes') {
                    totalCharsToCreate = 120;
                } else if (comp.id === 'jbg_editora') {
                    totalCharsToCreate = 18;
                } else if (comp.id === 'pipoca_e_caneta') {
                    totalCharsToCreate = 10;
                } else if (comp.id === 'mithada_editora') {
                    totalCharsToCreate = 8;
                } else if (comp.id === 'rebeliao_2000') {
                    totalCharsToCreate = 40;
                } else if (comp.id === 'titanic_quadrinhos') {
                    totalCharsToCreate = 30;
                } else if (comp.id === 'dg_thompson') {
                    totalCharsToCreate = 28;
                } else if (comp.id === 'diy_quadros') {
                    totalCharsToCreate = 12;
                } else if (comp.id === 'monte_carlo_quadrinhos') {
                    totalCharsToCreate = 8;
                }

                if (totalCharsToCreate > 0) {
                    // Ensure all studios that might receive characters have at least one seal.
                    acquirableStudios.forEach(studio => {
                        const hasSeal = competitorSeals.some(s => s.ownerId === studio.id);
                        if (!hasSeal) {
                            const specialization = studio.studio ? studio.studio.specializationId : 'default';
                            const sealName = RivalSealNamesDatabase.getRandomSealName(specialization, comp.id);
                            const defaultSeal = {
                                id: `seal_ai_${studio.id}_default`,
                                name: sealName,
                                ownerId: studio.id
                            };
                            competitorSeals.push(defaultSeal);
                        }
                    });
                
                    if (competitorSeals.length > 0) {
                        // Create a map of studios for easy lookup, as they contain the employee lists.
                        const studioMap = new Map(acquirableStudios.map(s => [s.id, s]));
                
                        // Generate the total number of characters and distribute them randomly among the available seals.
                        for (let i = 0; i < totalCharsToCreate; i++) {
                            // Pick a random seal from the competitor's list.
                            const randomSeal = competitorSeals[Math.floor(Math.random() * competitorSeals.length)];
                            
                            // Find its owner studio to get a creator.
                            const ownerStudio = studioMap.get(randomSeal.ownerId);
                
                            if (ownerStudio && ownerStudio.employees && ownerStudio.employees.length > 0) {
                                // Pick a random employee from that studio as the creator.
                                const creator = ownerStudio.employees[Math.floor(Math.random() * ownerStudio.employees.length)];
                                const newChar = this._generateRandomCharacter(creator, randomSeal.id);
                                competitorCharacters.push(newChar);
                            }
                        }
                    }
                }

                const competitorSeries = [];
                let totalSeriesToCreate = comp.initialSeriesCount || 0;

                if (totalSeriesToCreate > 0 && acquirableStudios.length > 0) {
                    // 1. Distribute series unequally among studios
                    const studioSeriesCounts = [];
                    const numStudios = acquirableStudios.length;
                    if (numStudios > 1) {
                        const splitPoints = Array.from({ length: numStudios - 1 }, () => Math.floor(Math.random() * (totalSeriesToCreate + 1)));
                        splitPoints.sort((a, b) => a - b);
                        let lastPoint = 0;
                        for (const point of splitPoints) {
                            studioSeriesCounts.push(point - lastPoint);
                            lastPoint = point;
                        }
                        studioSeriesCounts.push(totalSeriesToCreate - lastPoint);
                    } else {
                        studioSeriesCounts.push(totalSeriesToCreate);
                    }
                    // Shuffle counts
                    for (let i = studioSeriesCounts.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [studioSeriesCounts[i], studioSeriesCounts[j]] = [studioSeriesCounts[j], studioSeriesCounts[i]];
                    }

                    // 2. Generate series for each studio
                    acquirableStudios.forEach((studio, studioIndex) => {
                        const seriesCountForStudio = studioSeriesCounts[studioIndex];
                        if (!seriesCountForStudio || seriesCountForStudio === 0) return;

                        const sealsInStudio = competitorSeals.filter(s => s.ownerId === studio.id);
                        const sealIdsInStudio = new Set(sealsInStudio.map(s => s.id));
                        const charsInStudio = competitorCharacters.filter(c => sealIdsInStudio.has(c.sealId));

                        if (charsInStudio.length === 0 || !studio.employees || studio.employees.length === 0) {
                            return; // Cannot create series without characters or employees
                        }

                        for (let i = 0; i < seriesCountForStudio; i++) {
                            const randomFormat = ComicsManager.formats[Math.floor(Math.random() * ComicsManager.formats.length)];
                            const randomCharacter = charsInStudio[Math.floor(Math.random() * charsInStudio.length)];
                            const creativeTeam = this._getAITeam(studio);

                            // Get employee objects from the studio's employee list
                            const getEmployee = (id) => studio.employees.find(e => e.id === id);
                            const writer = getEmployee(creativeTeam.writerId);
                            const artist = getEmployee(creativeTeam.artistId);
                            const editor = getEmployee(creativeTeam.editorId);
                            const coverArtist = getEmployee(creativeTeam.coverArtistId);
                            const inker = getEmployee(creativeTeam.inkerId);
                            const colorist = getEmployee(creativeTeam.coloristId);

                            // Cannot create a series if the core team cannot be formed
                            if (!writer || !artist || !editor || !coverArtist || !inker) {
                                continue; // Skip this series creation
                            }

                            const initialQualityScores = this._calculateAIQualityScores(writer, artist, editor, coverArtist, colorist, inker, studio);

                            // Calculate average quality from scores
                            let scoreSum = 0;
                            let scoreCount = 0;
                            for (const key in initialQualityScores) {
                                if ((key === 'colors' || key === 'inking') && initialQualityScores[key] === 0) continue;
                                scoreSum += initialQualityScores[key];
                                scoreCount++;
                            }
                            const initialQuality = scoreCount > 0 ? Math.round(scoreSum / scoreCount) : 0;

                            const randomGenre = ComicsManager.genres[Math.floor(Math.random() * ComicsManager.genres.length)];
                            const randomTitleTemplate = ComicsManager.titleTemplates[Math.floor(Math.random() * ComicsManager.titleTemplates.length)];
                            const baseTitle = `${randomTitleTemplate} ${randomCharacter.name}`;

                            const initialPopularity = Math.min(99, Math.max(5, Math.floor((randomCharacter.popularity || 10) + (initialQuality / 5))));

                            const newSeries = {
                                id: `series_ai_${studio.id}_${i}`,
                                baseTitle: baseTitle,
                                status: 'active',
                                isOutsourced: false,
                                competitorId: comp.id,
                                creativeTeam: creativeTeam,
                                genre: randomGenre,
                                format: randomFormat,
                                character: randomCharacter.name,
                                characterId: randomCharacter.id,
                                studioId: studio.id,
                                studioName: studio.name,
                                currentIssue: Math.floor(Math.random() * 20) + 5,
                                popularity: initialPopularity,
                                lastIssue: { quality: initialQuality, sales: 0, tiragem: 0, qualityScores: initialQualityScores }
                            };
                            competitorSeries.push(newSeries);
                        }
                    });
                }

                Game.company.competitorState[comp.id] = {
                    id: comp.id, // Add the ID inside the state object for direct reference
                    name: comp.name,
                    logo: comp.logo || Game.generateLogoUrl(comp.name, 'publisher'),
                    country: comp.country,
                    description: comp.description,
                    marketShare: comp.marketShare,
                    prestige: comp.prestige,
                    cash: comp.cash || 0,
                    magazines: (comp.magazines || []).map(mag => ({
                        ...mag,
                        currentIssue: Math.floor(Math.random() * 80) + 20,
                        lastIssue: { quality: mag.quality || 70, sales: 0, tiragem: 0, qualityScores: null }
                    })),
                    seals: competitorSeals,
                    characters: competitorCharacters, // Use the new populated array
                    acquirableStudios: acquirableStudios, // Use the modified array with employees
                    ongoingSeries: competitorSeries
                };
            });
        }
    },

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
                traitId: trait.id,
                monthsOwed: 0,
                stress: 0,
                isFreelancer: false,
                isDirector: false,
                studioId: studioId
            });
        }
        return employees;
    },

    _generateRandomCharacter: function(creator, sealId) {
        // These databases are not in context, but are used elsewhere. Assuming they are global.
        const archetypes = (typeof ArchetypesDatabase !== 'undefined') ? ArchetypesDatabase.getArchetypesList() : ['Herói'];
        const randomArchetype = archetypes[Math.floor(Math.random() * archetypes.length)];
        
        let generatedName = (typeof ArchetypesDatabase !== 'undefined' && typeof ArchetypesDatabase.getRandomGeneratedName === 'function') ? 
            ArchetypesDatabase.getRandomGeneratedName(randomArchetype) : 
            ''; // Começa vazio para forçar o fallback se o DB não existir
    
        // CORREÇÃO: Se a geração de nome falhar (ex: esgotar a lista de nomes), cria um nome alternativo.
        if (!generatedName || generatedName.trim() === '') {
            generatedName = `${randomArchetype} Aleatório ${Math.floor(Math.random() * 10000)}`;
        }

        const randomPower = (typeof PowersDatabase !== 'undefined' && typeof PowersDatabase.getRandomPower === 'function') ? 
            PowersDatabase.getRandomPower() : 
            { name: 'Super Força' };
    
        const faceImageUrl = `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(generatedName)}`;
    
        return {
            id: `char_ai_rand_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            name: generatedName,
            archetype: randomArchetype,
            faceImage: faceImageUrl,
            power: randomPower.name,
            creator: creator.name,
            popularity: Math.floor(((creator.stats.creativity || 10) / 5) + (Math.random() * 15)),
            sealId: sealId
        };
    },

    simulateMonth: function() {
        // Esta função foi descontinuada. A lógica de simulação dos concorrentes
        // foi centralizada em `EventManager.simulateCompetitors` para evitar
        // cálculos duplicados e bugs financeiros. Manter esta função vazia
        // garante que chamadas antigas não quebrem o jogo.
        return;
    },

    getCompetitorState: function(id) {
        return Game.company.competitorState[id];
    },

    getAllCompetitorStates: function() {
        // Return direct references to the state objects, not copies.
        return Object.values(Game.company.competitorState);
    },

    _getAITeam: function(studio) {
        if (!studio || !studio.employees || studio.employees.length === 0) {
            return {};
        }
    
        // Filtra para garantir que estamos usando apenas funcionários que pertencem a este estúdio.
        // Isso previne qualquer corrupção de dados onde um funcionário possa estar no array de um estúdio errado.
        const validEmployees = studio.employees.filter(emp => emp.studioId === studio.id);
    
        if (validEmployees.length === 0) {
            return {};
        }
    
        const team = {};
        const assignedIds = new Set();
        const requiredRoles = ['writerId', 'artistId', 'editorId', 'coverArtistId', 'inkerId'];
    
        const findEmployeeForRole = () => {
            // Try to find an unassigned employee first, if the studio has enough people
            if (validEmployees.length >= requiredRoles.length) {
                let available = validEmployees.filter(e => !assignedIds.has(e.id));
                if (available.length > 0) {
                    const candidate = available[Math.floor(Math.random() * available.length)];
                    assignedIds.add(candidate.id);
                    return candidate;
                }
            }
            // If not enough employees or all are assigned, just pick a random one (allowing duplicates)
            return validEmployees[Math.floor(Math.random() * validEmployees.length)];
        };
    
        requiredRoles.forEach(role => {
            const employee = findEmployeeForRole();
            if (employee) team[role] = employee.id;
        });
    
        // Optional colorist
        if (Math.random() > 0.3) { // 70% chance of having a colorist
            const employee = findEmployeeForRole();
            if (employee) team['coloristId'] = employee.id;
        }
    
        return team;
    },

    _calculateAIQualityScores: function(writer, artist, editor, coverArtist, colorist, inker, publishingStudio) {
        const qualityScores = {
            plot: 0, dialogue: 0, art: 0, inking: 0, layout: 0, cover: 0, colors: 0, editing: 0
        };
        const penalty = 0.4;
    
        const hasRole = (employee, ...validRoleIds) => {
            return employee && validRoleIds.includes(employee.roleId);
        };
    
        const getStat = (employee, stat) => {
            if (!employee || !employee.stats || !employee.stats[stat]) return 0;
            let value = employee.stats[stat];
            if (publishingStudio && publishingStudio.studio && publishingStudio.studio.specializationId) {
                const specialization = StudioSpecializations.getById(publishingStudio.studio.specializationId);
                if (specialization && specialization.effect && specialization.effect.type === 'stat_modifier') {
                    if (specialization.effect.stats[stat]) {
                        value *= specialization.effect.stats[stat];
                    }
                }
            }
            return value;
        };
    
        const writerMultiplier = hasRole(writer, 'writer', 'complete_author', 'mangaka') ? 1.0 : penalty;
        const artistMultiplier = hasRole(artist, 'penciller', 'complete_author', 'mangaka') ? 1.0 : penalty;
        const editorMultiplier = hasRole(editor, 'editorial_assistant', 'editor') ? 1.0 : penalty;
        const coverArtistMultiplier = coverArtist && hasRole(coverArtist, 'cover_artist', 'complete_author', 'penciller') ? 1.0 : penalty;
        const inkerMultiplier = inker && hasRole(inker, 'arte-finalista', 'complete_author', 'penciller') ? 1.0 : penalty;
    
        const writerPlotPart = (getStat(writer, 'escrita') + getStat(writer, 'creativity')) / 2;
        const editorPlotPart = (getStat(editor, 'leadership') + getStat(editor, 'discipline')) / 2;
        qualityScores.plot = ((writerPlotPart * writerMultiplier) + (editorPlotPart * editorMultiplier)) / 2;
    
        qualityScores.dialogue = ((getStat(writer, 'escrita') + getStat(writer, 'relationship')) / 2) * writerMultiplier;
        qualityScores.art = ((getStat(artist, 'desenho') + getStat(artist, 'creativity')) / 2) * artistMultiplier;
    
        if (inker) {
            qualityScores.inking = (((getStat(inker, 'discipline') + getStat(inker, 'desenho')) / 2) * inkerMultiplier);
        }
    
        const artistLayoutPart = (getStat(artist, 'discipline') + getStat(artist, 'productivity')) / 2;
        const editorLayoutPart = (getStat(editor, 'discipline') + getStat(editor, 'productivity')) / 2;
        qualityScores.layout = ((artistLayoutPart * artistMultiplier) + (editorLayoutPart * editorMultiplier)) / 2;
    
        qualityScores.cover = coverArtist ? (((getStat(coverArtist, 'desenho') + getStat(coverArtist, 'coloracao')) / 2) * coverArtistMultiplier) : (qualityScores.art * 0.5);
    
        if (colorist) {
            const coloristMultiplier = hasRole(colorist, 'colorist', 'complete_author') ? 1.0 : penalty;
            qualityScores.colors = (((getStat(colorist, 'coloracao') + getStat(colorist, 'productivity')) / 2) * coloristMultiplier);
        }
    
        qualityScores.editing = ((getStat(editor, 'discipline') + getStat(editor, 'leadership')) / 2) * editorMultiplier;
        
        for (const key in qualityScores) {
            qualityScores[key] = Math.min(99, Math.max(0, Math.round(qualityScores[key])));
        }
    
        return qualityScores;
    },

    createCompetitorState: function(comp) {
        // This function is for dynamically adding a new competitor during the game.
        // It assumes the 'comp' object is already structured correctly.
        const acquirableStudios = JSON.parse(JSON.stringify(comp.acquirableStudios || []));
        acquirableStudios.forEach(studio => {
            studio.logo = Game.generateLogoUrl(studio.name, 'studio');
            // Employees are already part of the comp object passed in.
        });

        Game.company.competitorState[comp.id] = {
            id: comp.id,
            name: comp.name,
            logo: comp.logo,
            country: comp.country,
            description: comp.description,
            marketShare: comp.marketShare,
            prestige: comp.prestige,
            cash: comp.cash,
            magazines: [], seals: [], characters: [],
            acquirableStudios: acquirableStudios, ongoingSeries: []
        };
    }
};
AIManager.handleCompetitorBankruptcy = function(competitorId) {
    const competitorState = this.getCompetitorState(competitorId);
    if (!competitorState) return;

    // Convert their studios into independent acquisition targets
    const acquiredIds = new Set(Game.company.acquiredStudios || []);
    const remainingStudios = (competitorState.acquirableStudios || []).filter(studio => !acquiredIds.has(studio.id));

    remainingStudios.forEach(studio => {
        // Create a new independent target from the studio's data
        const newTarget = {
            id: `fallen_studio_${studio.id}`,
            name: `${studio.name} (Independente)`,
            description: `Um estúdio que sobreviveu à falência da ${competitorState.name} e agora busca um novo comprador.`,
            cost: Math.floor(studio.cost * 0.7), // 30% discount
            prestige: Math.floor((studio.prestige || 10) * 0.8),
            fans: 0,
            popularity: 0,
            location: studio.location,
            studio: studio.studio,
            employees: studio.employees,
            characters: [], // Characters are lost
            series: [] // Series are lost
        };
        // Add to the global list of acquisition targets
        if (typeof AcquisitionTargets !== 'undefined') {
            AcquisitionTargets.list.push(newTarget);
        }
    });
    delete Game.company.competitorState[competitorId];
};
AIManager.handleStudioAcquisition = function(competitorId, acquiredStudioId) {

    const competitorState = this.getCompetitorState(competitorId);

    if (!competitorState) return;


    // Estúdio vendido
    const soldStudio = competitorState.acquirableStudios.find(
        studio => studio.id === acquiredStudioId
    );


    if (!soldStudio) return;



    // Selos e séries pertencentes ao estúdio vendido
    const sealsToReassign = (competitorState.seals || []).filter(
        seal => seal.ownerId === acquiredStudioId
    );
    const seriesToReassign = (competitorState.ongoingSeries || []).filter(
        series => series.studioId === acquiredStudioId
    );


    // Se não há ativos para transferir, apenas remove o estúdio e sai.
    if (sealsToReassign.length === 0 && seriesToReassign.length === 0) {
        competitorState.acquirableStudios =
            competitorState.acquirableStudios.filter(
                studio => studio.id !== acquiredStudioId
            );
        return;
    }



    const company = CompaniesDatabase.getCompanyById(competitorId);



    // =====================================================
    // REMOVE O ESTÚDIO VENDIDO PRIMEIRO
    // =====================================================

    competitorState.acquirableStudios =
        competitorState.acquirableStudios.filter(
            studio => studio.id !== acquiredStudioId
        );



    let availableStudios = competitorState.acquirableStudios;



    let newOwnerStudio;



    // =====================================================
    // EXISTE OUTRO ESTÚDIO
    // =====================================================

    if (availableStudios.length > 0) {


        newOwnerStudio =
            availableStudios[
                Math.floor(Math.random() * availableStudios.length)
            ];

    }



    // =====================================================
    // NÃO EXISTE NENHUM ESTÚDIO
    // CRIA UM NOVO
    // =====================================================

    else {


        const newId = `ai_created_studio_${Date.now()}`;
        // [CORREÇÃO] AIStudioNamesDatabase não existe. Usando um fallback com NamesDatabase.
        const newStudioName = `${NamesDatabase.lastNames[Math.floor(Math.random() * NamesDatabase.lastNames.length)]} Studios`;

        newOwnerStudio = {

            id: newId,

            name: newStudioName,
            logo: Game.generateLogoUrl(newStudioName, 'studio'),

            description:
            "Estúdio criado após venda do último estúdio original da editora.",

            employees: this._generateInitialEmployees(8, newId),

            initialEmployeeCount: 8,

            studio: {
                specializationId:
                    soldStudio.studio?.specializationId || "default"
            },

            createdByAI: true
        };


        competitorState.acquirableStudios.push(newOwnerStudio);


    }



    // =====================================================
    // MOVE OS SELOS
    // =====================================================
    sealsToReassign.forEach(seal => {

        seal.ownerId = newOwnerStudio.id;

    });

    // =====================================================
    // MOVE AS SÉRIES
    // =====================================================
    seriesToReassign.forEach(series => {
        const oldTeam = series.creativeTeam;
        const newTeam = AIManager._getAITeam(newOwnerStudio);

        series.studioId = newOwnerStudio.id;
        series.studioName = newOwnerStudio.name;

        // Se uma nova equipe foi encontrada, atualiza a série.
        if (Object.keys(newTeam).length > 0) {
            series.creativeTeam = newTeam;
        } else {
            // Se nenhuma equipe nova pôde ser formada, mantém a antiga para evitar que a série fique sem criadores.
            series.creativeTeam = oldTeam;
        }
    });



    // Conta personagens
    const sealIdsToReassign = new Set(sealsToReassign.map(s => s.id));
    const affectedCharacters =
        (competitorState.characters || []).filter(char =>
            sealsToReassign.some(
                seal => seal.id === char.sealId
            )
        );


    // Monta a mensagem de log
    const transferSummary = [];
    if (sealsToReassign.length > 0) {
        transferSummary.push(`${sealsToReassign.length} selo(s)`);
    }
    if (affectedCharacters.length > 0) {
        transferSummary.push(`${affectedCharacters.length} personagem(ns)`);
    }
    if (seriesToReassign.length > 0) {
        transferSummary.push(`${seriesToReassign.length} série(s)`);
    }

    if (transferSummary.length > 0) {
        Game.log(
            `- [COMP] 📚 A concorrente ${company.name} transferiu ${transferSummary.join(' e ')} para "${newOwnerStudio.name}".`
        );
    }


};