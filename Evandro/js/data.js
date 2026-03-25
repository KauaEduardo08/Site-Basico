// ================================================
//   PIZZARIA DO EVANDRO — DADOS DO CARDÁPIO
// ================================================

const MENU_ITEMS = [
    // ====== CLÁSSICAS ======
    {
        id: 1,
        category: 'classicas',
        emoji: '🍕',
        name: 'Margherita',
        description: 'Molho de tomate artesanal, mussarela fresca, manjericão e azeite extra virgem',
        price: 39.90,
        badge: 'Clássica',
        popular: false
    },
    {
        id: 2,
        category: 'classicas',
        emoji: '🧀',
        name: 'Quatro Queijos',
        description: 'Mussarela, provolone, gorgonzola e parmesão gratinado com orégano',
        price: 49.90,
        badge: 'Favorita',
        popular: true
    },
    {
        id: 3,
        category: 'classicas',
        emoji: '🍕',
        name: 'Calabresa',
        description: 'Molho de tomate, mussarela, calabresa fatiada, cebola e azeitonas',
        price: 42.90,
        badge: null,
        popular: false
    },
    {
        id: 4,
        category: 'classicas',
        emoji: '🍕',
        name: 'Portuguesa',
        description: 'Molho, mussarela, presunto, ovo, cebola, pimentão e azeitonas',
        price: 45.90,
        badge: null,
        popular: false
    },
    {
        id: 5,
        category: 'classicas',
        emoji: '🍕',
        name: 'Pepperoni',
        description: 'Molho de tomate, mussarela premium e pepperoni italiano em abundância',
        price: 52.90,
        badge: null,
        popular: false
    },

    // ====== ESPECIAIS ======
    {
        id: 6,
        category: 'especiais',
        emoji: '🍗',
        name: 'Frango com Catupiry',
        description: 'Peito de frango desfiado temperado, catupiry original e milho verde',
        price: 54.90,
        badge: '⭐ Especial',
        popular: true
    },
    {
        id: 7,
        category: 'especiais',
        emoji: '🥩',
        name: 'Carne de Sol Nordestina',
        description: 'Carne de sol desfiada, queijo coalho, cebola roxa e chimichurri da casa',
        price: 64.90,
        badge: '🔥 Premium',
        popular: true
    },
    {
        id: 8,
        category: 'especiais',
        emoji: '🦐',
        name: 'Camarão da Casa',
        description: 'Camarão salteado no alho e manteiga, catupiry e palmito',
        price: 72.90,
        badge: '🔥 Premium',
        popular: false
    },
    {
        id: 9,
        category: 'especiais',
        emoji: '🥑',
        name: 'Vegana do Evandro',
        description: 'Molho de tomate, legumes grelhados, rúcula, tomate seco e azeite',
        price: 48.90,
        badge: '🌱 Vegan',
        popular: false
    },
    {
        id: 10,
        category: 'especiais',
        emoji: '🍕',
        name: 'Evandro Especial',
        description: 'A criação do chef: frango, bacon, catupiry, milho e borda de cheddar',
        price: 68.90,
        badge: '👨‍🍳 Chef',
        popular: true
    },

    // ====== DOCES ======
    {
        id: 11,
        category: 'doces',
        emoji: '🍫',
        name: 'Nutella com Morango',
        description: 'Creme de Nutella, morangos frescos fatiados e leite condensado',
        price: 49.90,
        badge: '❤️ Doce',
        popular: true
    },
    {
        id: 12,
        category: 'doces',
        emoji: '🍌',
        name: 'Banana com Canela',
        description: 'Banana, leite condensado, canela e uma camada generosa de chocolate',
        price: 44.90,
        badge: null,
        popular: false
    },
    {
        id: 13,
        category: 'doces',
        emoji: '🍓',
        name: 'Romeu e Julieta',
        description: 'Mussarela cremosa, goiabada especial e raspas de limão siciliano',
        price: 42.90,
        badge: null,
        popular: false
    },

    // ====== BEBIDAS ======
    {
        id: 14,
        category: 'bebidas',
        emoji: '🥤',
        name: 'Refrigerante Lata',
        description: 'Coca-Cola, Guaraná, Sprite, Fanta — 350ml gelado',
        price: 7.90,
        badge: null,
        popular: false
    },
    {
        id: 15,
        category: 'bebidas',
        emoji: '🍺',
        name: 'Cerveja Long Neck',
        description: 'Heineken, Budweiser ou Itaipava — 330ml bem gelada',
        price: 12.90,
        badge: null,
        popular: false
    },
    {
        id: 16,
        category: 'bebidas',
        emoji: '🧃',
        name: 'Suco Natural 500ml',
        description: 'Laranja, limão, abacaxi ou maracujá — feito na hora',
        price: 14.90,
        badge: '🌿 Natural',
        popular: false
    },
    {
        id: 17,
        category: 'bebidas',
        emoji: '💧',
        name: 'Água Mineral',
        description: 'Água mineral sem gás ou com gás — 500ml',
        price: 5.00,
        badge: null,
        popular: false
    }
];
