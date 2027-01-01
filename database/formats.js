/*
==========================================================
 CÔMICO - DATABASE: FORMATS & PERIODICITIES v1.0
==========================================================
*/

const FormatData = {
    formats: [
        { id: 'revista', name: 'Revista', price: 4.99, cost: 1.50, description: 'O formato clássico de 22 páginas.' },
        { id: 'tira_jornal', name: 'Tira de Jornal', price: 0.50, cost: 0.10, description: 'Uma tira curta, ideal para publicações diárias.' },
        { id: 'webcomic', name: 'Webcomic', price: 0.00, cost: 0.00, description: 'Publicado online, monetizado por fãs e popularidade.' },
        { id: 'graphic_novel', name: 'Graphic Novel', price: 29.99, cost: 8.00, description: 'Uma história longa e completa em um único volume.' },
        { id: 'manga', name: 'Mangá (Tankobon)', price: 12.99, cost: 3.50, description: 'Formato de bolso popularizado no Japão.' }
    ],

    periodicities: [
        { id: 'daily', name: 'Diária', days: 1, deadline: 2 },
        { id: 'weekly', name: 'Semanal', days: 7, deadline: 8 },
        { id: 'monthly', name: 'Mensal', days: 31, deadline: 32 },
        { id: 'semi-annually', name: 'Semestral', days: 182, deadline: 183 },
        { id: 'annually', name: 'Anual', days: 365, deadline: 366 }
    ],

    getFormatById: function(id) { return this.formats.find(f => f.id === id); },
    getPeriodicityById: function(id) { return this.periodicities.find(p => p.id === id); }
};