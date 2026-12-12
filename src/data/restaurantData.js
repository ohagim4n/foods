import heroFeastImg from '../assets/images/hero-feast.jpg';
import aboutAtelierImg from '../assets/images/about-atelier.jpg';
import truffleRisottoImg from '../assets/images/dish-truffle-risotto.jpg';
import shortRibImg from '../assets/images/dish-short-rib.jpg';
import scallopsImg from '../assets/images/dish-scallops.jpg';
import burrataFigImg from '../assets/images/dish-burrata-fig.jpg';
import saffronPastaImg from '../assets/images/dish-saffron-pasta.jpg';
import tiramisuTartImg from '../assets/images/dish-tiramisu-tart.jpg';
import offerTastingImg from '../assets/images/offer-tasting.jpg';

export const BRAND_INFO = {
  name: 'Maison Sienne',
  tagline: 'Artisanal Kitchen & Culinary Atelier',
  established: 'Est. 2014',
  address: '418 Chestnut Terrace, Heritage Quarter, San Francisco, CA 94109',
  phone: '+1 (415) 890-4270',
  email: 'reservations@maisonsienne.com',
  hours: [
    { days: 'Tuesday – Thursday', time: '5:00 PM – 10:30 PM' },
    { days: 'Friday – Saturday', time: '12:00 PM – 11:30 PM' },
    { days: 'Sunday Brunch & Dinner', time: '11:00 AM – 9:30 PM' },
    { days: 'Monday', time: 'Closed for Pantry Prep' },
  ],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Popular', href: '#popular' },
  { label: 'Menu', href: '#menu' },
  { label: 'Offers', href: '#offers' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  eyebrow: 'Seasonal Atelier • Wood-Fired & Slow-Crafted',
  headlineTop: 'Where Warmth Meets',
  headlineAccent: 'Culinary Craft',
  description:
    'Rooted in heritage techniques and harvest-fresh produce, Maison Sienne serves slow-braised classics, hand-rolled pasta, and delicate patisserie in an intimate candlelit setting.',
  primaryCta: 'Explore Menu',
  secondaryCta: 'Discover More',
  image: heroFeastImg,
  highlights: [
    { value: '100%', label: 'Organic Farm Produce' },
    { value: '48hr', label: 'Slow-Simmered Stocks' },
    { value: '4.9 ★', label: 'Guest Satisfaction' },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'Our Story',
  title: 'A Sanctuary of Patience, Butter & Hearth',
  lead: 'Every plate begins before dawn—at local organic orchards, wood-fired ovens, and marble pastry tables.',
  paragraphs: [
    'Founded by Executive Chef Julian Moreau, Maison Sienne brings together rustic European hearth cooking with modern restraint. We mill heritage grains in-house, age our sauces for days, and let seasonal ingredients speak without excess.',
    'From toasted hazelnut oils to espresso-glazed reductions, our cream-and-espresso dining room invites you to slow down, share warm sourdough, and savor every course as an unhurried ritual.',
  ],
  quote: '“Great cuisine is never rushed; it is quiet confidence poured onto warm stoneware.”',
  chefName: 'Chef Julian Moreau — Culinary Director',
  image: aboutAtelierImg,
  metrics: [
    { number: '12+', label: 'Years of Craft' },
    { number: '34', label: 'Local Partner Farms' },
    { number: '18', label: 'Seasonal Plates' },
  ],
};

export const POPULAR_DISHES = [
  {
    id: 'pop-1',
    name: 'Espresso-Glazed Short Rib',
    category: 'Signature Main',
    price: '$38',
    prepNote: '14-Hour Braise',
    description:
      'Prime beef short rib lacquered in roasted espresso & vintage port reduction over velvety parsnip purée.',
    image: shortRibImg,
  },
  {
    id: 'pop-2',
    name: 'Black Truffle & Porcini Risotto',
    category: 'House Classic',
    price: '$32',
    prepNote: 'Chef’s Favorite',
    description:
      'Carnaroli rice slow-folded with wild chanterelles, 24-month aged Parmigiano, and freshly shaved Périgord truffle.',
    image: truffleRisottoImg,
  },
  {
    id: 'pop-3',
    name: 'Caramelized Hokkaido Scallops',
    category: 'Coastal Plate',
    price: '$34',
    prepNote: 'Wild Caught',
    description:
      'Golden-seared diver scallops nestled in warm saffron beurre blanc, crispy shallots, and garden chive oil.',
    image: scallopsImg,
  },
  {
    id: 'pop-4',
    name: 'Dark Cacao & Espresso Mille-Feuille',
    category: 'Patisserie',
    price: '$18',
    prepNote: 'Baked Hourly',
    description:
      'Crisp caramelized puff pastry layered with whipped mascarpone, roasted espresso cream, and single-origin cocoa.',
    image: tiramisuTartImg,
  },
];

export const MENU_CATEGORIES = ['All', 'Starters', 'Mains', 'Artisan Pasta', 'Desserts'];

export const MENU_ITEMS = [
  {
    id: 'menu-1',
    name: 'Heirloom Fig & Burrata Tartine',
    category: 'Starters',
    price: '$21',
    dietary: 'Vegetarian',
    description:
      'Charred country sourdough topped with creamy Pugliese burrata, roasted black figs, toasted hazelnuts, and wildflower honey.',
    image: burrataFigImg,
  },
  {
    id: 'menu-2',
    name: 'Seared Scallops & Saffron Emulsion',
    category: 'Starters',
    price: '$26',
    dietary: 'Gluten-Free',
    description:
      'Pan-roasted sea scallops served over saffron beurre blanc with crispy leeks and lemon-thyme essence.',
    image: scallopsImg,
  },
  {
    id: 'menu-3',
    name: 'Roasted Marrow & Sourdough Toast',
    category: 'Starters',
    price: '$23',
    dietary: 'House Specialty',
    description:
      'Hearth-roasted beef marrow paired with pickled shallots, caper-parsley gremolata, and warm country levain.',
    image: heroFeastImg,
  },
  {
    id: 'menu-4',
    name: 'Espresso-Glazed Braised Short Rib',
    category: 'Mains',
    price: '$38',
    dietary: 'Signature',
    description:
      'Fourteen-hour braised bone-in short rib, smoked parsnip silk, glazed heirloom carrots, and espresso demi-glace.',
    image: shortRibImg,
  },
  {
    id: 'menu-5',
    name: 'Hearth-Roasted Herb Chicken',
    category: 'Mains',
    price: '$31',
    dietary: 'Farm-to-Table',
    description:
      'Pasture-raised half chicken basted in brown butter, rosemary, and garlic confit with charred baby tubers.',
    image: offerTastingImg,
  },
  {
    id: 'menu-6',
    name: 'Wild Mushroom & Truffle Risotto',
    category: 'Artisan Pasta',
    price: '$32',
    dietary: 'Vegetarian',
    description:
      'Creamy Acquerello rice finished with forest mushrooms, aged Parmigiano-Reggiano, and aromatic black truffle.',
    image: truffleRisottoImg,
  },
  {
    id: 'menu-7',
    name: 'Hand-Rolled Saffron Tagliatelle',
    category: 'Artisan Pasta',
    price: '$29',
    dietary: 'Artisanal',
    description:
      'Fresh golden egg ribbons tossed in nutty brown butter, crisp garden sage leaves, and aged alpine cheese.',
    image: saffronPastaImg,
  },
  {
    id: 'menu-8',
    name: 'Porcini & Chestnut Agnolotti',
    category: 'Artisan Pasta',
    price: '$30',
    dietary: 'Vegetarian',
    description:
      'Delicate handmade pasta parcels filled with roasted chestnut and ricotta in a velvety thyme reduction.',
    image: aboutAtelierImg,
  },
  {
    id: 'menu-9',
    name: 'Cacao & Espresso Mille-Feuille',
    category: 'Desserts',
    price: '$18',
    dietary: 'Patisserie',
    description:
      'Flaky caramelized mille-feuille layered with mascarpone Chantilly, dark cacao ganache, and espresso dust.',
    image: tiramisuTartImg,
  },
  {
    id: 'menu-10',
    name: 'Caramelized Fig & Honey Tart',
    category: 'Desserts',
    price: '$17',
    dietary: 'Seasonal',
    description:
      'Toasted almond frangipane crust crowned with roasted figs, cultured cream, and warm cardamom blossom honey.',
    image: burrataFigImg,
  },
];

export const SPECIAL_OFFERS = [
  {
    id: 'offer-1',
    badge: 'Limited Evening Experience',
    title: 'Chef’s Five-Course Hearth Tasting',
    subtitle: 'Tuesday – Thursday • Starting at 6:00 PM',
    priceNow: '$85',
    priceWas: '$115',
    unit: 'per guest',
    description:
      'An intimate seasonal journey featuring our burrata tartine, saffron tagliatelle, espresso-glazed short rib, and signature mille-feuille—served with house-baked levain and whipped cultured butter.',
    perks: [
      'Complimentary warm sourdough & hazelnut oil service',
      'Optional artisan mocktail or cellar pairing flight',
      'Priority candlelit corner table reservation',
    ],
    image: offerTastingImg,
  },
  {
    id: 'offer-2',
    badge: 'Weekend Ritual',
    title: 'Sunday Harvest Table for Two',
    subtitle: 'Sundays • 11:00 AM – 3:30 PM',
    priceNow: '$96',
    priceWas: '$124',
    unit: 'for two guests',
    description:
      'Celebrate unhurried afternoons with shared coastal scallops, truffle risotto, seasonal orchard tarts, and freshly pulled single-origin espresso.',
    perks: [
      'Two shared starters & two signature mains',
      'Artisanal dessert duo & single-origin coffee',
      'Freshly pressed orchard botanical spritzers',
    ],
    image: heroFeastImg,
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'why-1',
    title: 'Fresh Ingredients',
    description:
      'Delivered daily at dawn from certified regional organic farms, orchards, and sustainable coastal fisheries.',
    icon: 'Leaf',
    stat: 'Daily Harvest',
  },
  {
    id: 'why-2',
    title: 'Premium Quality',
    description:
      'From heritage stone-milled flours to cultured Normandy-style butter, every element meets exacting culinary standards.',
    icon: 'Award',
    stat: 'Artisan Grade',
  },
  {
    id: 'why-3',
    title: 'Expert Chefs',
    description:
      'Led by classically trained chefs and pastry artisans who balance time-honored technique with soulful creativity.',
    icon: 'ChefHat',
    stat: '12+ Years Craft',
  },
  {
    id: 'why-4',
    title: 'Delicious Food',
    description:
      'Deeply layered flavors, warm textures, and thoughtful seasoning designed to make every bite unforgettable.',
    icon: 'Sparkles',
    stat: '4.9 Guest Rating',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Elena Rostova',
    role: 'Culinary Critic & Author',
    rating: 5,
    dish: 'Espresso-Glazed Short Rib',
    quote:
      'Maison Sienne feels like stepping into a warm timber-and-linen daydream. The espresso-glazed short rib melts effortlessly, and the pacing of the meal is sheer perfection.',
  },
  {
    id: 'rev-2',
    name: 'Marcus Vance',
    role: 'Architectural Designer',
    rating: 5,
    dish: 'Black Truffle Risotto',
    quote:
      'Every detail—from the stoneware bowls to the aroma of browned butter and thyme—exudes quiet luxury. Easily our favorite anniversary dining room in the city.',
  },
  {
    id: 'rev-3',
    name: 'Sophia Alverez',
    role: 'Sommelier & Hospitality Host',
    rating: 5,
    dish: 'Chef’s Five-Course Tasting',
    quote:
      'Rarely do you find a kitchen where the pasta, hearth meats, and patisserie are all at the same extraordinary caliber. The cacao mille-feuille alone is worth the visit.',
  },
  {
    id: 'rev-4',
    name: 'Daniel Sterling',
    role: 'Founder, Atelier Oak',
    rating: 5,
    dish: 'Saffron Tagliatelle',
    quote:
      'Warm hospitality without pretense. The hand-rolled saffron tagliatelle tastes like pure sunshine, and the candlelit ambiance invites lingering late into the evening.',
  },
];
