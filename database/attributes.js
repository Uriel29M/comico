/*
==========================================================
 CÔMICO - DATABASE: ATTRIBUTES
==========================================================
*/

const Attributes = {
    list: [
        { id: 'creativity', name: 'Criatividade', trainable: true },
        { id: 'productivity', name: 'Produtividade', trainable: true },
        { id: 'discipline', name: 'Disciplina', trainable: true },
        { id: 'leadership', name: 'Liderança', trainable: true },
        { id: 'relationship', name: 'Relacionamento', trainable: true },
        { id: 'escrita', name: 'Escrita', trainable: true },
        { id: 'desenho', name: 'Desenho', trainable: true },
        { id: 'coloracao', name: 'Coloração', trainable: true },
        { id: 'ego', name: 'Ego', trainable: false },
        { id: 'fama', name: 'Fama', trainable: false }
    ],

    getTrainable: () => Attributes.list.filter(attr => attr.trainable),

    getNameById: (id) => (Attributes.list.find(a => a.id === id) || { name: 'Desconhecido' }).name
};