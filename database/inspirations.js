/*
==========================================================
 CÔMICO - DATABASE: INSPIRATIONS & TROPES
==========================================================
*/

const InspirationsDatabase = {
    list: [
        {
            id: "mythology",
            name: "Mitologia Antiga",
            category: "Cultura",
            description: "Deuses, lendas e monstros clássicos adaptados para o mundo moderno.",
            bonus: { quality: 1.1, fans: 1.15 }
        },
        {
            id: "pulp_fiction",
            name: "Pulp Retrô",
            category: "Estilo",
            description: "Histórias baratas de detetives, monstros e espionagem dos anos 1940.",
            bonus: { speed: 1.1, quality: 1.05 }
        },
        {
            id: "cyberpunk",
            name: "Futuro Distópico / Cyberpunk",
            category: "Cenário",
            description: "Neon, megacorporações, implantes cibernéticos e rebeldia urbana.",
            bonus: { quality: 1.2, prestige: 1.1 }
        },
        {
            id: "folclore_nacional",
            name: "Folclore Regional",
            category: "Cultura",
            description: "Lendas urbanas, causos e figuras míticas do interior e das grandes metrópoles.",
            bonus: { fans: 1.25, quality: 1.05 }
        },
        {
            id: "cosmic_horror",
            name: "Terror Cósmico",
            category: "Gênero",
            description: "Entidades indescritíveis e a fragilidade da mente humana diante do desconhecido.",
            bonus: { prestige: 1.2, quality: 1.15 }
        }
    ],

    getRandomInspiration: function() {
        return this.list[Math.floor(Math.random() * this.list.length)];
    },

    getInspirationById: function(id) {
        return this.list.find(i => i.id === id) || this.list[0];
    }
};