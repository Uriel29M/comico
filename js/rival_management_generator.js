/*
==========================================================
 CÔMICO - RIVAL MANAGEMENT GENERATOR v1.0
==========================================================
*/

const RivalManagementGenerator = {
    // Simple name lists for generation
    firstNames: ["Alex", "Ben", "Chris", "Dana", "Eric", "Frank", "Gail", "Helen", "Isaac", "Joan", "Ken", "Laura", "Mike", "Nancy", "Oscar", "Pat", "Quinn", "Rachel", "Sam", "Tom", "Ursula", "Vic", "Walter", "Zoe", "Dan", "Jeff", "Rob", "Scott", "Ted", "C.B."],
    lastNames: ["Smith", "Jones", "Miller", "Davis", "Garcia", "Wilson", "Lee", "Hall", "Allen", "Young", "King", "Wright", "Hill", "Scott", "Green", "Adams", "Baker", "Nelson", "Carter", "Dillon", "Stephenson", "Liefeld", "Richardson", "Ryall", "Garrett", "Pearl", "Hamada"],

    // Profiles defining the "personality" of each publisher type for stat generation
    profiles: {
        'corporate_giant': {
            base: { leadership: 80, discipline: 75, creativity: 70, relationship: 60, productivity: 75, fama: 40 },
            variance: { leadership: 15, discipline: 20, creativity: 25, relationship: 25, productivity: 15, fama: 30 },
            role_focus: {
                'editor_in_chief': { leadership: 1.15, discipline: 1.1 },
                'market_director': { creativity: 1.2, relationship: 1.1 },
                'financial_director': { discipline: 1.25, productivity: 1.1, relationship: 0.7 },
                'executive_producer': { productivity: 1.2, leadership: 1.1 }
            }
        },
        'indie_powerhouse': {
            base: { leadership: 65, discipline: 50, creativity: 85, relationship: 80, productivity: 60, fama: 60 },
            variance: { leadership: 20, discipline: 25, creativity: 14, relationship: 15, productivity: 25, fama: 25 },
            role_focus: {
                'market_director': { creativity: 1.15, relationship: 1.1 },
                'spokesperson': { fama: 1.2, relationship: 1.15, discipline: 0.8 }
            }
        },
        'niche_specialist': {
            base: { leadership: 70, discipline: 70, creativity: 75, relationship: 75, productivity: 70, fama: 30 },
            variance: { leadership: 15, discipline: 15, creativity: 15, relationship: 20, productivity: 15, fama: 20 },
            role_focus: {
                'editor_in_chief': { leadership: 1.1, relationship: 1.15 },
                'editor': { discipline: 1.15, creativity: 1.05 }
            }
        },
        'commercial_publisher': {
            base: { leadership: 75, discipline: 80, creativity: 60, relationship: 80, productivity: 85, fama: 20 },
            variance: { leadership: 10, discipline: 15, creativity: 20, relationship: 15, productivity: 10, fama: 25 },
            role_focus: {
                'editor_in_chief': { leadership: 1.1, productivity: 1.1 },
                'market_director': { relationship: 1.2, productivity: 1.1, creativity: 0.9 }
            }
        }
    },

    // Roles to be generated for each publisher type
    roleSets: {
        'hqs_maravilha': { profile: 'corporate_giant', roles: ['editor_in_chief', 'market_director', 'financial_director'] },
        'cd_quadrinhos': { profile: 'corporate_giant', roles: ['editor_in_chief', 'market_director', 'executive_producer'] },
        'editora_imagem': { profile: 'indie_powerhouse', roles: ['market_director', 'spokesperson'] },
        'cavalo_negro': { profile: 'niche_specialist', roles: ['editor_in_chief', 'editor'] },
        'ydw_publicacoes': { profile: 'commercial_publisher', roles: ['editor_in_chief', 'market_director'] },
        'random_publisher_template': { profile: 'indie_powerhouse', roles: ['editor_in_chief', 'market_director'] } // Para concorrentes aleatórios
    },

    /**
     * Generates a full management team for a given rival publisher.
     * @param {object} rival - The rival publisher object from the database.
     */
    generateRivalManagementTeam: function(rival) {
        let roleSet = this.roleSets[rival.id];
        if (!roleSet) {
            // Fallback to a default template if a specific one isn't found.
            roleSet = this.roleSets['random_publisher_template'];
        }

        const profile = this.profiles[roleSet.profile];
        if (!profile) {
            console.warn(`No generation profile found for: ${roleSet.profile}`);
            return [];
        }

        const generatedTeam = [];
        const usedNames = new Set();

        for (const roleId of roleSet.roles) {
            // 1. Generate a unique name
            let name;
            do {
                const firstName = this.firstNames[Math.floor(Math.random() * this.firstNames.length)];
                const lastName = this.lastNames[Math.floor(Math.random() * this.lastNames.length)];
                name = `${firstName} ${lastName}`;
            } while (usedNames.has(name));
            usedNames.add(name);

            // 2. Generate stats based on profile and role
            const stats = {};
            for (const statKey in profile.base) {
                const baseValue = profile.base[statKey];
                const variance = profile.variance[statKey];
                
                // Start with base value + random variance
                let finalValue = baseValue + (Math.random() * variance * 2) - variance;

                // Apply role-specific focus multiplier
                if (profile.role_focus[roleId] && profile.role_focus[roleId][statKey]) {
                    finalValue *= profile.role_focus[roleId][statKey];
                }

                // Clamp the value between 1 and 99
                stats[statKey] = Math.min(99, Math.max(1, Math.round(finalValue)));
            }
            
            // Add core skills for roles that might need them
            stats.escrita = Math.floor(Math.random() * 40) + 10;
            stats.desenho = Math.floor(Math.random() * 40) + 10;
            stats.coloracao = Math.floor(Math.random() * 40) + 10;
            stats.ego = Math.floor(Math.random() * 50) + 20;

            // 3. Generate gender and face
            const gender = Math.random() < 0.5 ? 'male' : 'female';
            const randomIndex = Math.floor(Math.random() * 80);

            // 4. Create the employee object
            const employee = {
                id: `rival_emp_${rival.id}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                name: name,
                role: roleId, // The management role ID
                roleId: roleId,
                stats: stats,
                traitId: TraitsDatabase.getRandomTrait().id,
                faceImage: `https://xsgames.co/randomusers/assets/avatars/${gender}/${randomIndex}.jpg`
            };
            generatedTeam.push(employee);
        }
        
        return generatedTeam;
    },

    /**
     * Initializes management for all rivals that don't have it.
     * This should be called once when the game loads.
     */
    initializeAllRivalManagers: function() {
        const allRivals = CompaniesDatabase.getAllCompanies();
        let generatedCount = 0;

        allRivals.forEach(rival => {
            // Check if the rival in the database has an empty employees array
            if (rival.employees && rival.employees.length === 0) {
                const newTeam = this.generateRivalManagementTeam(rival);
                rival.employees = newTeam;
                generatedCount += newTeam.length;

                // Also update the live state in AIManager if it exists
                const rivalState = (typeof AIManager !== 'undefined') ? AIManager.getCompetitorState(rival.id) : null;
                if (rivalState) {
                    rivalState.employees = newTeam;
                }
            }
        });

        if (generatedCount > 0) {
            console.log(`RivalManagementGenerator: Generated ${generatedCount} management employees for rival publishers.`);
        }
    }
};