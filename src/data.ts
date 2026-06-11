import { MenuItem, DiningExperience, Testimonial, GalleryItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: "s1",
    name: "Pacific Seared Scallop",
    description: "Cold-water Hokkaido scallops, white truffle foam, pureed parsnip, and wild sea asparagus.",
    price: "$28",
    category: "starters",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Saint-Aubin Premier Cru Champagne"
  },
  {
    id: "s2",
    name: "Royal Osetra Caviar Tartlet",
    description: "Classic Siberian caviar served over chilled gold-leaf puff pastry, creme fraiche, and chives.",
    price: "$45",
    category: "starters",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Beluga Gold Line Reserve Vodka"
  },
  {
    id: "s3",
    name: "A5 Wagyu Carpaccio",
    description: "Ultra-thin sliced Japanese Kobe beef, caperberries, 24-month aged Parmigiano-Reggiano, and white truffle oil.",
    price: "$39",
    category: "starters",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Chateau Margaux 2012"
  },
  {
    id: "s4",
    name: "Foie Gras Torchón",
    description: "Slow-cured duck foie gras, toasted spiced brioche, caramelized mission fig compote, and port reduction.",
    price: "$34",
    category: "starters",
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Sauternes Chateau d'Yquem"
  },

  // MAINS
  {
    id: "m1",
    name: "The Royal Wellington",
    description: "Prime dry-aged beef-tenderloin wrapped in mushroom duxelles, parma ham, and golden flaky pastry blanket, served with bordelaise reduction.",
    price: "$64",
    category: "mains",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Opus One Napa Valley Cabernet Sauvignon"
  },
  {
    id: "m2",
    name: "Glazed Butter-Poached Lobster",
    description: "Whole Nova Scotian lobster tail poached in grass-fed churned butter, served with saffron risotto and garlic sea glass.",
    price: "$72",
    category: "mains",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Puligny-Montrachet Grand Cru Chardonnay"
  },
  {
    id: "m3",
    name: "Crisp Lavender-Glazed Duck",
    description: "Aged breast of female duck, lavender wildflower honey glaze, heritage carrot foam, and black cherry jus.",
    price: "$52",
    category: "mains",
    image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Gevrey-Chambertin Pinot Noir"
  },
  {
    id: "m4",
    name: "Porcini Toothfish Fillet",
    description: "Pan-roasted Chilean sea bass encrusted with porcini, served with asparagus pearls and smoked clam emulsion.",
    price: "$58",
    category: "mains",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Krug Clos d'Ambonnay Champagne"
  },

  // DESSERTS
  {
    id: "d1",
    name: "Golden Chocolate Dome",
    description: "Valrhona 72% dark chocolate spherical crust, filled with hazelnut praline mousse, melted by warm golden salted butter caramel cascade.",
    price: "$22",
    category: "desserts",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Graham's 30-Year Tawny Port"
  },
  {
    id: "d2",
    name: "Tahitian Vanilla Soufflé",
    description: "Perfectly rising hot soufflé cooked with fresh Tahitian black vanilla caviar pods, served with dry-ice visual cognac creme anglaise.",
    price: "$24",
    category: "desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Chateau Suduiraut Sauternes"
  },
  {
    id: "d3",
    name: "Chilled Saffron-Poached Pear",
    description: "Cardamom and royal saffron infused poached pear, served over pistachio gel and golden honeycomb shards.",
    price: "$20",
    category: "desserts",
    image: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&w=800&q=80",
    pairing: "Paired with Royal Tokaji 6 Puttonyos Aszú"
  },

  // DRINKS
  {
    id: "dr1",
    name: "Royal Smoked Negroni",
    description: "House-crafted dry gin, sweet vermouth, Campari, cold-smoked in real oak wood trunk under hand-blown glass cloche.",
    price: "$26",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    pairing: "Accompanied by custom dark cocoa truffles"
  },
  {
    id: "dr2",
    name: "The Imperial Amber Sparkler",
    description: "Veuve Clicquot La Grande Dame poured over organic gold glitter flakes, white peach nectar, and grand marnier perfume.",
    price: "$32",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dr3",
    name: "Crimson Cabernet Premium Reserve",
    description: "Hand-poured vintage Bordeaux blend, double-decanted on demand over crystal sound resonators to unlock ultimate rich notes.",
    price: "$35",
    category: "drinks",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80"
  }
];

export const CHEF_RECOMMENDATIONS: MenuItem[] = [
  {
    id: "chef1",
    name: "24K Golden Kobe Tenderloin",
    description: "A5 Grade Wagyu beef pan-seared with wild chanterelles, dressed with a delicate edible 24-karat gold leaf blanket and rich port wine reduction drop.",
    price: "$145",
    category: "mains",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
    isChefRecommendation: true,
    pairing: "Grand Cru Pauillac Bordeaux Pairing"
  },
  {
    id: "chef2",
    name: "The Royal Caviar & Scallop Tower",
    description: "A tower of chilled raw giant scallops, alternating layers of creamy avocado tian, Imperial Osetra caviar pearls, finished with luxury white truffle froth outline.",
    price: "$68",
    category: "starters",
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&q=80",
    isChefRecommendation: true,
    pairing: "Cristal Rosé Millésimé Champagne"
  },
  {
    id: "chef3",
    name: "Grand Orchid Spherical Melting Orb",
    description: "Gourmet white-chocolate shell embedding pistachio sponge and passion-fruit core, melting before your eyes as hot lavender rum sauce cascading overflows the plate.",
    price: "$30",
    category: "desserts",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
    isChefRecommendation: true,
    pairing: "Grand Marnier Cuvée Quintessence"
  }
];

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: "exp1",
    title: "The Chef's Atelier",
    subtitle: "Interactive Culinary Theatre",
    description: "Sit at a heavy black obsidian slab facing directly into the open fire-kitchen. Enjoy a majestic 9-course bespoke tasting menu crafted right before your eyes by Chef de Cuisine Marcus Sterling, including unreleased masterpieces.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    capacity: "2 - 6 Guests Max",
    vibe: "Gastronomic, Senses, Premium Exclusive"
  },
  {
    id: "exp2",
    title: "Candlelit Velvet Lounges",
    subtitle: "Whispers in Chilled Romance",
    description: "Deep, private booths draped in premium dark heavy velvet and lit entirely by soft flickering real beeswax pillars. Features a personal modern table bell, a vintage ice basket, and a subtle personal customized playlist option.",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80",
    capacity: "2 Guests Intimate",
    vibe: "Romantic, Secretive, Soundproofed Elegance"
  },
  {
    id: "exp3",
    title: "The Celestial Glasshouse",
    subtitle: "Dine Under Starlit Constellations",
    description: "A stunning, architectural cast-iron conservatory lined with lush exotic jasmine and cascading orchids. Glass panels open dynamically to allow cool evening breeze while enjoying rare vintage wines.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    capacity: "4 - 10 Guests Suite",
    vibe: "Skylit, Botanical Botanical, Majestic Views"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Baroness Alessandra de Luca",
    role: "Gourmet Connoisseur",
    comment: "An absolute masterclass in gastronomy! The transition from the A5 Wagyu Starter to the Golden Melting Sphere was sheer poetic artistry. The atmosphere feels incredibly royal, secluded, and beautiful.",
    rating: 5,
    date: "May 2026"
  },
  {
    id: "t2",
    name: "Dr. Alistair Vance",
    role: "Michelin Guide Reviewer",
    comment: "The Royal Dine is not just dining, it is spatial cinema. The custom lighting cues matching each dish served at The Chef's Atelier is a level of curation I have rarely seen. Easily state-of-the-art.",
    rating: 5,
    date: "April 2026"
  },
  {
    id: "t3",
    name: "Seraphina Stone",
    role: "Vogue Lifestyle Editor",
    comment: "The candlelit velvet salon holds such majestic secret energy. Service is completely silent, materializing vintage Champagne exactly when needed. A sanctuary of ultimate contemporary style.",
    rating: 5,
    date: "June 2026"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Saffron Sea-bass Sear Action",
    category: "culinary",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g2",
    title: "Candlelight Dinner Setting",
    category: "ambience",
    image: "https://images.unsplash.com/photo-1522336572468-97b06eca215b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g3",
    title: "Double Decanted Bordeaux Vintage",
    category: "curations",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g4",
    title: "Master Pastry Chef's Orchid Plating",
    category: "culinary",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g5",
    title: "Main Vault Grand Chandelier Glow",
    category: "ambience",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g6",
    title: "Premium Infused Oak Negroni Pour",
    category: "curations",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
  }
];
