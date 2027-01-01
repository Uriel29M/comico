/*
==========================================================
 CÔMICO - RELATIONSHIP ENGINE v1.0
==========================================================
*/

const RelationshipManager = {
    init: function() {
        Game.company.employees.forEach(emp => {
            if (!emp.relationships) {
                emp.relationships = {}; // { employeeId: value (-100 to 100) }
            }
        });
    },

    // Gets the relationship value between two employees
    getRelationshipValue: function(emp1Id, emp2Id) {
        const emp1 = Game.company.employees.find(e => e.id === emp1Id);
        if (emp1 && emp1.relationships && emp1.relationships[emp2Id] !== undefined) {
            return emp1.relationships[emp2Id];
        }
        return 0; // Neutral
    },

    // Changes the relationship value between two employees (symmetrically)
    changeRelationship: function(emp1Id, emp2Id, valueChange) {
        if (emp1Id === emp2Id) return;

        const emp1 = Game.company.employees.find(e => e.id === emp1Id);
        const emp2 = Game.company.employees.find(e => e.id === emp2Id);

        if (!emp1 || !emp2) return;

        // Ensure relationship objects exist
        if (!emp1.relationships) emp1.relationships = {};
        if (!emp2.relationships) emp2.relationships = {};

        // Get current values or default to 0
        const currentVal1 = emp1.relationships[emp2Id] || 0;
        const currentVal2 = emp2.relationships[emp1Id] || 0;

        // Update values, clamping between -100 and 100
        emp1.relationships[emp2Id] = Math.max(-100, Math.min(100, currentVal1 + valueChange));
        emp2.relationships[emp1Id] = Math.max(-100, Math.min(100, currentVal2 + valueChange));
    },

    // Monthly simulation of relationship changes
    updateRelationships: function() {
        const employees = Game.company.employees;
        if (employees.length < 2) return;

        // Iterate through all unique pairs of employees
        for (let i = 0; i < employees.length; i++) {
            for (let j = i + 1; j < employees.length; j++) {
                const emp1 = employees[i];
                const emp2 = employees[j];

                if (emp1.isDirector || emp2.isDirector) continue; // Skip director for now

                let change = 0;
                const trait1 = TraitsDatabase.getTraitById(emp1.traitId);
                const trait2 = TraitsDatabase.getTraitById(emp2.traitId);

                // Personality interactions
                if (trait1.id === 'communicative' || trait2.id === 'communicative') {
                    change += 0.5; // Communicative people tend to get along
                }
                if (trait1.id === 'competitive' && trait2.id === 'competitive') {
                    change -= 0.75; // Two competitive people are more likely to clash
                }
                if ((trait1.id === 'perfectionist' && trait2.id === 'lazy') || (trait1.id === 'lazy' && trait2.id === 'perfectionist')) {
                    change -= 1; // Perfectionists and lazy people don't mix well
                }
                if (trait1.id === 'competitive' && trait2.id === 'lazy') {
                    change -= 0.5;
                }

                // Stress bleed-over
                if (emp1.stress > 70) {
                    change -= 0.5; // Stressed people are irritable
                }
                if (emp2.stress > 70) {
                    change -= 0.5;
                }

                // Small random drift
                change += (Math.random() * 1) - 0.5;

                if (change !== 0) {
                    this.changeRelationship(emp1.id, emp2.id, change);
                }
            }
        }
    },

    // Calculates a synergy score based on the team's relationships
    getTeamSynergy: function(writer, artist, editor) {
        let synergy = 0;
        synergy += this.getRelationshipValue(writer.id, artist.id);
        synergy += this.getRelationshipValue(editor.id, writer.id);
        synergy += this.getRelationshipValue(editor.id, artist.id);
        return (synergy / 297) * 15; // 3 * 99 = 297 is the max possible relationship sum
    }
};