/*
==========================================================
 CÔMICO - DATABASE: RIVAL COMPANIES
==========================================================
*/

// Embora a sugestão seja separar em múltiplos arquivos (o que é ideal),
// a estrutura será simulada em um único arquivo para demonstração.

// Helper para criar objetos de estúdio a partir de uma lista de nomes
const createStudioObjects = (names) => names.map(name => ({
    id: name.toLowerCase().replace(/ /g, '_').replace(/[^a-z0-9_]/g, ''),
    name: name
}));

/*
==========================================================
 CÔMICO - DATABASE: USA RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais dos EUA foram movidos para /database/rivais/usa.js

/*
==========================================================
 CÔMICO - DATABASE: JAPAN RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais do Japão foram movidos para /database/rivals/japan.js

/*
==========================================================
 CÔMICO - DATABASE: FRANCE RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da França foram movidos para /database/rivais/france.js

/*
==========================================================
 CÔMICO - DATABASE: CHINA RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da China foram movidos para /database/rivais/china.js

/*
==========================================================
 CÔMICO - DATABASE: KOREA RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da Coréia foram movidos para /database/rivais/korea.js

/*
==========================================================
 CÔMICO - DATABASE: GERMANY RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da Alemanha foram movidos para /database/rivais/germany.js

/*
==========================================================
 CÔMICO - DATABASE: ITALY RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da Itália foram movidos para /database/rivais/italy.js

/*
==========================================================
 CÔMICO - DATABASE: SPAIN RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da Espanha foram movidos para /database/rivais/spain.js

/*
==========================================================
 CÔMICO - DATABASE: BRAZIL RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais do Brasil foram movidos para /database/rivals/brazil.js

/*
==========================================================
 CÔMICO - DATABASE: UK RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais do Reino Unido foram movidos para /database/rivais/uk.js

/*
==========================================================
 CÔMICO - DATABASE: ARGENTINA RIVAL PUBLISHERS
==========================================================
*/
// Os dados dos rivais da Argentina foram movidos para /database/rivais/argentina.js

const CompaniesDatabase = {
    list: [],

    init: function() {
        // This function is called after all rival scripts have been loaded.
        this.list = [
            ...(typeof USARivals !== 'undefined' ? USARivals : []),
            ...(typeof BrazilRivals !== 'undefined' ? BrazilRivals : []),
            ...(typeof JapanRivals !== 'undefined' ? JapanRivals : []),
            ...(typeof ArgentinaRivals !== 'undefined' ? ArgentinaRivals : []),
            ...(typeof FranceRivals !== 'undefined' ? FranceRivals : []),
            ...(typeof ChinaRivals !== 'undefined' ? ChinaRivals : []),
            ...(typeof KoreaRivals !== 'undefined' ? KoreaRivals : []),
            ...(typeof GermanyRivals !== 'undefined' ? GermanyRivals : []),
            ...(typeof ItalyRivals !== 'undefined' ? ItalyRivals : []),
            ...(typeof SpainRivals !== 'undefined' ? SpainRivals : []),
            ...(typeof UKRivals !== 'undefined' ? UKRivals : [])
        ];
    },

    getCompanyById: function (id) {
        return this.list.find(c => c.id === id) || this.list[0];
    },

    getAllCompanies: function() {
        return this.list;
    },

    getAcquirableStudioById: function(targetId) {
        for (const company of this.list) {
            if (company.acquirableStudios) {
                const studio = company.acquirableStudios.find(s => s.id === targetId);
                if (studio) return studio;
            }
        }
        return null;
    }
};