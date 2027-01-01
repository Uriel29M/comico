/*
==========================================================
 CÔMICO - DATABASE: EMPLOYEE PERSONALITY TRAITS
==========================================================
*/

const TraitsDatabase = {
    list: [
        {
            id: "creative",
            name: "💡 Criativo",
            description: "Possui uma imaginação fértil, o que aumenta a qualidade criativa dos projetos, mas pode se distrair facilmente."
        },
        {
            id: "visionary",
            name: "🔭 Visionário",
            description: "Pensa fora da caixa, gerando ideias revolucionárias que podem mudar o mercado, mas com alto risco."
        },
        {
            id: "perfectionist",
            name: "😤 Perfeccionista",
            description: "Obcecado por detalhes. Aumenta a qualidade final, mas pode atrasar entregas e se estressar com mais facilidade."
        },
        {
            id: "communicative",
            name: "🤝 Comunicativo",
            description: "Excelente em trabalhar em equipe, melhorando o relacionamento geral e facilitando colaborações."
        },
        {
            id: "competitive",
            name: "🔥 Competitivo",
            description: "Movido por desafios, o que aumenta sua produtividade, mas pode gerar rivalidades e aumentar seu ego."
        },
        {
            id: "lazy",
            name: "😴 Preguiçoso",
            description: "Tende a fazer o mínimo esforço necessário, o que impacta negativamente sua produtividade e disciplina."
        },
        {
            id: "neutral",
            name: "Equilibrado",
            description: "Um profissional padrão, sem grandes forças ou fraquezas de personalidade."
        }
    ],

    getRandomTrait: function() {
        // 25% chance of having no specific trait (being neutral)
        if (Math.random() < 0.25) {
            return this.list.find(t => t.id === "neutral");
        }
        // Return any trait except the last one (neutral)
        const activeTraits = this.list.slice(0, -1);
        return activeTraits[Math.floor(Math.random() * activeTraits.length)];
    },

    getTraitById: function(id) {
        return this.list.find(t => t.id === id) || this.list.find(t => t.id === "neutral");
    }
};