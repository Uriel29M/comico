/*
==========================================================
 CÔMICO - DATABASE: SPINOFF PUBLISHER NAMES
==========================================================
*/

const SpinoffNamesDatabase = {
    prefixes: [
        "Estúdio", "Editora", "Publicações", "Quadrinhos", "Comics",
        "Arte", "Narrativa", "Prensa", "Coletivo",

        "Ateliê", "Núcleo", "Divisão", "Oficina", "Laboratório",
        "Grupo", "Casa", "Coletânea", "Impressa", "Revista",
        "Selo", "Linha", "Projeto", "Coop", "Cooperativa",
        "Academia", "Hub Criativo", "Centro Criativo", "Polo Criativo", "Oficina Editorial",
        "Fábrica", "Imaginário", "Coletânea Editorial", "Instituto", "Autores",
        "Criações", "Expressão", "Universo", "Traço", "Ilustração"
    ],

    suffixes: [
        "Rebelde", "Fênix", "Vanguarda", "Independente", "Nova Onda",
        "Legado", "Urbana", "Sombria", "Digital", "Livre",
        "Crítica", "Popular", "Alternativa", "Essencial", "Dinâmica",
        "Criativa", "Dissidente", "Renegada", "Paralela",

        "Horizonte", "Aurora", "Nexus", "Prisma", "Constelação",
        "Ascensão", "Convergência", "Eclipse", "Origem", "Destino",
        "Alvorecer", "Pioneira", "Visionária", "Impacto", "Evolução",
        "Síntese", "Expressão", "Infinita", "Dimensão", "Epicentro",
        "Marco Zero", "Raiz", "Essência", "Inspiração", "Trajetória",
        "Expansão", "Identidade", "Universo", "Prime", "Ícone",
        "Lendária", "Experimental", "Autoral", "Vision", "Pulse",
        "Volt", "Alpha", "Omega", "Vertex", "Spectrum"
    ],
    getRandomName() {
        const prefix = this.prefixes[Math.floor(Math.random() * this.prefixes.length)];
        const suffix = this.suffixes[Math.floor(Math.random() * this.suffixes.length)];
        return `${prefix} ${suffix}`;
    }
};