/*
==========================================================
 CÔMICO - DATABASE: STUDIO CULTURES
==========================================================
*/

const StudioCultures = {
    list: [
        { id: "none", name: "Nenhuma", description: "Uma cultura de trabalho padrão e equilibrada." },
        { id: "criativo", name: "Criativo", description: "Foco na liberdade artística. (+15% Criatividade, -10% Disciplina para membros)." },
        { id: "corporativo", name: "Corporativo", description: "Processos otimizados para eficiência. (+15% Produtividade, -10% Relacionamento para membros)." },
        { id: "academico", name: "Acadêmico", description: "Rigor intelectual e narrativas complexas. (+10 pontos em Argumento, -15% Produtividade para membros)." },
        { id: "agressivo", name: "Agressivo", description: "Foco total em resultados e vendas. (+10% Vendas, +15% ganho de Estresse para membros)." },
        { id: "descontraido", name: "Descontraído", description: "Ambiente relaxado e sem pressão. (-20% ganho de Estresse, -10% Produtividade para membros)." },
        { id: "perfeccionista", name: "Perfeccionista", description: "Atenção obsessiva aos detalhes visuais. (+10 pontos em Capa e Cores, -10 pontos em Diagramação)." }
    ],

    getById: function(id) {
        return this.list.find(p => p.id === id);
    }
};