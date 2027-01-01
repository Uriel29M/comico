/*
==========================================================
 CÔMICO - STUDIOS ENGINE v3.0 (Living Office)
==========================================================
*/

const StudioFeatures = {
    "biblioteca": { name: "Biblioteca", icon: "📚", description: "+10% de velocidade para Roteiristas.", cost: 40000, prestige: 10 },
    "estacionamento": { name: "Estacionamento", icon: "🚗", description: "Reduz o estresse da equipe (+5 Felicidade).", cost: 25000, prestige: 2 },
    "cafeteria": { name: "Cafeteria", icon: "☕", description: "Reduz o estresse da equipe (-10% Estresse).", cost: 30000, prestige: 5 },
    "auditorio": { name: "Auditório", icon: "🎭", description: "Permite a realização de eventos com fãs.", cost: 75000, prestige: 20 },
    "sala_reuniao": { name: "Sala de Reunião", icon: "🤝", description: "Melhora a sinergia da equipe (+5% Coordenação).", cost: 20000, prestige: 5 },
    "estudio_gravacao": { name: "Estúdio de Gravação", icon: "🎙️", description: "Permite a gravação de podcasts para marketing.", cost: 50000, prestige: 15 },
    "loja_fisica": { name: "Loja Física", icon: "🏪", description: "Gera renda passiva mensal.", cost: 100000, prestige: 10 },
    "arquivo": { name: "Arquivo", icon: "🗄️", description: "Permite a reimpressão de edições de sucesso.", cost: 35000, prestige: 3 },
    "museu": { name: "Museu", icon: "🏛️", description: "Gera prestígio passivo mensal.", cost: 120000, prestige: 30 },
    "terraco": { name: "Terraço", icon: "🌇", description: "Aumenta a inspiração da equipe.", cost: 45000, prestige: 8 }
};

const StudioManager = {
    // Lista de estúdios disponíveis para compra no jogo
    catalog: [
        {
            id: "quarto",
            name: "Seu quarto",
            description: "Pranchetas, computador e pilhas de papel ocupam quase todo o quarto.",
            cost: 0,
            upkeep: 0,
            capacity: 2,
            bonus: 0.95,
            prestige: 0,
            comfort: 2,
            parking: 1,
            noise: 7,
            security: 2,
            inspiration: 1,
            potentialFeatures: [],
            unlockedFeatures: []
        },
        {
        id: "arvore",
        name: "Casa na Arvore",
        description: "Um esconderijo perfeito para criar grandes histórias.",
        cost: 100,
        upkeep: 100,
        capacity: 3,
        bonus: 1.0,
        prestige: 1,
        comfort: 3,
        parking: 1,
        noise: 8,
        security: 1,
        inspiration: 5,
        potentialFeatures: [],
        unlockedFeatures: []
    },

      {
            id: "porao",
            name: "Porão da sua ex",
            description: "Só você não superou ainda.",
            cost: 300,
            upkeep: 100,
            capacity: 5,
            bonus: 0.9,
            prestige: -5,
            comfort: 1,
            parking: 2,
            noise: 6,
            security: 3,
            inspiration: -10,
            potentialFeatures: [],
            unlockedFeatures: []
        },

 {
            id: "abandonada",
            name: "Casa abandonada",
            description: "Um espaço modesto, apertado, mas com muita paixão e zero custos de aluguel",
            cost: 0,
            upkeep: 0,
            capacity: 7,
            bonus: 0.85,
            prestige: -10,
            comfort: 1,
            parking: 1,
            noise: 9,
            security: 1,
            inspiration: -20,
            potentialFeatures: [],
            unlockedFeatures: []
            
        },

        {
            id: "garagem",
            name: "Garagem da sua mãe",
            description: "Ela trás bolo, mas você tem que ajudar nas contas.",
            cost: 500,
            upkeep: 500,
            capacity: 5,
            bonus: 1.05,
            prestige: 2,
            comfort: 4,
            parking: 3,
            noise: 6,
            security: 4,
            inspiration: 2,
            potentialFeatures: ["estacionamento"],
            unlockedFeatures: []
        },

 

        {
            id: "sala",
            name: "Sala Comercial Alugada",
            description: "Um escritório simples no centro da cidade. Já dá um ar mais profissional.",
            cost: 1500,
            upkeep: 700,
            capacity: 9,
            bonus: 1.1,
            prestige: 5,
            comfort: 5,
            parking: 2,
            noise: 8,
            security: 5,
            inspiration: 4,
            potentialFeatures: ["estacionamento", "sala_reuniao"],
            unlockedFeatures: []
        },

        {
        id: "kitnet",
        name: "Kitnet-Estúdio",
        description: "Pequena, mas organizada. Já parece uma empresa de verdade.",
        cost: 12000,
        upkeep: 450,
        capacity: 12,
        bonus: 1.12,
        prestige: 8,
        comfort: 6,
        parking: 4,
        noise: 5,
        security: 6,
        inspiration: 6,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria"],
        unlockedFeatures: ["estacionamento"]
    },
    {
        id: "escritorio",
        name: "Escritório Comercial",
        description: "Sua primeira sede oficial.",
        cost: 30000,
        upkeep: 1000,
        capacity: 15,
        bonus: 1.18,
        prestige: 10,
        comfort: 7,
        parking: 5,
        noise: 5,
        security: 7,
        inspiration: 8,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca"],
        unlockedFeatures: ["estacionamento", "sala_reuniao"]
    },
    {
        id: "loft",
        name: "Loft Criativo",
        description: "Um espaço moderno que inspira criatividade.",
        cost: 60000,
        upkeep: 1800,
        capacity: 20,
        bonus: 1.25,
        prestige: 15,
        comfort: 8,
        parking: 6,
        noise: 3,
        security: 7,
        inspiration: 12,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "terraco"],
        unlockedFeatures: ["estacionamento", "cafeteria", "terraco"]
    },
     {
        id: "galpao",
        name: "Galpão Industrial",
        description: "Transformado em um enorme estúdio de produção.",
        cost: 110000,
        upkeep: 3000,
        capacity: 25,
        bonus: 1.35,
        prestige: 18,
        comfort: 6,
        parking: 8,
        noise: 7,
        security: 8,
        inspiration: 10,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "arquivo", "loja_fisica"],
        unlockedFeatures: ["estacionamento", "sala_reuniao", "arquivo"]
    },
    {
        id: "casarao",
        name: "Casarão Histórico",
        description: "Salas amplas, biblioteca e muito charme.",
        cost: 180000,
        upkeep: 4500,
        capacity: 30,
        bonus: 1.42,
        prestige: 25,
        comfort: 9,
        parking: 7,
        noise: 2,
        security: 8,
        inspiration: 15,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "arquivo", "museu"],
        unlockedFeatures: ["biblioteca", "arquivo"]
    },
        {
            id: "predio",
            name: "Prédio de 2 Andares",
            description: "Sede completa com salas separadas para roteiristas, desenhistas e diretores.",
            cost: 250000,
            upkeep: 8000,
            capacity: 35,
            bonus: 1.5,
            prestige: 30,
            comfort: 8,
            parking: 8,
            noise: 4,
            security: 9,
            inspiration: 16,
            potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "arquivo", "auditorio", "estudio_gravacao"],
            unlockedFeatures: ["sala_reuniao", "auditorio", "cafeteria"]
        },
   {
        id: "edificio",
        name: "Edifício de 3 Andares",
        description: "Departamentos separados para cada equipe.",
        cost: 300000,
        upkeep: 7000,
        capacity: 40,
        bonus: 1.55,
        prestige: 35,
        comfort: 8,
        parking: 9,
        noise: 4,
        security: 9,
        inspiration: 18,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "arquivo", "auditorio", "estudio_gravacao", "terraco"],
        unlockedFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca"]
    },

        {
            id: "torre",
            name: "Torre Corporativa Cômico",
            description: "O ápice do mercado de quadrinhos. Um arranha-céu imponente que atrai os maiores talentos.",
            cost: 1200000,
            upkeep: 35000,
            capacity: 45,
            bonus: 2.0,
            prestige: 50,
            comfort: 10,
            parking: 10,
            noise: 3,
            security: 10,
            inspiration: 25,
            potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "arquivo", "auditorio", "estudio_gravacao", "terraco", "loja_fisica", "museu"],
            unlockedFeatures: ["biblioteca", "estudio_gravacao", "loja_fisica", "museu", "terraco", "estacionamento", "sala_reuniao", "cafeteria"]
        },

        
        {
            id: "barco",
            name: "Cruseiro em alto mar",
            description: "Sua unica preocupação aqui são os golfinhos",
            cost: 5000000,
            upkeep: 50000,
            capacity: 30,
            bonus: 3.0,
            prestige: 40,
            comfort: 10,
            parking: 1,
            noise: 1,
            security: 7,
            inspiration: 30,
            potentialFeatures: ["estacionamento", "terraco", "cafeteria", "biblioteca"],
            unlockedFeatures: ["estacionamento", "terraco"]
        },

         {
        id: "ilha",
        name: "Ilha Criativa",
        description: "Uma ilha exclusiva para artistas e escritores trabalharem sem distrações.",
        cost: 60000000,
        upkeep: 85000,
        capacity: 90,
        bonus: 2.35,
        prestige: 60,
        comfort: 10,
        parking: 5,
        noise: 1,
        security: 9,
        inspiration: 35,
        potentialFeatures: ["estacionamento", "terraco", "cafeteria", "biblioteca", "estudio_gravacao"],
        unlockedFeatures: ["biblioteca", "terraco", "cafeteria"]
    },

    {
        id: "lua",
        name: "Lua",
        description: "Como assim a lua está a venda??",
        cost: 150000000,
        upkeep: 1500000,
        capacity: 350,
        bonus: 3.8,
        prestige: 100,
        comfort: 7,
        parking: 10,
        noise: 0,
        security: 10,
        inspiration: 50,
        potentialFeatures: ["estacionamento", "sala_reuniao", "cafeteria", "biblioteca", "arquivo", "auditorio", "estudio_gravacao", "terraco", "loja_fisica", "museu"],
        unlockedFeatures: ["biblioteca", "museu", "estudio_gravacao", "auditorio"]
    },

    ],

    init: function() {
        // Se a empresa ainda não tiver estúdios, começa com o Quarto padrão
        if (!Game.company.studios || Game.company.studios.length === 0) {
            Game.company.studios = [{
                id: "quarto",
                unlockedFeatures: []
            }];
        }
        if (!Game.company.activeStudio) {
            Game.company.activeStudio = "quarto";
        }
        if (Game.company.isHomeOfficeMode === undefined) {
            Game.company.isHomeOfficeMode = false;
        }
        if (Game.company.autoPayUnassignedSalaries === undefined) {
            Game.company.autoPayUnassignedSalaries = false;
        }
        if (Game.company.loan === undefined) {
            Game.company.loan = null;
        }
        if (!Game.company.creativeStudios) {
            Game.company.creativeStudios = [];
        }
    },

    buyStudio: function(studioId) {
        const studio = this.catalog.find(s => s.id === studioId);
        if (!studio) return;

        // Check if studio object with this ID already exists
        if (Game.company.studios.some(s => s.id === studioId)) {
            UIPages.openInfoModal("Aquisição Inválida", "Sua editora já possui esta instalação.");
            return;
        }

        if (Game.company.money < studio.cost) {
            UIPages.openInfoModal("Fundos Insuficientes", "Você não tem dinheiro suficiente para adquirir este estúdio.");
            return;
        }

        Game.company.money -= studio.cost;
        Game.company.studios.push({
            id: studioId,
            unlockedFeatures: studio.unlockedFeatures || []
        });
        Game.company.activeStudio = studioId;

        Game.log(`🏢 ${Game.company.name} adquiriu um novo estúdio: ${studio.name}!`);
        UI.refresh();
        UI.showPage("locations");
    },

    setActiveStudio: function(studioId) {
        if (!Game.company.studios.some(s => s.id === studioId)) return;
        Game.company.activeStudio = studioId;
        const studio = this.catalog.find(s => s.id === studioId);
        Game.log(`🏢 A editora mudou sua sede principal para: ${studio.name}.`);
        UI.refresh();
        UI.showPage("locations");
    },

    toggleHomeOfficeMode: function() {
        Game.company.isHomeOfficeMode = !Game.company.isHomeOfficeMode;
        const status = Game.company.isHomeOfficeMode ? "ativado" : "desativado";
        Game.log(`🏢 O modo de trabalho remoto foi ${status}.`);
        UI.refresh();
    },

    getHomeOfficeModifier: function(type) {
        if (!Game.company.isHomeOfficeMode) {
            return 1.0; // No modifier
        }
        switch (type) {
            case 'productivity':
                return 0.85; // -15%
            case 'upkeep':
                return 0.60; // -40%
            default:
                return 1.0;
        }
    },

    getActiveStudioData: function() {
        const activeId = Game.company.activeStudio || "quarto";
        const studioTemplate = this.catalog.find(s => s.id === activeId);
        if (!studioTemplate) return this.catalog[0];

        // Create a copy to avoid modifying the catalog
        const studioData = { ...studioTemplate };

        // Get player-specific unlocked features for this studio
        const playerStudio = Game.company.studios.find(s => s.id === activeId);
        studioData.unlockedFeatures = playerStudio ? playerStudio.unlockedFeatures : (studioTemplate.unlockedFeatures || []);

        // If home office is active, return a modified copy of the studio data
        if (Game.company.isHomeOfficeMode) {
            studioData.capacity = Math.floor(studioData.capacity * 1.5); // +50% capacity
            studioData.upkeep = Math.floor(studioData.upkeep * this.getHomeOfficeModifier('upkeep'));
        }

        // Apply bonus from features like 'terraco'
        if (this.studioHasFeature('terraco')) {
            studioData.inspiration = (studioData.inspiration || 0) + 10;
        }

        return studioData;
    },

    studioHasFeature: function(featureId) {
        const activeId = Game.company.activeStudio || "quarto";
        const playerStudio = Game.company.studios.find(s => s.id === activeId);
        return playerStudio && playerStudio.unlockedFeatures && playerStudio.unlockedFeatures.includes(featureId);
    },

    unlockFeature: function(featureId) {
        const activeId = Game.company.activeStudio;
        const playerStudio = Game.company.studios.find(s => s.id === activeId);
        const featureData = StudioFeatures[featureId];

        if (!playerStudio || !featureData) return;

        if (Game.company.money < featureData.cost) {
            UIPages.openInfoModal("Dinheiro Insuficiente", `Você precisa de R$ ${featureData.cost.toLocaleString('pt-BR')} para construir ${featureData.name}.`);
            return;
        }

        Game.company.money -= featureData.cost;
        playerStudio.unlockedFeatures.push(featureId);
        Game.log(`🏗️ A construção da sua nova instalação (${featureData.name}) foi concluída!`);
        UI.refresh();
    }
};