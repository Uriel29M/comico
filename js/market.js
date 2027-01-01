/*
==========================================================
 CÔMICO - MARKET & DISTRIBUTION ENGINE v1.0
==========================================================
*/

const MarketManager = {
    init: function() {
        if (!Game.company.unlockedMarkets || Game.company.unlockedMarkets.length === 0) {
            Game.company.unlockedMarkets = ["sao_paulo"]; // Default starting market
            Game.log("📈 Seu mercado inicial de distribuição é São Paulo.");
        }
    },

    getExpansionCost: function(city) {
        // Cost is based on market size and prestige modifier
        return Math.floor(city.marketSize * 0.5 + (city.prestigeModifier * 10000));
    },

    expand: function(cityId) {
        const city = CitiesDatabase.getCityById(cityId);
        if (!city) return;

        if (this.isUnlocked(cityId)) {
            UIPages.openInfoModal("Mercado Desbloqueado", "Você já distribui suas revistas neste mercado.");
            return;
        }

        const marketDirector = EmployeeManager.getManagementRole('market_director');
        const maxMarkets = marketDirector ? 1 + Math.floor(marketDirector.stats.productivity / 25) : 1;
        if (Game.company.unlockedMarkets.length >= maxMarkets) {
            UIPages.openInfoModal("Limite de Mercados", `Seu Diretor Editorial (${marketDirector.name}) não consegue gerenciar mais mercados. Aumente a Produtividade dele para expandir mais.`);
            return;
        }

        const cost = this.getExpansionCost(city);
        if (Game.company.money < cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Dinheiro insuficiente. Você precisa de R$ ${cost.toLocaleString('pt-BR')} para expandir para ${city.name}.`);
            return;
        }

        if (confirm(`Expandir a distribuição para ${city.name} custará R$ ${cost.toLocaleString('pt-BR')}. Deseja continuar?`)) {
            Game.company.money -= cost;
            Game.company.unlockedMarkets.push(cityId);
            Game.log(`🌍 Sua editora expandiu a distribuição para ${city.name}!`);
            UI.refresh();
        }
    },

    isUnlocked: function(cityId) {
        return Game.company.unlockedMarkets.includes(cityId);
    },

    getTotalMarketSize: function() {
        let totalSize = 0;
        Game.company.unlockedMarkets.forEach(cityId => {
            const city = CitiesDatabase.getCityById(cityId);
            if (city) {
                totalSize += city.marketSize;
            }
        });
        return totalSize;
    },

    getForeignMarketRatio: function() {
        let totalSize = 0;
        let foreignSize = 0;
        Game.company.unlockedMarkets.forEach(cityId => {
            const city = CitiesDatabase.getCityById(cityId);
            if (city) {
                totalSize += city.marketSize;
                if (city.country !== "Brasil") { // Assumindo que "Brasil" é o mercado doméstico
                    foreignSize += city.marketSize;
                }
            }
        });
        if (totalSize === 0) return 0;
        return foreignSize / totalSize;
    },

    getAveragePrestigeModifier: function() {
        if (Game.company.unlockedMarkets.length === 0) return 1;
        
        let totalModifier = 0;
        Game.company.unlockedMarkets.forEach(cityId => {
            const city = CitiesDatabase.getCityById(cityId);
            if (city) {
                totalModifier += city.prestigeModifier;
            }
        });
        return totalModifier / Game.company.unlockedMarkets.length;
    }
};