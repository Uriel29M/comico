/*
==========================================================
 CÔMICO - MARKETING MANAGER v2.0 (Social Media & Ads)
==========================================================
*/

const MarketingManager = {
    campaignTypes: {
        'social_post': { name: 'Post em Rede Social', cost: 500, duration: 1, description: 'Aumenta a base de fãs com uma postagem. Pode viralizar.' },
        'online_ad': { name: 'Anúncio Online', cost: 2000, duration: 2, description: 'Impulsiona as vendas de uma série específica por 2 meses.' },
        'print_ad': { name: 'Anúncio Impresso', cost: 7500, duration: 3, description: 'Grande campanha em mídias tradicionais. Aumenta muito as vendas por 3 meses.' }
    },

    init: function() {
        if (!Game.company.activeCampaigns) {
            Game.company.activeCampaigns = [];
        }
        if (Game.company.marketingCampaignsThisMonth === undefined) {
            Game.company.marketingCampaignsThisMonth = [];
        }
    },

    launchCampaign: function(campaignType, seriesId = null) {
        if (Game.company.marketingCampaignsThisMonth.includes(campaignType)) {
            UIPages.openInfoModal("Campanha Repetida", "Você já realizou uma campanha deste tipo este mês. Tente um tipo diferente ou aguarde o próximo mês.");
            return false;
        }

        const socialMediaManager = EmployeeManager.getManagementRole('social_media');
        if (!socialMediaManager) {
            UIPages.openInfoModal("Funcionário Necessário", "Você precisa de um Social Media para gerenciar campanhas de marketing.");
            return false;
        }

        const campaignData = this.campaignTypes[campaignType];
        if (!campaignData) {
            UIPages.openInfoModal("Erro", "Tipo de campanha inválido.");
            return false;
        }

        if (campaignType !== 'social_post' && !seriesId) {
            UIPages.openInfoModal("Série Necessária", "Você precisa selecionar uma série para esta campanha.");
            return false;
        }

        if (Game.company.money < campaignData.cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você não tem dinheiro para esta campanha. Custo: R$ ${campaignData.cost.toLocaleString('pt-BR')}`);
            return false;
        }

        Game.company.money -= campaignData.cost;

        const newCampaign = {
            id: 'campaign_' + Date.now(),
            seriesId: seriesId,
            type: campaignType,
            duration: campaignData.duration,
            effectiveness: socialMediaManager.stats.creativity // Base effectiveness on manager's skill
        };

        Game.company.activeCampaigns.push(newCampaign);
        
        const series = seriesId ? Game.company.ongoingSeries.find(s => s.id === seriesId) : null;
        const targetName = series ? `para a série "${series.baseTitle}"` : "";
        Game.log(`📢 Uma nova campanha de "${campaignData.name}" foi iniciada ${targetName}.`);

        // Add this campaign type to the list of campaigns used this month
        Game.company.marketingCampaignsThisMonth.push(campaignType);

        // Social media posts have an immediate effect
        if (campaignType === 'social_post') {
            this.resolveSocialPost(newCampaign);
        }

        UI.refresh();
        return true;
    },

    resolveSocialPost: function(campaign) {
        const socialMediaManager = EmployeeManager.getManagementRole('social_media');
        const creativity = socialMediaManager ? socialMediaManager.stats.creativity : 10;

        // Base fan gain
        let fanGain = 100 + (creativity * 10);

        // Viral chance
        const viralChance = creativity / 4; // Max 25% chance at 99 creativity
        if (Math.random() * 100 < viralChance) {
            const viralMultiplier = 2 + (Math.random() * 8); // 2x to 10x multiplier
            fanGain = Math.floor(fanGain * viralMultiplier);
            Game.log(`⭐ VIRAL! Sua postagem explodiu nas redes sociais, gerando um ganho massivo de fãs!`);
        }
        
        fanGain = Math.floor(fanGain);
        Game.company.fans += fanGain;
        Game.log(`- Sua postagem alcançou novos leitores, resultando em +${fanGain.toLocaleString('pt-BR')} fãs.`);
    },

    getSalesMultiplier: function(seriesId) {
        let multiplier = 1.0;
        if (!Game.company.activeCampaigns) return multiplier;

        Game.company.activeCampaigns.forEach(campaign => {
            if (campaign.seriesId === seriesId) {
                let campaignBonus = 0;
                const effectiveness = campaign.effectiveness || 50;

                if (campaign.type === 'online_ad') {
                    campaignBonus = (effectiveness / 99) * 0.30; // Max 30% increase
                } else if (campaign.type === 'print_ad') {
                    campaignBonus = (effectiveness / 99) * 0.60; // Max 60% increase
                }

                // Check for studio specialization
                const series = Game.company.ongoingSeries.find(s => s.id === seriesId);
                if (series && series.studioId) {
                    const studio = CreativeStudioManager.getStudioById(series.studioId);
                    if (studio && studio.specializationId) {
                        const specialization = StudioSpecializations.getById(studio.specializationId);
                        if (specialization && specialization.effect && specialization.effect.type === 'marketing_efficiency') {
                            campaignBonus *= specialization.effect.value;
                        }
                    }
                }
                multiplier += campaignBonus;
            }
        });
        return multiplier;
    },

    processMonthlyCampaigns: function() {
        // Reset the list of campaigns used this month
        Game.company.marketingCampaignsThisMonth = [];

        if (!Game.company.activeCampaigns) return;

        for (let i = Game.company.activeCampaigns.length - 1; i >= 0; i--) {
            const campaign = Game.company.activeCampaigns[i];
            campaign.duration--;
            if (campaign.duration <= 0) {
                const endedCampaign = Game.company.activeCampaigns.splice(i, 1)[0];
                const campaignData = this.campaignTypes[endedCampaign.type];
                
                if (endedCampaign.seriesId) {
                    const series = Game.company.ongoingSeries.find(s => s.id === endedCampaign.seriesId);
                    if (series) {
                        Game.log(`📢 A campanha de "${campaignData.name}" para "${series.baseTitle}" terminou.`);
                    }
                }
            }
        }
    }
};
