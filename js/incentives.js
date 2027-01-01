/*
==========================================================
 CÔMICO - DATABASE: CULTURAL INCENTIVES
==========================================================
*/

const IncentivesDatabase = {
    list: [
        {
            id: 'rouanet',
            name: 'Lei Rouanet (Projeto Cultural)',
            description: 'Projetos que promovem a cultura nacional, história ou artes.',
            baseChance: 15, // %
            reward: 75000
        },
        {
            id: 'proac',
            name: 'PROAC (Ação Cultural Estadual)',
            description: 'Projetos com foco educativo ou de impacto social regional.',
            baseChance: 25, // %
            reward: 40000
        }
    ],

    getById: function(id) {
        return this.list.find(i => i.id === id);
    }
};