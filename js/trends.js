/*
==========================================================
 CÔMICO - MARKET TRENDS ENGINE v2.0 (Multiple Trends)
==========================================================
*/

const TrendsManager = {
    trends: [
        { id: 'super_boom', name: 'Boom dos Super-Heróis', type: 'genre', description: 'O público está faminto por capas e superpoderes. Revistas de heróis estão vendendo como nunca!', affectedGenre: 'super', multiplier: 1.5 },
        { id: 'noir_revival', name: 'Renascimento do Noir', type: 'genre', description: 'Detetives cínicos e cidades chuvosas estão em alta. O público quer mistério e sombras.', affectedGenre: 'noir', multiplier: 1.4 },
        { id: 'fantasy_craze', name: 'Febre da Fantasia', type: 'genre', description: 'Dragões, espadas e magia dominam a cultura pop. É a hora de lançar sua saga épica.', affectedGenre: 'fantasy', multiplier: 1.5 },
        { id: 'scifi_wave', name: 'Onda Sci-Fi', type: 'genre', description: 'Viagens espaciais e futuros distópicos capturaram a imaginação do público.', affectedGenre: 'scifi', multiplier: 1.4 },
        { id: 'super_fatigue', name: 'Fadiga de Super-Heróis', type: 'genre', description: 'O mercado está saturado de heróis. O público busca por algo novo e diferente.', affectedGenre: 'super', multiplier: 0.7 },
        { id: 'fantasy_slump', name: 'Queda da Fantasia', type: 'genre', description: 'O interesse por fantasia medieval diminuiu. Leitores procuram temas mais modernos.', affectedGenre: 'fantasy', multiplier: 0.75 },
        { id: 'recession', name: 'Crise Econômica', type: 'global', description: 'Uma recessão global diminuiu o poder de compra. As vendas de todos os produtos não essenciais, incluindo HQs, estão em queda.', multiplier: 0.82 },
        { id: 'economic_boom', name: 'Boom Econômico', type: 'global', description: 'A economia está aquecida e as pessoas estão gastando mais com entretenimento. As vendas de HQs estão em alta em todos os setores.', multiplier: 1.18 }
    ],

    init: function() {
        if (!Game.company.activeTrends) {
            Game.company.activeTrends = [];
        }
        // Se estiver carregando um jogo, uma tendência pode existir. Se não, ou se for um jogo novo, defina uma.
        if (Game.company.activeTrends.length === 0) {
            // Escolhe uma tendência aleatória da lista completa para o primeiro ano.
            const newTrend = this.trends[Math.floor(Math.random() * this.trends.length)];
            Game.company.activeTrends = [{
                id: newTrend.id,
                monthsLeft: 12 - (Game.time.month - 1) // Define os meses restantes para o ano atual
            }];
        }
    },

    updateTrends: function() {
        // Esta função é chamada mensalmente. A tendência só muda no início de um novo ano.
        if (Game.time.month === 1) {
            // Escolhe uma tendência aleatória da lista completa.
            const newTrend = this.trends[Math.floor(Math.random() * this.trends.length)];

            // Define como a única tendência ativa.
            Game.company.activeTrends = [{
                id: newTrend.id,
                monthsLeft: 12 // Dura o ano inteiro.
            }];
            Game.log(`- 📈 A tendência para este ano é: "${newTrend.name}"!`);
        } else if (Game.company.activeTrends && Game.company.activeTrends.length > 0) {
            // Apenas diminui o contador para os meses restantes.
            Game.company.activeTrends[0].monthsLeft--;
        }
    },

    getActiveTrends: function() {
        if (!Game.company.activeTrends) return [];
        return Game.company.activeTrends.map(activeTrend => {
            const trendData = this.trends.find(t => t.id === activeTrend.id);
            return {
                ...trendData,
                monthsLeft: activeTrend.monthsLeft
            };
        });
    },

    getGenreMultiplier: function(genreId) {
        let totalMultiplier = 1.0;
        if (Game.company.activeTrends) {
            Game.company.activeTrends.forEach(activeTrend => {
                const trendData = this.trends.find(t => t.id === activeTrend.id);
                if (trendData && trendData.type === 'genre' && trendData.affectedGenre === genreId) {
                    totalMultiplier *= trendData.multiplier;
                }
            });
        }
        return totalMultiplier;
    },

    getGlobalMultiplier: function() {
        if (Game.company.activeTrends) {
            const globalTrend = Game.company.activeTrends.find(activeTrend => {
                const trendData = this.trends.find(t => t.id === activeTrend.id);
                return trendData && trendData.type === 'global';
            });
            if (globalTrend) return this.trends.find(t => t.id === globalTrend.id).multiplier;
        }
        return 1.0;
    }
};