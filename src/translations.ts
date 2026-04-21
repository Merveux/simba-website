export type Language = 'en' | 'rw' | 'fr' | 'sw';

export interface TranslationMap {
  welcome: string;
  tagline: string;
  shopNow: string;
  searchPlaceholder: string;
  categories: string;
  allProducts: string;
  itemsFound: string;
  addToCart: string;
  outOfStock: string;
  yourCart: string;
  emptyCart: string;
  total: string;
  checkout: string;
  cart: string;
  footerRights: string;
}

export const translations: Record<Language, TranslationMap> = {
  en: {
    welcome: 'Welcome to Simba Supermarket',
    tagline: "Rwanda's Online Supermarket",
    shopNow: 'Shop Our Collection',
    searchPlaceholder: 'Search products...',
    categories: 'Categories',
    allProducts: 'All Products',
    itemsFound: 'items found',
    addToCart: 'Add to Cart',
    outOfStock: 'Out of Stock',
    yourCart: 'Your Cart',
    emptyCart: 'Your cart is empty',
    total: 'Total',
    checkout: 'Checkout',
    cart: 'Cart',
    footerRights: 'All rights reserved.',
  },
  rw: {
    welcome: 'Murakaza neza muri Simba Supermarket',
    tagline: 'Isoko ryanyu rya mbere mu Rwanda',
    shopNow: 'Reba ibyo dufite',
    searchPlaceholder: 'Shaka ibicuruzwa...',
    categories: 'Ibyiciro',
    allProducts: 'Ibicuruzwa byose',
    itemsFound: 'ibibonetse',
    addToCart: 'Shyira mu gitebo',
    outOfStock: 'Byashize',
    yourCart: 'Igitebo cyanyu',
    emptyCart: 'Igitebo cyanyu ntacyo kirimo',
    total: 'Hose hamwe',
    checkout: 'Ishyura',
    cart: 'Igitebo',
    footerRights: 'Uburenganzira bwose bwariwe.',
  },
  fr: {
    welcome: 'Bienvenue chez Simba Supermarket',
    tagline: 'Le supermarché en ligne du Rwanda',
    shopNow: 'Découvrez notre collection',
    searchPlaceholder: 'Rechercher des produits...',
    categories: 'Catégories',
    allProducts: 'Tous les produits',
    itemsFound: 'articles trouvés',
    addToCart: 'Ajouter au panier',
    outOfStock: 'Rupture de stock',
    yourCart: 'Votre panier',
    emptyCart: 'Votre panier est vide',
    total: 'Total',
    checkout: 'Commander',
    cart: 'Panier',
    footerRights: 'Tous droits réservés.',
  },
  sw: {
    welcome: 'Karibu katika Simba Supermarket',
    tagline: 'Duka kuu la mtandaoni la Rwanda',
    shopNow: 'Nunua Mkusanyiko Wetu',
    searchPlaceholder: 'Tafuta bidhaa...',
    categories: 'Kategoria',
    allProducts: 'Bidhaa Zote',
    itemsFound: 'bidhaa zilizopatikana',
    addToCart: 'Weka kwenye kikapu',
    outOfStock: 'Hamna bidhaa',
    yourCart: 'Kikapu chako',
    emptyCart: 'Kikapu chako ni tupu',
    total: 'Jumla',
    checkout: 'Lipa',
    cart: 'Kikapu',
    footerRights: 'Haki zote zimehifadhiwa.',
  },
};
