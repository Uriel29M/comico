/*
==========================================================
 CÔMICO - PRESTIGE ENGINE v1.0
==========================================================
*/

const PrestigeManager = {
    /**
     * Calcula e atualiza o prestígio geral da empresa.
     * O prestígio é uma média simples de 4 pilares: Força da PI, Qualidade das Publicações, Estrutura da Empresa e Poder da Marca.
     */
    calculateCompanyPrestige: function() {
        // 1. Força da PI (IP Strength Score, 0-99)
        // Média de popularidade dos 5 personagens mais populares.
        let ipScore = 0;
        if (Game.company.characters && Game.company.characters.length > 0) {
            const topCharacters = [...Game.company.characters]
                .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
                .slice(0, 5);
            const totalPopularity = topCharacters.reduce((sum, char) => sum + (char.popularity || 0), 0);
            ipScore = topCharacters.length > 0 ? totalPopularity / topCharacters.length : 0;
        }

        // 2. Qualidade das Publicações (Publication Quality Score, 0-99)
        // Média de qualidade da última edição das 5 séries ativas de maior popularidade.
        let publicationScore = 0;
        if (Game.company.ongoingSeries && Game.company.ongoingSeries.length > 0) {
            const topSeries = [...Game.company.ongoingSeries]
                .filter(s => s.status === 'active' && s.history.length > 0)
                .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
                .slice(0, 5);
            
            if (topSeries.length > 0) {
                const totalQuality = topSeries.reduce((sum, series) => {
                    const lastIssue = series.history[series.history.length - 1];
                    return sum + (lastIssue ? lastIssue.quality : 0);
                }, 0);
                publicationScore = totalQuality / topSeries.length;
            }
        }

        // 3. Estrutura da Empresa (Structure Score, 0-99)
        // Prestígio da melhor sede física que a empresa possui.
        let structureScore = 0;
        if (Game.company.studios && Game.company.studios.length > 0) {
            structureScore = Game.company.studios.reduce((max, ownedStudio) => {
                const studioData = StudioManager.catalog.find(s => s.id === ownedStudio.id);
                return Math.max(max, (studioData && studioData.prestige) || 0);
            }, 0);
        }

        // 4. Poder da Marca (Brand Power Score, 0-99)
        // Baseado no número de fãs. A cada 1.000 fãs, ganha-se 1 ponto de prestígio.
        // Mercados de maior prestígio (ex: NY, Paris) aceleram esse ganho.
        const avgPrestigeMod = (typeof MarketManager !== 'undefined') ? MarketManager.getAveragePrestigeModifier() : 1.0;
        const brandScore = Math.min(99, ((Game.company.fans || 0) / 1000) * avgPrestigeMod);

        // O prestígio final é a média simples das 4 pontuações.
        const totalPrestige = (ipScore + publicationScore + structureScore + brandScore) / 4;

        // Adiciona logs de depuração no console para analisar cada pilar do cálculo.
        console.log("%c--- Cálculo de Prestígio Mensal ---", "color: #8257e5; font-weight: bold;");
        console.table({
            "Força da PI (Personagens)": ipScore.toFixed(2),
            "Qualidade das Publicações (Séries)": publicationScore.toFixed(2),
            "Estrutura da Empresa (Sedes)": structureScore.toFixed(2),
            "Poder da Marca (Fãs)": brandScore.toFixed(2)
        });
        console.log(`Média dos Pilares (Prestígio Final): ${totalPrestige.toFixed(2)}`);
        console.log("------------------------------------");

        Game.company.prestige = Math.min(99, Math.max(0, Math.round(totalPrestige)));
    }
};