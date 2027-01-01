/*
==========================================================
 CÔMICO - DATABASE: POWERS & ABILITIES
==========================================================
*/

const PowersDatabase = {
    list: [
        { id: "super_strength", name: "Super Força", category: "Físico", description: "Poder bruto capaz de demolir obstáculos e erguer pesos colossais." },
        { id: "flight", name: "Voo", category: "Mobilidade", description: "Capacidade de desafiar a gravidade e planar pelos céus em alta velocidade." },
        { id: "telepathy", name: "Telepatia", category: "Mental", description: "Ler mentes, projetar pensamentos e manipular psiquicamente o ambiente." },
        { id: "invisibility", name: "Invisibilidade", category: "Furtividade", description: "Dobrar a luz ao redor do corpo para sumir completamente da visão." },
        { id: "energy_blast", name: "Rajada de Energia", category: "Combate", description: "Disparar feixes concentrados de pura energia ou fótons." },
        { id: "speed_force", name: "Super Velocidade", category: "Mobilidade", description: "Mover-se a velocidades supersônicas, desacelerando o tempo ao redor." },
        { id: "regeneration", name: "Fator de Cura", category: "Sobrevivência", description: "Regenerar tecidos e curar ferimentos graves em segundos." },
        { id: "necromancy", name: "Necromancia", category: "Místico", description: "Invocar e comandar entidades ou forças do além-tumba." },
        { id: "tech_genius", name: "Gênio Tecnológico", category: "Mental", description: "Domínio absoluto sobre engenharia avançada, cibernética e gadgets." }
    ],

    getRandomPower: function() {
        return this.list[Math.floor(Math.random() * this.list.length)];
    },

    getPowersByCategory: function(category) {
        return this.list.filter(p => p.category === category);
    },

    getPowerById: function(id) {
        return this.list.find(p => p.id === id) || this.list[0];
    }
};