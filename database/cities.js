/*
==========================================================
 CÔMICO - DATABASE: CITIES & MARKETS
==========================================================
*/

const CitiesDatabase = {
    list: [
        { 
            id: "poa", 
            name: "Porto Alegre", 
            country: "Brasil", 
            marketSize: 50000, 
            prestigeModifier: 1.0, 
            description: "O principal polo editorial e cultural do país. Mercado vasto e competitivo." 
        },
        { 
            id: "sao_paulo", 
            name: "São Paulo", 
            country: "Brasil", 
            marketSize: 100000, 
            prestigeModifier: 1.0, 
            description: "O principal polo editorial e cultural do país. Mercado vasto e competitivo." 
        },
        { 
            id: "rio_de_janeiro", 
            name: "Rio de Janeiro", 
            country: "Brasil", 
            marketSize: 75000, 
            prestigeModifier: 1.05, 
            description: "Cidade criativa com forte apelo para histórias de aventura e cultura urbana." 
        },
        { 
            id: "nova_york", 
            name: "Nova York", 
            country: "EUA", 
            marketSize: 250000, 
            prestigeModifier: 1.2, 
            description: "A capital mundial dos quadrinhos. Expandir para cá eleva o prestígio global da editora." 
        },
        { 
            id: "tokyo", 
            name: "Tóquio", 
            country: "Japão", 
            marketSize: 200000, 
            prestigeModifier: 1.15, 
            description: "Mercado altamente consumidor de cultura pop, mangás e narrativas fantásticas." 
        },
        { 
            id: "buenos_aires", 
            name: "Buenos Aires", 
            country: "Argentina", 
            marketSize: 50000, 
            prestigeModifier: 0.95, 
            description: "Polo tradicional de leitores ávidos por literatura e quadrinhos independentes." 
        }
    ],

    getCityById: function(id) {
        return this.list.find(c => c.id === id) || this.list[0];
    },

    getAllCities: function() {
        return this.list;
    }
};