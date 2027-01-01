/*
==========================================================
 CÔMICO - DATABASE: EMPLOYEE ROLES v1.0
==========================================================
*/

const EmployeeRoles = {
    categories: {
        production: "Produção",
        editorial: "Editorial",
        marketing: "Marketing",
        management: "Administração",
        beginner: "Iniciantes"
    },

    list: [
        // --- Produção (Production) ---
        {
            id: 'writer',
            name: 'Roteirista',
            icon: '✍️',
            category: 'production',
            primaryStat: 'escrita',
            secondaryStat: 'creativity',
            description: 'Escreve as histórias, sendo crucial para a qualidade do roteiro e desenvolvimento de personagens.'
        },
        {
            id: 'penciller',
            name: 'Desenhista',
            icon: '🎨',
            category: 'production',
            primaryStat: 'desenho',
            secondaryStat: 'creativity',
            description: 'Cria a arte interna das revistas, sendo o principal responsável pela qualidade visual da obra.'
        },
        {
            id: 'arte-finalista',
            name: 'Arte-finalista',
            icon: '✒️',
            category: 'production',
            primaryStat: 'discipline',
            secondaryStat: 'desenho',
            description: 'Aplica nanquim sobre o lápis, definindo o traço final e a profundidade da arte. Essencial para um acabamento profissional.'
        },
        {
            id: 'colorist',
            name: 'Colorista',
            icon: '🖌️',
            category: 'production',
            primaryStat: 'coloracao',
            secondaryStat: 'discipline',
            description: 'Aplica as cores, define o tom visual da história e ajuda a equipe a cumprir prazos.'
        },
        {
            id: 'cover_artist',
            name: 'Capista',
            icon: '🖼️',
            category: 'production',
            primaryStat: 'desenho',
            secondaryStat: 'fama',
            description: 'Especializado em criar capas impactantes que aumentam o interesse inicial e as vendas.'
        },
        {
            id: 'mangaka',
            name: 'Mangaká',
            icon: '📖',
            category: 'production',
            primaryStat: 'escrita',
            secondaryStat: 'desenho',
            description: 'Um autor que escreve e desenha suas próprias histórias. Ideal para produção ágil, mas com alto risco de estresse.'
        },
        {
            id: 'complete_author',
            name: 'Autor Completo',
            icon: '🧑‍🎨',
            category: 'production',
            primaryStat: 'creativity',
            secondaryStat: 'escrita', // Also depends on 'desenho'
            description: 'Um talento versátil que domina roteiro e arte. Ganha bônus de qualidade por fazer tudo.'
        },

        // --- Editorial ---
        {
            id: 'editor',
            name: 'Editor',
            icon: '📚',
            category: 'editorial',
            primaryStat: 'discipline',
            secondaryStat: 'escrita',
            description: 'Revisa o material, corrige erros e garante a consistência da história, aumentando a qualidade final.'
        },
        {
            id: 'editorial_assistant',
            name: 'Assistente Editorial',
            icon: '📑',
            category: 'editorial',
            primaryStat: 'productivity',
            secondaryStat: 'discipline',
            description: 'Profissional de baixo custo que auxilia toda a equipe, ajudando a reduzir o tempo de produção.'
        },

        // --- Marketing ---
        {
            id: 'public_relations',
            name: 'Relações Públicas',
            icon: '🤝',
            category: 'marketing',
            primaryStat: 'relationship',
            secondaryStat: 'fama',
            description: 'Gerencia a imagem da editora, consegue entrevistas, fecha eventos e lida com crises.'
        },
        {
            id: 'spokesperson',
            name: 'Porta-voz',
            icon: '🎤',
            category: 'marketing',
            primaryStat: 'fama',
            secondaryStat: 'relationship',
            description: 'O rosto público da empresa. Participa de convenções, lives e programas de TV para promover as séries.'
        },

        // --- Administração / Gestão (Management) ---
        {
            id: 'editor_in_chief',
            name: 'Editor-Chefe',
            icon: '👑',
            category: 'management',
            primaryStat: 'leadership',
            secondaryStat: 'discipline',
            description: 'Coordena os estúdios criativos, reduz conflitos, aumenta a produtividade e otimiza a formação de equipes.'
        },
        {
            id: 'social_media',
            name: 'Social Media',
            icon: '📣',
            category: 'management',
            primaryStat: 'relationship',
            secondaryStat: 'creativity',
            description: 'Gerencia as redes sociais, cria conteúdo, engaja a comunidade e aumenta a base de fãs.'
        },
        {
            id: 'financial_director',
            name: 'Diretor Financeiro',
            icon: '💰',
            category: 'management',
            primaryStat: 'discipline',
            secondaryStat: 'leadership',
            description: 'Gerencia as finanças, otimiza despesas, busca investimentos e melhora o fluxo de caixa.'
        },
        {
            id: 'market_director',
            name: 'Diretor Editorial',
            icon: '📈',
            category: 'management',
            primaryStat: 'leadership',
            secondaryStat: 'creativity',
            description: 'Analisa o mercado, define a linha editorial e escolhe os projetos com maior potencial de sucesso.'
        },
        {
            id: 'executive_producer',
            name: 'Produtor Executivo',
            icon: '⚖️',
            category: 'management',
            primaryStat: 'leadership',
            secondaryStat: 'productivity',
            description: 'Coordena múltiplos projetos e estúdios, garantindo que os prazos sejam cumpridos.'
        },

        // --- Iniciantes (Beginners) ---
        {
            id: 'apprentice',
            name: 'Jovem Aprendiz',
            icon: '👶',
            category: 'beginner',
            primaryStat: 'any',
            secondaryStat: 'any',
            description: 'Um talento em formação com salário muito baixo. Não produz quase nada, mas aprende muito rápido.'
        },
        {
            id: 'intern',
            name: 'Estagiário',
            icon: '🎓',
            category: 'beginner',
            primaryStat: 'any',
            secondaryStat: 'any',
            description: 'Já ajuda na produção, aprende rápido e pode ser promovido para uma função júnior em pouco tempo.'
        }
    ],

    getById: function(id) {
        return this.list.find(r => r.id === id);
    },

    getRolesByCategory: function(category) {
        return this.list.filter(r => r.category === category);
    }
};