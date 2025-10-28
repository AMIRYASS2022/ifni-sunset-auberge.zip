export type MenuItem = { name: string; price?: string };
export type MenuCategory = { title: string; items: MenuItem[]; image?: string };

export const HOT_STARTERS: MenuCategory = {
  title: 'Entrées Chaudes',
  image: '/menu-hot.svg',
  items: [
    { name: 'Soupe de poisson', price: '45dh' },
    { name: 'Soupe de courgettes', price: '30dh' },
    { name: 'Soupe aux légumes', price: '25dh' },
    { name: 'Poulpe + pommes de terre', price: '35dh' },
    { name: 'Crevettes', price: '45dh' },
    { name: 'Crevettes sauce tomate/blanche', price: '45dh' },
  ],
};

export const COLD_STARTERS: MenuCategory = {
  title: 'Entrées Froides',
  image: '/menu-cold.svg',
  items: [
    { name: 'Salade de poulpe', price: '40dh' },
    { name: 'Salade d’avocats-crevettes', price: '40dh' },
    { name: 'Salade d’avocats', price: '30dh' },
    { name: 'Salade de thon', price: '30dh' },
    { name: 'Salade marocaine', price: '20dh' },
    { name: 'Salade mixte', price: '20dh' },
  ],
};

export const TAJINES: MenuCategory = {
  title: 'Tajines',
  image: '/menu-tagine.svg',
  items: [
    { name: 'Kefta', price: '80dh' },
    { name: 'Poulpe', price: '95dh' },
    { name: 'Calamar', price: '140dh' },
    { name: 'Royale', price: '110dh' },
    { name: 'Poulet', price: '95dh' },
    { name: 'Poisson', price: '80dh' },
    { name: 'Légumes', price: '90dh' },
    { name: 'Sépia', price: '85dh' },
    { name: 'Bœuf', price: '110dh' },
    { name: 'Mix poulpe', price: '100dh' },
  ],
};

export const BROCHETTES: MenuCategory = {
  title: 'Brochettes',
  items: [
    { name: 'Poulpe', price: '90dh' },
    { name: 'Bœuf', price: '70dh' },
    { name: 'Dinde', price: '90dh' },
    { name: 'Kefta', price: '70dh' },
    { name: 'Poisson', price: '90dh' },
  ],
};

export const MAINS: MenuCategory = {
  title: 'Plats Principaux',
  items: [
    { name: 'Bœuf', price: '120dh' },
    { name: 'Calamar', price: '125dh' },
    { name: 'Poulpe', price: '110dh' },
    { name: 'Royale', price: '140dh' },
    { name: 'Paella', price: '90dh' },
    { name: 'Poisson', price: '110dh' },
    { name: 'Poulet', price: '120dh' },
    { name: 'Sépia', price: '90dh' },
    { name: 'Mix', price: '150dh' },
  ],
};

export const PASTA: MenuCategory = {
  title: 'Pâtes',
  items: [
    { name: 'Royale', price: '80dh' },
    { name: 'Crevettes', price: '85dh' },
    { name: 'Poulpe', price: '95dh' },
    { name: 'Sépia', price: '85dh' },
    { name: 'Fruits de mer', price: '100dh' },
    { name: 'Légumes', price: '85dh' },
    { name: 'Calamar', price: '100dh' },
    { name: 'Lasagne bolognaise', price: '75dh' },
  ],
};

export const DESSERTS: MenuCategory = {
  title: 'Desserts',
  items: [
    { name: 'Panacotta', price: '20dh' },
    { name: 'Nougat glacé', price: '20dh' },
    { name: 'Mousse au chocolat', price: '20dh' },
    { name: 'Crème caramel', price: '20dh' },
    { name: 'Tiramisu', price: '25dh' },
    { name: 'Crêpe', price: '25dh' },
  ],
};

export const DRINKS: MenuCategory = {
  title: 'Boissons & Jus Naturels',
  items: [
    { name: 'Jus d’orange', price: '20dh' },
    { name: 'Avocat', price: '25dh' },
    { name: 'Panaché', price: '30dh' },
    { name: 'Banane', price: '20dh' },
    { name: 'Pomme', price: '20dh' },
    { name: 'Fruits secs', price: '20dh' },
  ],
};

export const SPECIALS = {
  title: 'Plats Spéciaux sur Demande',
  note: 'Couscous • Poisson au four • Poulet au four • Rfissa marocaine',
};

export const MENU_SECTIONS: MenuCategory[] = [
  HOT_STARTERS,
  COLD_STARTERS,
  TAJINES,
  BROCHETTES,
  MAINS,
  PASTA,
  DESSERTS,
  DRINKS,
];