/*
==========================================================
 CÔMICO - DATABASE: AI GENERATED STUDIO NAMES
==========================================================
*/

const AIStudioNamesDatabase = {
    prefixes: [
        "Estúdio",
        "Núcleo",
        "Divisão",
        "Ateliê",
        "Oficina",
        "Laboratório",
        "Coletivo",
        "Casa",
        "Equipe",
        "Unidade",
        "Departamento",
        "Célula",
        "Projeto",
        "Grupo",
        "Centro",
        "Polo Criativo",
        "Hub Criativo",
        "Academia",
        "Incubadora",
        "Workshop"
    ],

    names: [
        "Alfa", "Beta", "Gama", "Delta", "Épsilon",
        "Ômega", "Zenith", "Nexus", "Prisma", "Aurora",
        "Gênese", "Horizonte", "Vanguarda", "Criativo", "Inovação",
        "Dinâmico", "Pioneiro", "Central", "Principal", "Mestre",
        "Visionário", "Futuro", "Estrela", "Impacto", "Legado",
        "Renascimento", "Convergência", "Ascensão", "Ecos", "Panorama",
        "Essência", "Visão", "Ponto Zero", "Primeira Linha", "Iniciativa",
        "Alvorecer", "Saga", "Coleção Central", "Eixo", "Portal",
        "Inspiração", "Marco", "Nova Geração", "Epicentro", "Conexões",
        "Universos", "Linha Mestra", "Apogeu", "Constelação", "Continente",
        "Descoberta", "Encontro", "Enigma", "Epopeia", "Expansão",
        "Expressão", "Fusão", "Grandes Histórias", "Ícone", "Identidade",
        "Ilimitado", "Imaginário", "Impulso", "Jornada", "Liga",
        "Linha Editorial", "Marco Zero", "Movimento", "Nova Dimensão", "Nova Visão",
        "Perspectiva", "Pioneiros", "Plataforma", "Ponto de Partida", "Potencial",
        "Raízes", "Revelação", "Rumo", "Síntese", "Trajetória",
        "Transformação", "União", "Vertente", "Visão Global", "Vértice",
        "do Sol", "da Lua", "da Terra", "do Vento", "da Água",
        "do Fogo", "da Luz", "da Sombra", "do Cristal", "da Rocha",
        "da Floresta", "do Oceano", "da Montanha", "do Deserto", "da Neve",
        "da Tempestade", "do Trovão", "do Relâmpago", "do Eco", "do Sussurro",
        "do Silêncio", "do Grito", "do Canto", "da Dança", "do Sonho",
        "da Realidade", "da Ilusão", "da Magia", "da Ciência", "da Tecnologia",
        "da Invenção", "da Exploração", "da Aventura", "da Busca", "da Conquista",
        "da Vitória", "da Paz", "da Guerra", "da Luta", "da Força",
        "da Coragem", "da Esperança", "da Fé", "do Amor", "da Amizade",
        "da Família", "da Comunidade", "da Harmonia", "do Equilíbrio", "da Justiça",
        "da Verdade", "da Sabedoria", "do Conhecimento", "da Aprendizagem", "da Evolução",
        "da Renovação", "da Criação", "da Imaginação", "da Fantasia", "da Ficção",
        "do Mistério", "do Suspense", "do Terror", "do Humor", "da Comédia",
        "do Drama", "da Tragédia", "da Ação", "da Ficção Científica", "do Romance",
        "da História", "da Biografia", "da Arte", "do Design", "da Ilustração",
        "da Escrita", "da Leitura", "da Publicação", "da Edição", "da Impressão",
        "da Distribuição", "do Marketing", "da Venda", "do Sucesso", "do Crescimento",
        "do Progresso", "do Desenvolvimento", "da Liderança", "da Excelência",
        "da Qualidade", "da Perfeição", "da Criatividade", "da Produtividade",
        "da Disciplina", "do Prestígio", "da Popularidade", "dos Fãs",
        "do Mercado", "da Economia", "das Finanças", "do Investimento",
        "do Caixa", "do Lucro", "da Receita", "da Despesa",
        "do Salário", "do Aluguel", "da Manutenção", "do Imposto",
        "do Bônus", "da Penalidade", "do Evento", "da Tendência",
        "do Gênero", "do Formato", "do Personagem", "da Série",
        "da Tiragem"
    ],

    getRandomName() {
        const prefix = this.prefixes[Math.floor(Math.random() * this.prefixes.length)];
        const name = this.names[Math.floor(Math.random() * this.names.length)];
        return `${prefix} ${name}`;
    }
};