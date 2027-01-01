/*
==========================================================
 CÔMICO - DATABASE: STUDIO SPECIALIZATIONS
==========================================================
*/

const StudioSpecializations = {
    list: [
        { id: "none", name: "Nenhuma", description: "Um estúdio de propósito geral sem especialização." },
        { id: "superhero", name: "Estúdio de Super-Heróis", description: "+10% de vendas em HQs de super-heróis.", effect: { type: 'sales_genre', genre: 'super', value: 1.1 } },
        { id: "fantasy", name: "Estúdio de Fantasia", description: "+10% na qualidade final de HQs de fantasia.", effect: { type: 'quality_genre', genre: 'fantasy', value: 1.1 } },
        { id: "horror", name: "Estúdio de Terror", description: "+15% de prestígio ganho com histórias de terror.", effect: { type: 'prestige_genre', genre: 'horror', value: 1.15 } },
        { id: "experimental", name: "Estúdio Experimental", description: "Membros têm +20% de Criatividade e -15% de Produtividade.", effect: { type: 'stat_modifier', stats: { creativity: 1.2, productivity: 0.85 } } },
        { id: "commercial", name: "Estúdio Comercial", description: "Membros têm +20% de Produtividade e -10% de Criatividade.", effect: { type: 'stat_modifier', stats: { productivity: 1.2, creativity: 0.9 } } },
        { id: "indie", name: "Estúdio Independente", description: "Salários dos membros são 20% mais baixos.", effect: { type: 'salary_modifier', value: 0.8 } },
        { id: "premium", name: "Estúdio Premium", description: "+15% na qualidade final de todas as HQs, mas salários 25% mais altos.", effect: { type: 'multi', effects: [{ type: 'quality_all', value: 1.15 }, { type: 'salary_modifier', value: 1.25 }] } },
        { id: "school", name: "Estúdio Escola", description: "Membros aprendem e melhoram suas habilidades 50% mais rápido.", effect: { type: 'skill_gain', value: 1.5 } },
        { id: "classic", name: "Estúdio Clássico", description: "O ambiente de trabalho é mais relaxado, reduzindo o ganho de estresse em 25%.", effect: { type: 'stress_modifier', value: 0.75 } },
        { id: "digital", name: "Estúdio Digital", description: "Campanhas de marketing para as séries do estúdio são 20% mais eficientes.", effect: { type: 'marketing_efficiency', value: 1.2 } },
        { id: "international", name: "Estúdio Internacional", description: "Vendas em mercados estrangeiros são 15% maiores.", effect: { type: 'foreign_sales', value: 1.15 } },
        { id: "licensing", name: "Estúdio de Licenciamentos", description: "Aumenta em 50% o lucro de séries comissionadas para outras editoras.", effect: { type: 'licensing_cut', value: 1.5 } },
        { id: "infantil", name: "Estúdio Infantil", description: "+15% de vendas em HQs infantis.", effect: { type: 'sales_genre', genre: 'infantil', value: 1.15 } },
        { id: "adulto", name: "Estúdio Adulto", description: "+10% na qualidade final de HQs adultas.", effect: { type: 'quality_genre', genre: 'adulto', value: 1.1 } },
        { id: "manga", name: "Estúdio de Mangá", description: "+15% de vendas no formato mangá.", effect: { type: 'sales_format', format: 'manga', value: 1.15 } },
        { id: "europeu", name: "Estúdio Europeu", description: "+15% na qualidade final de álbuns europeus.", effect: { type: 'quality_format', format: 'album_europeu', value: 1.15 } }
    ],

    getById: function(id) {
        return this.list.find(s => s.id === id);
    }
};