export const categories = [
  { id: 'tapas', label: 'Tapas', spanish: 'Para compartir' },
  { id: 'mains', label: 'Main Courses', spanish: 'Principales' },
  { id: 'desserts', label: 'Desserts', spanish: 'Postres' },
  { id: 'drinks', label: 'Drinks', spanish: 'Bebidas' },
]

export const menu = [
  {
    id: 'bravas', category: 'tapas', image: 'dish-bravas',
    name: 'Patatas Bravas', spanish: 'Patatas bravas', price: 6.5,
    description: 'Crisp, twice-fried potatoes under a smoky pimentón brava sauce and a ribbon of garlic aioli.',
    tags: ['Vegetarian', 'Spicy'],
  },
  {
    id: 'gambas', category: 'tapas', image: 'dish-gambas',
    name: 'Gambas al Ajillo', spanish: 'Gambas al ajillo', price: 12.5,
    description: 'Prawns sizzled in a clay cazuela with olive oil, sliced garlic and guindilla chilli. Bring bread for the oil.',
    tags: ['Gluten-free', 'Spicy'],
  },
  {
    id: 'croquetas', category: 'tapas', image: 'dish-croquetas',
    name: 'Spanish Croquettes', spanish: 'Croquetas de jamón', price: 8.5,
    description: 'Six golden croquetas with a molten béchamel centre, folded with cured Serrano ham.',
    tags: ['House favourite'],
  },
  {
    id: 'pan', category: 'tapas', image: 'dish-pan-tomate',
    name: 'Pan con Tomate', spanish: 'Pa amb tomàquet', price: 4.5,
    description: 'Toasted country bread rubbed with ripe tomato, garlic, flaky salt and a generous pour of olive oil.',
    tags: ['Vegan'],
  },
  {
    id: 'paella', category: 'mains', image: 'dish-paella',
    name: 'Traditional Seafood Paella', spanish: 'Paella de marisco', price: 24,
    priceNote: 'per person · min. 2',
    description: 'Bomba rice cooked slowly in a rich fish stock with saffron, prawns, langoustines, mussels and squid. Allow 25 minutes.',
    tags: ['Gluten-free', 'Signature'],
  },
  {
    id: 'pollo', category: 'mains', image: 'dish-pollo',
    name: 'Spanish Garlic Chicken', spanish: 'Pollo al ajillo', price: 17.5,
    description: 'Free-range chicken browned in olive oil with whole garlic cloves, bay leaf and a splash of dry sherry.',
    tags: ['Gluten-free'],
  },
  {
    id: 'iberico', category: 'mains', image: 'dish-iberico',
    name: 'Grilled Ibérico Pork', spanish: 'Secreto ibérico a la brasa', price: 22,
    description: 'Marbled Ibérico pork seared over high heat, served pink with confit potatoes and roasted piquillo peppers.',
    tags: ['Gluten-free'],
  },
  {
    id: 'steak', category: 'mains', image: 'dish-steak',
    name: 'Spanish Beef Steak', spanish: 'Chuletón a la piedra', price: 29,
    description: 'Aged bone-in rib steak, sliced and served on a hot stone with sea salt flakes and hand-cut patatas fritas.',
    tags: ['Gluten-free', 'For sharing'],
  },
  {
    id: 'churros', category: 'desserts', image: 'dish-churros',
    name: 'Traditional Churros with Chocolate', spanish: 'Churros con chocolate', price: 7,
    description: 'Freshly piped churros dusted with cinnamon sugar, with a cup of thick, dark hot chocolate for dipping.',
    tags: ['Vegetarian'],
  },
  {
    id: 'flan', category: 'desserts', image: 'dish-flan',
    name: 'Spanish Flan', spanish: 'Flan de huevo', price: 6,
    description: 'Silky baked egg custard with vanilla, unmoulded in a pool of deep amber caramel.',
    tags: ['Vegetarian', 'Gluten-free'],
  },
  {
    id: 'cheesecake', category: 'desserts', image: 'dish-cheesecake',
    name: 'Basque Cheesecake', spanish: 'Tarta de queso vasca', price: 7.5,
    description: 'Baked hot until the top caramelises dark, leaving a creamy, barely set centre. Served at room temperature.',
    tags: ['Vegetarian', 'Gluten-free'],
  },
  {
    id: 'sangria', category: 'drinks', image: 'drink-sangria',
    name: 'Fresh Sangria', spanish: 'Sangría de la casa', price: 6.5,
    priceNote: 'glass · jug €22',
    description: 'Spanish red wine macerated with orange, apple, cinnamon and a dash of brandy, poured over ice.',
    tags: ['Contains alcohol'],
  },
  {
    id: 'lemonade', category: 'drinks', image: 'drink-lemonade',
    name: 'Spanish Lemonade', spanish: 'Limonada casera', price: 4.5,
    description: 'Squeezed to order with lemons, fresh mint and a touch of cane sugar. Bright, cold and not too sweet.',
    tags: ['Alcohol-free'],
  },
  {
    id: 'espresso', category: 'drinks', image: 'drink-espresso',
    name: 'Espresso', spanish: 'Café solo', price: 2.2,
    description: 'A short, intense café solo. Ask for a cortado if you like a little warm milk.',
    tags: ['Alcohol-free'],
  },
  {
    id: 'water', category: 'drinks', image: 'drink-water',
    name: 'Sparkling Water', spanish: 'Agua con gas', price: 3,
    priceNote: '75 cl bottle',
    description: 'Chilled Spanish mineral water with fine bubbles, served with lemon or fresh mint.',
    tags: ['Alcohol-free'],
  },
]
