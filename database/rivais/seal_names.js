/*
==========================================================
 CÔMICO - DATABASE: RIVAL SEAL NAMES
==========================================================
*/

const RivalSealNamesDatabase = {
    names: {
        // Generic/Default names
        default: [
    "Impacto", "Legado", "Vanguarda", "Nova Era", "Dimensão X", "Universo", "Crônicas",
    "Clássicos", "Lendas", "Mestres", "Odisseia", "Fronteira", "Ação Total",
    "Horizonte", "Infinito", "Origem", "Destino", "Nexus", "Prisma",
    "Evolução", "Convergência", "Ascensão", "Ecos", "Panorama",
    "Essência", "Visão", "Ponto Zero", "Primeira Linha", "Iniciativa",
    "Alvorecer", "Horizonte Final", "Saga", "Coleção Central",
    "Eixo", "Portal", "Inspiração", "Marco", "Nova Geração",
    "Epicentro", "Conexões", "Universos", "Linha Mestra",

    "Apogeu", "Aurora", "Constelação", "Continente", "Descoberta", "Encontro",
    "Enigma", "Epopeia", "Expansão", "Expressão", "Fusão", "Gênese",
    "Grandes Histórias", "Ícone", "Identidade", "Ilimitado", "Imaginário",
    "Impulso", "Jornada", "Liga", "Linha Editorial", "Marco Zero",
    "Movimento", "Nova Dimensão", "Nova Visão", "Núcleo", "Perspectiva",
    "Pioneiros", "Plataforma", "Ponto de Partida", "Potencial", "Projeto",
    "Raízes", "Revelação", "Rumo", "Síntese", "Trajetória", "Transformação",
    "União", "Vertente", "Visão Global", "Vértice"
        ],

        // Superhero names
            superhero: [
    "Heróis em Ação", "Vigilantes", "Panteão", "Sentinelas", "Defensores", "Titãs",
    "Força Suprema", "Aliança Heróica", "Legião", "Justiça Eterna", "Cosmos",
    "Guardiões", "Campeões", "Supremos", "Protetores", "Patrulha",
    "Elite Heroica", "União", "Esquadrão", "Primeira Linha",
    "Invencíveis", "Avante", "Guardião Global", "Força Máxima",
    "Lendas Heroicas", "Renegados", "Nova Guarda", "Alfa",
    "Linha de Frente", "Defesa Mundial", "Poder Absoluto",
    "Centuriões", "Aliança Suprema", "Escudo", "Bastião",

    "Heróis Unidos", "Esquadrão Supremo", "Os Protetores", "Força Global",
    "Liga dos Campeões", "Guarda Eterna", "Guarda Suprema", "Sentinelas do Amanhã",
    "Patrulha Global", "Titãs Unidos", "Lendas Vivas", "Poder Infinito",
    "Justiça Máxima", "Vanguarda Heroica", "Nova Aliança", "Guardiões da Terra",
    "Defensores da Humanidade", "Esquadrão Alfa", "Legião Dourada",
    "Herança Heroica", "Poder Sem Limites", "Sentinelas Cósmicos",
    "Força Cósmica", "Patrulha Estelar", "Liga da Justiça Global",
    "Escudo da Terra", "Heróis do Amanhã", "Guardiões Eternos",
    "Campeões do Universo", "Aliança dos Titãs", "Esquadrão Invencível",
    "Força da Esperança", "Nova Legião", "Vigilância Máxima"
        ],

        // Indie/Creator-owned names
        indie: [
    "Página em Branco", "Tinta Fresca", "Quadro a Quadro", "Narrativas", "Autor",
    "Independente", "Coletivo", "Oficina", "Rascunho", "Arte Livre",
    "Traço Livre", "Estúdio Aberto", "Expressão", "Linha Autoral",
    "Prancheta", "Rabisco", "Pincel", "Canvas", "Ateliê",
    "Traços", "Criação", "Laboratório Criativo", "Originais",
    "Esboço", "Papel & Tinta", "Autoral", "Traço Final",
    "Perspectiva", "Caderno", "Linha Independente",

    "Linha Criativa", "Visão Autoral", "Narrativa Gráfica", "Oficina Aberta",
    "Ponto de Vista", "Autoral HQ", "Traço Independente", "Arte Sequencial Livre",
    "Primeiro Rascunho", "Página Um", "Papel em Branco", "Prancheta Aberta",
    "Pinceladas", "Traços Urbanos", "Contraponto", "Expressões Gráficas",
    "Quadrante", "Mosaico", "Enquadramento", "Margem",
    "Fora da Caixa", "Nova Narrativa", "Criadores Unidos", "Vozes",
    "Ponto de Encontro", "Ateliê Gráfico", "Traço Contemporâneo",
    "Origem Autoral", "Círculo Criativo", "Projeto Independente"
        ],

        // Horror names
        horror: [
    "Meia-Noite", "Sussurros", "Cripta", "Pesadelo", "Abismo", "Sombras", "Calafrio",
    "Terror Gótico", "Lendas Urbanas", "Macabro",
    "Nevoeiro", "Sepulcro", "Mansão", "Além da Escuridão",
    "Almas Perdidas", "Profano", "Maldição", "Silêncio Mortal",
    "Véu Negro", "Noite Sem Fim", "Sangue", "Eterno Horror",
    "A Casa", "Cemitério", "Inferno", "Ritual", "Condenados",
    "Lua Vermelha", "Aparições", "Escuridão Total",

    "Casa Assombrada", "Corredor Escuro", "Porta Proibida", "Vozes do Além",
    "Culto", "Necrotério", "Túmulo", "Funeral", "Luto",
    "Cadáver", "Possessão", "Exorcismo", "O Chamado", "A Maldição",
    "Olhos na Escuridão", "Floresta Negra", "Noite de Caça", "Predador",
    "Monstros", "Criaturas da Noite", "Demônios", "Bestiário Sombrio",
    "O Último Grito", "Desespero", "A Última Porta", "Labirinto",
    "Ecos do Medo", "Vigília", "A Hora Morta", "Sombra Eterna",
    "A Névoa", "Pecados", "Vale dos Mortos", "O Observador",
    "O Corvo", "Ruínas", "Limiar", "O Cultista",
    "Subsolo", "O Hospício", "Fome", "O Ritual Final",
    "Noites Sombrias", "Luz Apagada", "Além do Véu", "Pavor",
    "Dentes", "Garras", "Carniça", "O Abandonado"
        ],

        // Sci-Fi names
        scifi: [
    "Futuro", "Galáxia", "Cosmos", "Fronteira Estelar", "Hiperespaço", "Cyberpunk",
    "Órbita", "Nebulosa", "Singularidade", "Crônicas do Espaço",
    "Quântica", "Estação Zero", "Andrômeda", "Sistema Solar",
    "Hipernova", "Horizonte Cósmico", "Matriz", "Eclipse",
    "Universo Profundo", "Expedição", "Contato", "Tecnogênese",
    "Nova Fronteira", "Paradoxo", "Constelação", "Setor 9",
    "Zona Orbital", "Primeiro Contato", "Códigos", "Infinito Espacial",

    "Horizonte Zero", "Colônia Lunar", "Além das Estrelas", "Era Galáctica",
    "Nave Mãe", "Cosmos Digital", "Código Estelar", "Pulsar",
    "Estrela Morta", "Zona Quântica", "Universo Sintético", "Nova Terra",
    "A Última Fronteira", "Exploradores do Espaço", "Império Cósmico",
    "Rede Neural", "Consciência Artificial", "Máquinas do Amanhã",
    "Cidades Futuras", "Planeta Desconhecido", "Mundos Distantes",
    "Dimensão Quântica", "Portal Estelar", "Tempo Zero", "Linha Temporal",
    "Paradoxo Temporal", "Viagem Espacial", "Cronos", "Era Digital",
    "Circuito", "Protocolo", "Nova Ordem", "Horizonte Infinito",
    "Estação Orbital", "Frequência", "Transmissão", "Sinal Perdido",
    "Código Ômega", "Projeto Alfa", "Projeto Épsilon", "Setor X",
    "Zona Fantasma", "Espaço Profundo", "Astral", "Vazio Cósmico",
    "Singularidade Zero", "Máquina Estelar", "Impulso", "Nexo",
    "Futuro Distante", "Amanhã", "Universo 2.0", "Galáxia Perdida"
],

        // Fantasy names
        fantasy: [
    "Reinos Mágicos", "Espada & Magia", "Lendas de Éter", "Crônicas de Avalon",
    "Mitos", "Pergaminhos Antigos", "Grimório", "Dragões & Feiticeiros",
    "Trono Arcano", "Bosque Encantado", "Reino Perdido",
    "Profecia", "Feitiços", "Runas", "Castelos", "Lendas Antigas",
    "Oráculo", "Bestiário", "Espadas Lendárias", "Coroa",
    "Magos", "Fadas", "Cavaleiros", "Império Arcano",
    "Mundo Encantado", "As Crônicas", "Portais", "Épico",
    "Herança dos Reis", "Reino das Sombras",

    "Era dos Dragões", "Terras Esquecidas", "Vale Encantado", "Códice Arcano",
    "A Última Profecia", "Reinos Perdidos", "Círculo dos Magos",
    "Coroa Ancestral", "Lendas do Norte", "Floresta Mística",
    "Além dos Reinos", "Tronos Eternos", "Espada Sagrada",
    "Cavaleiros da Luz", "Cavaleiros Negros", "Legado dos Antigos",
    "Sangue Real", "Crônicas do Reino", "Torre Arcana",
    "Templo Esquecido", "Relíquias", "Artefatos Místicos",
    "O Reino Oculto", "Mares Encantados", "Ilhas Perdidas",
    "Guardião Arcano", "Aliança dos Reinos", "A Guerra dos Magos",
    "Sombras do Reino", "Luz dos Deuses", "Deuses Antigos",
    "Mitologia Eterna", "O Mundo Velho", "Terra dos Gigantes",
    "Criaturas Fantásticas", "Bestas Míticas", "Feitiçaria",
    "Alquimia", "Poções", "Runas Perdidas", "Magia Ancestral",
    "O Livro Proibido", "Pergaminho Supremo", "Ordem Arcana",
    "Círculo Místico", "Destino dos Reis", "Coração do Dragão",
    "A Era dos Heróis", "Reino Celestial", "Domínios Eternos",
    "Portais Antigos", "Mundos Fantásticos"
],

        // Manga names
        manga: [
    "Sakura", "Shonen Impacto", "Shojo Dreams", "Seinen Crônicas", "Mangá Pop",
    "Otaku", "Neo Mangá", "Spirit", "Akatsuki", "Mirai",
    "Tokyo Mix", "Mangá X", "Action Beat", "Kawaii",
    "Jump Zone", "Anime World", "Mangá Universe", "Rising Sun",
    "Spirit Comics", "Mangá Prime",

    "Neko", "Hikari", "Yume", "Kokoro", "Akira",
    "Shinobi", "Samurai", "Ronin", "Kaizen", "Zenith",
    "Tokyo Dreams", "Neo Tokyo", "Anime Revolution", "Otaku World",
    "Manga Galaxy", "Manga Legends", "Manga Factory", "Manga Studio",
    "Shonen Force", "Shonen Rising", "Shonen Next",
    "Shojo Fantasy", "Shojo Love", "Shojo Star", "Shojo Dreams Plus",
    "Seinen Prime", "Seinen Edge", "Seinen Dark",
    "Kitsune", "Dragon Spirit", "Moonlight", "Hoshi",
    "Kuro", "Aoi", "Akuma", "Tenshi", "Yokai",
    "Ninja World", "Samurai Legends", "Blade Spirit",
    "Manga Infinity", "Manga Frontier", "Manga Evolution",
    "Anime Wave", "Anime Nexus", "Anime Vision",
    "Japan Pop", "Tokyo Future", "Tokyo Heroes",
    "Otaku Legends", "Otaku Revolution", "Cosplay World",
    "Manga Chronicle", "Manga Legacy", "Manga Origin",
    "Rising Dragon", "Spirit Blade", "Future Sakura",
    "Neo Shonen", "Ultra Manga", "Manga Impact"
],

        // Premium/Deluxe names
       premium: [
    "Ouro", "Platina", "Coleção Definitiva", "Mestres da HQ", "Tesouros",
    "Edição de Colecionador", "Clássicos Absolutos", "Biblioteca Gráfica",
    "Luxo", "Prestígio", "Diamante", "Suprema", "Elite",
    "Coleção Premium", "Arquivo Definitivo", "Imperial",
    "Master Collection", "Obras-Primas", "Biblioteca Definitiva",
    "Prestige", "Lendário", "Coleção Suprema", "Exclusiva",

    "Edição Especial", "Edição Limitada", "Reserva Especial", "Seleção Ouro",
    "Coleção Nobre", "Galeria Suprema", "Acervo Premium", "Biblioteca Imperial",
    "Linha Diamante", "Série Platinum", "Coleção Monumental",
    "Arquivo Supremo", "Herança Gráfica", "Tesouro Nacional",
    "Obras Selecionadas", "Grandes Mestres", "Coleção Signature",
    "Assinatura", "Legado Supremo", "Edição Monumental",
    "Volume Definitivo", "Coleção Histórica", "Arquivo de Luxo",
    "Linha Clássica Premium", "Reserva Diamante", "Série Especial",
    "Galeria dos Mestres", "Coleção Suprema Deluxe",
    "Edição Comemorativa", "Biblioteca de Ouro", "Acervo Lendário",
    "Coroa", "Majestade", "Nobreza", "Excelência",
    "Prime Collection", "Ultra Deluxe", "Master Edition",
    "Edição Absoluta", "Coleção Suprema Plus",
    "Tesouros Eternos", "Memória Premium", "Ícones",
    "Patrimônio", "Obras Eternas", "Seleção Definitiva",
    "Coleção Imortal", "Arquivo de Elite", "Linha Signature",
    "Edição Suprema", "Galeria Exclusiva", "Reserva Imperial",
    "Biblioteca Suprema", "Acervo Definitivo"
],

        // Classic names
        classic: [
    "Era de Ouro", "Retrô", "Clássicos", "Nostalgia", "Pulp", "Tesouros do Passado",
    "Arquivo", "Memórias", "Vintage", "Coleção Histórica",
    "Era de Prata", "Era de Bronze", "Grandes Momentos",
    "Arquivo Histórico", "Obras Clássicas", "Herança",
    "Anuário", "Arquivo Secreto", "Grandes Lendas",
    "Patrimônio", "Reedições", "Lendas Eternas",

    "Era Dourada", "Velhos Mestres", "Clássicos Eternos", "Memória Viva",
    "Coleção Retrô", "Arquivo Antigo", "Tempo de Ouro", "Relíquias",
    "Grandes Histórias", "Primeiros Heróis", "Origens", "Raízes",
    "Legado Histórico", "Gerações", "Linha Tradicional",
    "Clube dos Clássicos", "Galeria do Passado", "Arquivo Lendário",
    "Histórias Imortais", "Obras Raras", "Páginas Perdidas",
    "Tesouros Esquecidos", "Aventuras Antigas", "Memórias da Era",
    "Crônicas do Passado", "Heróis de Ontem", "Tempo Clássico",
    "Biblioteca Vintage", "Coleção Nostálgica", "Arquivo de Ouro",
    "Edições Históricas", "Grandes Arquivos", "Herança dos Mestres",
    "Primeira Geração", "Segunda Era", "Terceira Era",
    "Anos Dourados", "Velhos Tempos", "Clássico Supremo",
    "Recordações", "Reviva", "Relembrar", "História Viva",
    "Arquivo Secreto", "Memórias Perdidas", "Páginas de Ouro",
    "Coleção Centenária", "Antologia", "Cronologia",
    "Linha do Tempo", "Ecos do Passado", "Era Lendária",
    "Museu das HQs", "Sala dos Clássicos", "Acervo Antigo",
    "Grandes Aventuras", "Contos Imortais", "Ícones do Passado",
    "Patrimônio dos Heróis", "Coleção Original", "Primeiras Edições",
    "Arquivo Supremo", "Legendas", "Histórias Atemporais"
],

        // Infantil names
       infantil: [
    "Aventuras Divertidas", "Mundo da Criança", "Pequenos Heróis", "Fábulas",
    "Brincando com Gibis", "Imaginação", "Turminha", "Hora da Aventura",
    "Amiguinhos", "Pequenos Exploradores", "Sorrisos", "Colorindo",
    "Diversão Total", "Brinquedoteca", "Recreio", "Contos Encantados",
    "Sonhos", "Pequenos Campeões", "Mundo Mágico", "Aventuras Mirins",
    "Clube da Alegria", "Gibizinho",

    "Turma Feliz", "Pequenos Aventureiros", "Reino da Diversão",
    "Mundo Encantado", "Planeta Criança", "Clube dos Pequenos",
    "Aventuras Coloridas", "Histórias para Todos", "Cantinho Mágico",
    "Baú de Histórias", "Pequenos Amigos", "Estrelinhas",
    "Arco-Íris", "Mundo dos Sonhos", "Fantasia Kids",
    "Alegria Total", "Hora do Gibi", "Gibi Feliz",
    "Pequenos Gênios", "Mini Heróis", "Super Crianças",
    "Turminha Fantástica", "Aventuras do Futuro", "Pequeno Universo",
    "Mundo das Fábulas", "Contos da Infância", "Histórias de Ouro",
    "Clube do Sorriso", "Casa da Imaginação", "Vila Encantada",
    "Bosque Mágico", "Ilha da Alegria", "Terra dos Pequenos",
    "Pequenos Sonhadores", "Estação Criança", "Mundo Colorido",
    "Brinca Gibi", "Gibi Mágico", "Aventuras Fantásticas",
    "Pequena Galáxia", "Reino dos Amigos", "Clube das Aventuras",
    "Turma dos Sonhos", "Planeta Fantasia", "Universo Mirim",
    "Contos & Aventuras", "Pequenos Exploradores do Mundo",
    "Fábrica de Sonhos", "Laboratório da Imaginação",
    "Jardim Encantado", "Cidade dos Pequenos",
    "Liga da Alegria", "Companhia dos Amigos",
    "Pequenos Inventores", "Aventuras Incríveis",
    "Mundo da Fantasia", "Estrelas Mirins",
    "Clube Infantil", "Grandes Pequenas Aventuras",
    "Reino da Imaginação", "Tesouro Infantil",
    "Pequenos Heróis do Amanhã", "Histórias Infinitas"
],

        licensing: [
    "Adaptações", "Multiverso Pop", "Cultura Pop", "Conexão", "Franquia",
    "Licença Oficial", "Crossmedia", "Universo Pop", "Cinema & HQ",
    "TV & Quadrinhos", "Games & HQ", "Coleção Oficial",
    "Grandes Franquias", "Especial Licenciado", "Mundo Pop",

    "Universo Expandido", "Edição Oficial", "Linha Cinemática",
    "Além das Telas", "Conexão Global", "Mundo Licenciado",
    "Franquias Mundiais", "Crossover", "Expansão Pop",
    "Marca Global", "Coleção Especial", "Edição Comemorativa",
    "Universo Compartilhado", "Experiência Pop", "Cultura Total",
    "Ponte entre Mundos", "Além dos Quadrinhos", "Tela & Papel",
    "Do Cinema aos Gibis", "Grandes Adaptações", "Histórias Oficiais",
    "Legado da Franquia", "Universo Oficial", "Linha Especial",
    "Série Exclusiva", "Produtos Pop", "Conexão Multimídia",
    "Mídia Total", "Mundo Expandido", "Portal da Cultura",
    "Estrelas da Cultura Pop", "Ícones Globais", "Coleção Mundial",
    "Edição Internacional", "Fenômenos Pop", "Universo de Fãs",
    "Clube das Franquias", "Arquivo Oficial", "Marca Suprema",
    "Experiência Cinemática", "Aventura Licenciada", "Conexão Digital",
    "Universo Interativo", "Linha Premium Oficial", "Edição Especial Global",
    "Franquia Suprema", "Grandes Universos", "Conexão de Mundos",
    "Crossover Mundial", "Legends", "Pop Legends",
    "Mega Franquias", "Universo dos Fãs", "Coleção de Sucesso",
    "Mundo dos Ícones", "Estúdio & Marca", "Licença Suprema",
    "Aventuras Oficiais", "Especial de Fãs", "Universo Parceiro",
    "Linha Celebridade", "Cultura em Expansão", "Conexão Multiverso",
    "Arquivo de Franquias", "Universo Global", "Experiência Total"
],

       commercial: [
    "Best-Seller", "Sucesso", "Top Comics", "Blockbuster",
    "Mega Hits", "Fenômeno", "Top 10", "Destaques",
    "Favoritos", "Ranking", "Campeões de Venda",
    "Mais Vendidos", "Explosão", "Sucesso Total", "Super Hits",

    "Hit Global", "Grande Aposta", "Linha Campeã", "Número Um",
    "Líder de Vendas", "Fenômeno Mundial", "Sucesso Absoluto",
    "Recorde de Vendas", "Campeões", "Top Linha", "Mega Sucesso",
    "Popular", "Sensação", "Estrela do Mercado", "Alvo Certo",
    "Escolha dos Leitores", "Favorito do Público", "Grande Lançamento",
    "Nova Sensação", "Explosão Popular", "Super Estrela",
    "Marca de Sucesso", "Linha Premium Popular", "Produto Estrela",
    "Grande Fenômeno", "O Mais Vendido", "Número de Ouro",
    "Campeão Nacional", "Sucesso Instantâneo", "Impacto Total",
    "Linha de Ouro", "O Favorito", "Sucesso Máximo",
    "Poder de Venda", "Mercado Total", "Aposta Certa",
    "Gigante das Vendas", "Mega Coleção", "Linha Popular",
    "Público Total", "Alto Impacto", "Grande Alcance",
    "Sucesso Global", "Recorde Absoluto", "Super Popular",
    "Marca Forte", "Venda Máxima", "Destaque Mundial",
    "Onda de Sucesso", "Novo Fenômeno", "Explosão de Vendas",
    "Linha Campeã", "Produto de Massa", "Popular Plus",
    "Top Global", "Universo Popular", "Grande Público",
    "Sucesso da Temporada", "Atração Principal",
    "Estrela do Ano", "Maior Sucesso", "Linha Imbatível",
    "Campeões do Mercado", "Primeiro Lugar", "A Força das Vendas",
    "Domínio Total", "Sucesso Infinito", "Marca Líder",
    "Super Vendido"
],

       experimental: [
    "Vanguarda", "Arte Sequencial", "Laboratório", "Conceito", "Forma & Fundo",
    "Experimental", "Manifesto", "Nova Linguagem", "Expressões",
    "Visões", "Fragmentos", "Abstrato", "Metáfora",
    "Traço Experimental", "Perspectivas", "Limites",
    "Interpretações", "Estética", "Síntese", "Projeto X",

    "Além da Forma", "Quebra de Padrão", "Novo Olhar", "Inovação",
    "Experimento", "Fronteiras Criativas", "Narrativa Livre",
    "Desconstrução", "Página Alternativa", "Ideias Novas",
    "Arte em Movimento", "Dimensão Criativa", "Ponto de Ruptura",
    "Revolução Visual", "Nova Expressão", "Forma Aberta",
    "Campo Criativo", "Laboratório Visual", "Projeto Alternativo",
    "Linha Experimental", "Conceito Livre", "Exploração",
    "Visão Contemporânea", "Arte Radical", "Traço Inovador",
    "Perspectiva Zero", "Universo Conceitual", "Fora da Linha",
    "Margem Criativa", "Realidade Fragmentada", "Narrativas Paralelas",
    "Experiência Gráfica", "Arte Sequencial Moderna", "Código Visual",
    "Ruptura", "Contraste", "Interferência", "Camadas",
    "Novo Paradigma", "Arquitetura Narrativa", "Além dos Limites",
    "Laboratório de Ideias", "Criação Extrema", "Ponto de Fuga",
    "Outra Perspectiva", "Visão Invertida", "Desvio",
    "Forma e Caos", "Caos Criativo", "Ordem Imaginária",
    "Fusão Artística", "Linha Abstrata", "Traços Invisíveis",
    "Realidades Possíveis", "Conceitos Ocultos", "Ideia Bruta",
    "Processo Criativo", "Estudo Visual", "Projeto Secreto",
    "Nova Fronteira Artística", "Reinvenção", "Transformação",
    "Arte Sem Limites", "Experiência Única", "Universo Experimental",
    "Pós-Narrativa", "HQ Incomum", "Visão Distante"
],
    }
,
    usedNames: {},

    getRandomSealName: function(category = 'default', publisherId) {
        if (!this.usedNames[publisherId]) {
            this.usedNames[publisherId] = new Set();
        }
        let potentialNames = this.names[category] || this.names['default'];
        let availableNames = potentialNames.filter(name => !this.usedNames[publisherId].has(name));

        if (availableNames.length === 0) {
            potentialNames = this.names['default'];
            availableNames = potentialNames.filter(name => !this.usedNames[publisherId].has(name));
        }
        if (availableNames.length === 0) {
            const fallbackName = `Selo Extra ${this.usedNames[publisherId].size + 1}`;
            this.usedNames[publisherId].add(fallbackName);
            return fallbackName;
        }
        const randomIndex = Math.floor(Math.random() * availableNames.length);
        const selectedName = availableNames[randomIndex];
        this.usedNames[publisherId].add(selectedName);
        return selectedName;
    },

    reset: function() {
        this.usedNames = {};
    }
};