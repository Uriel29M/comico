/*
==========================================================
 CÔMICO - POPULARITY ENGINE v1.0
==========================================================
*/

const PopularityManager = {
    /**
     * Calcula e atualiza a popularidade geral da empresa.
     * A popularidade é uma média ponderada da popularidade das séries, fama da equipe e base de fãs.
     */
    calculateCompanyPopularity: function() {
        const c = Game.company;

        // 1. Popularidade das Séries (Series Score, 0-99)
        // Média de popularidade das 5 séries ativas mais populares.
        let seriesScore = 0;
        if (c.ongoingSeries && c.ongoingSeries.length > 0) {
            const topSeries = [...c.ongoingSeries]
                .filter(s => s.status === 'active')
                .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
                .slice(0, 5);
            
            if (topSeries.length > 0) {
                const totalPopularity = topSeries.reduce((sum, series) => sum + (series.popularity || 0), 0);
                seriesScore = totalPopularity / topSeries.length;
            }
        }

        // 2. Fama da Equipe (Team Fame Score, 0-99)
        // Média de fama dos 5 funcionários mais famosos.
        let teamFameScore = 0;
        const activeEmployees = EmployeeManager.getActiveEmployees();
        if (activeEmployees.length > 0) {
            const topEmployees = [...activeEmployees]
                .sort((a, b) => (b.stats.fama || 0) - (a.stats.fama || 0))
                .slice(0, 5);
            
            const totalFame = topEmployees.reduce((sum, emp) => sum + (emp.stats.fama || 0), 0);
            teamFameScore = topEmployees.length > 0 ? totalFame / topEmployees.length : 0;
        }

        // 3. Base de Fãs (Fan Base Score, 0-99)
        // A cada 2.000 fãs, ganha-se 1 ponto de popularidade.
        const fanBaseScore = Math.min(99, (c.fans || 0) / 2000);

        // A popularidade final é uma média ponderada.
        // 50% do sucesso das séries, 30% da fama da equipe, 20% da base de fãs.
        const totalPopularity = (seriesScore * 0.5) + (teamFameScore * 0.3) + (fanBaseScore * 0.2);

        c.popularity = Math.min(99, Math.max(0, Math.round(totalPopularity)));
    }
};