/*
==========================================================
 CÔMICO - DATABASE: RIVAL LOGOS v1.0
==========================================================
*/

const RivalLogosDatabase = {
    // Esta lista pode ser preenchida com URLs para logos em SVG ou PNG.
    // É recomendado usar logos quadrados e simples.
    logos: [
        // Exemplo: 'https://seusite.com/logo1.svg',
    ],

    usedLogos: new Set(),

    getRandomLogo: function() {
        if (this.logos.length === 0) {
            return null; // Nenhum logo no banco de dados
        }

        const availableLogos = this.logos.filter(logo => !this.usedLogos.has(logo));

        if (availableLogos.length === 0) {
            this.usedLogos.clear(); // Permite reutilizar logos se todos já foram usados
        }

        const logosToUse = availableLogos.length > 0 ? availableLogos : this.logos;
        const randomIndex = Math.floor(Math.random() * logosToUse.length);
        const logo = logosToUse[randomIndex];
        this.usedLogos.add(logo);
        return logo;
    },

    reset: function() {
        this.usedLogos.clear();
    }
};