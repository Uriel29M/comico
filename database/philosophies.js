/*
==========================================================
 CÔMICO - DATABASE: STUDIO PHILOSOPHIES
==========================================================
*/

const StudioPhilosophies = {
    list: [
        { id: "none", name: "Nenhuma", description: "Uma abordagem equilibrada, sem uma filosofia de trabalho definida." },
        { id: "artesanal", name: "Estúdio Artesanal", description: "Foco total na qualidade artística. (+15 Qualidade Final, -25% Produtividade nos membros)." },
        { id: "industrial", name: "Estúdio Industrial", description: "Linha de produção otimizada para velocidade. (+30% Produtividade nos membros, -8 Qualidade Final)." },
        { id: "experimental", name: "Estúdio Experimental", description: "Liberdade criativa total. A qualidade das HQs se torna altamente imprevisível, podendo gerar obras-primas ou fracassos." },
        { id: "familiar", name: "Estúdio Familiar", description: "Um ambiente acolhedor. Os relacionamentos interpessoais evoluem 50% mais rápido e o ganho de estresse é reduzido em 20%." },
        { id: "competitivo", name: "Estúdio Competitivo", description: "Um ambiente de alta performance. A produtividade dos membros aumenta (+15%), mas o ego também cresce mensalmente e rivalidades são mais comuns." }
    ],

    getById: function(id) {
        return this.list.find(p => p.id === id);
    }
};