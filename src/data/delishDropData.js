import heroBurgerImg from '../assets/images/dd-hero-burger.jpg';
import happyCustomerImg from '../assets/images/dd-happy-customer.jpg';
import catPizzaBoardImg from '../assets/images/dd-cat-pizza-board.jpg';
import promoBurgerExplodedImg from '../assets/images/dd-promo-burger-exploded.jpg';

import burrataFigImg from '../assets/images/dish-burrata-fig.jpg';
import saffronPastaImg from '../assets/images/dish-saffron-pasta.jpg';
import scallopsImg from '../assets/images/dish-scallops.jpg';
import shortRibImg from '../assets/images/dish-short-rib.jpg';
import tiramisuTartImg from '../assets/images/dish-tiramisu-tart.jpg';
import truffleRisottoImg from '../assets/images/dish-truffle-risotto.jpg';
import heroFeastImg from '../assets/images/hero-feast.jpg';
import offerTastingImg from '../assets/images/offer-tasting.jpg';
import aboutAtelierImg from '../assets/images/about-atelier.jpg';

export const BRAND = {
  name: 'DelishDrop',
  tagline: 'Fresh Fast Food & Artisanal Cravings Delivered Fast',
  email: 'hello@delishdrop.com',
  phone: '+1 (415) 790-3340',
  address: '214 Market Street, Suite 4B, San Francisco, CA 94105',
  hours: [
    { label: 'Mon – Thu', time: '10:00 AM – 11:30 PM' },
    { label: 'Fri – Sun', time: '10:00 AM – 1:00 AM' },
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Menu & Flavors', to: '/menu' },
  { label: 'Offers', to: '/offers' },
  { label: 'Reviews', to: '/reviews' },
];

export const HERO_CONTENT = {
  headlineHighlight: 'Delicious',
  headlineLine2: 'Fast Food',
  headlineLine3: 'Today',
  description:
    "Our mission is to connect food lovers with their favorite cuisines. Whether you're craving a quick bite or culinary adventures, we're here to inspire your next meal.",
  ctaLabel: 'Get Started',
  quote: "The Best Burger I've Had in Ages! Super Fast Delivery Too.",
  customerCount: '1,500+ Happy Customers',
  rating: '4.8',
  heroImage: heroBurgerImg,
  portraitImage: happyCustomerImg,
};

export const PROMO_BANNERS = {
  topLeft: {
    eyebrow: 'Irresistibly Tasty Meals',
    headline: 'MADE FRESH • SERVED HOT',
    discountLabel: 'Up to',
    discountValue: '40%',
    ctaLabel: 'Order Now',
    image: shortRibImg,
    filter: 'Fried & Crispy',
  },
  bottomLeft: {
    eyebrow: 'SUPER',
    headline: 'DELICIOUS PIZZA',
    discountLabel: 'Up to',
    discountValue: '50%',
    ctaLabel: 'Order Now',
    image: catPizzaBoardImg,
    filter: 'Pizza Paradise',
  },
  tallRight: {
    headline: 'LOADED BEEF BURGERS',
    discountLabel: 'Up to',
    discountValue: '30%',
    badge1: 'LIMITED TIME OFFER',
    badge2: 'SPECIAL DISCOUNT',
    ctaLabel: 'Order Now',
    image: promoBurgerExplodedImg,
    filter: 'Burgers & Fries',
  },
};

export const TOP_PICKS = [
  {
    id: 'pick-salad',
    name: 'Fresh Garden Salad',
    subtitle: 'Healthy Bites',
    category: 'Healthy Bites',
    meta: '18 min | 450 Cal',
    price: 12.75,
    rating: 4.8,
    image: burrataFigImg,
    description:
      'Crisp farm greens, roasted figs, heirloom tomatoes, creamy burrata, and toasted hazelnuts.',
  },
  {
    id: 'pick-margherita',
    name: 'Margherita Pizza (12")',
    subtitle: 'Italian Classics',
    category: 'Pizza Paradise',
    meta: '30 min | 980 Cal',
    price: 30.0,
    rating: 4.5,
    image: catPizzaBoardImg,
    description:
      'Stone-baked artisanal crust topped with crushed San Marzano tomatoes, fresh mozzarella, and sweet basil.',
  },
  {
    id: 'pick-chocolate',
    name: 'Triple Chocolate Treat',
    subtitle: 'Desserts & Treats',
    category: 'Desserts & Treats',
    meta: '10 min | 620 Cal',
    price: 5.5,
    rating: 4.8,
    image: tiramisuTartImg,
    description:
      'Rich layered dark cacao mille-feuille with velvety mascarpone cream and espresso cocoa dust.',
  },
  {
    id: 'pick-burger',
    name: 'Signature Loaded Burger',
    subtitle: 'Burgers & Fries',
    category: 'Burgers & Fries',
    meta: '14 min | 780 Cal',
    price: 14.5,
    rating: 4.9,
    image: heroBurgerImg,
    description:
      'Double seared prime patty, crispy smoky bacon, aged cheddar, crisp lettuce, and signature herb sauce.',
  },
  {
    id: 'pick-pasta',
    name: 'Creamy Saffron Tagliatelle',
    subtitle: 'Artisan Pasta',
    category: 'Artisan Pasta',
    meta: '20 min | 690 Cal',
    price: 18.5,
    rating: 4.7,
    image: saffronPastaImg,
    description:
      'Hand-rolled golden saffron ribbons tossed in brown butter, crispy sage, and aged Parmigiano.',
  },
  {
    id: 'pick-scallops',
    name: 'Golden Seared Bowls',
    subtitle: 'Healthy Bites',
    category: 'Healthy Bites',
    meta: '22 min | 540 Cal',
    price: 21.0,
    rating: 4.8,
    image: scallopsImg,
    description:
      'Pan-seared coastal medallions served over saffron herb emulsion and crisp roasted shallots.',
  },
];

export const CUISINE_CATEGORIES = [
  {
    id: 'cat-burgers',
    name: 'Burgers & Fries',
    count: '34+ Items',
    image: heroBurgerImg,
    positionClass: 'cat-node--top',
  },
  {
    id: 'cat-pizza',
    name: 'Pizza Paradise',
    count: '22+ Items',
    image: catPizzaBoardImg,
    positionClass: 'cat-node--left',
  },
  {
    id: 'cat-crispy',
    name: 'Fried & Crispy',
    count: '27+ Items',
    image: shortRibImg,
    positionClass: 'cat-node--right',
  },
  {
    id: 'cat-wraps',
    name: 'Sandwiches & Wraps',
    count: '18+ Items',
    image: burrataFigImg,
    positionClass: 'cat-node--bottom-left',
  },
  {
    id: 'cat-desserts',
    name: 'Desserts & Treats',
    count: '16+ Items',
    image: tiramisuTartImg,
    positionClass: 'cat-node--bottom-right',
  },
];

export const CATEGORY_CENTER_IMAGE = catPizzaBoardImg;

export const FLASH_DEALS = {
  featured: {
    id: 'deal-bbq-pizza',
    name: 'Spicy Chicken BBQ Pizza',
    category: 'Pizza Paradise',
    discount: '50% OFF',
    price: 7.99,
    oldPrice: 15.99,
    rating: 4.7,
    secondsLeft: 1965, // 00:32:45
    description:
      'A Fiery Favorite! Tender BBQ Chicken, Crispy Jalapeños, Roasted Tomatoes, And A Hint Of Heat.',
    image: catPizzaBoardImg,
  },
  sideDeals: [
    {
      id: 'deal-chicken-burger',
      name: 'Signature Chicken Burger',
      category: 'Burgers & Fries',
      discount: '74% OFF',
      price: 4.99,
      oldPrice: 18.99,
      rating: 4.6,
      secondsLeft: 6322, // 01:45:22
      image: heroBurgerImg,
    },
    {
      id: 'deal-garden-salad',
      name: 'Fresh Garden Salad',
      category: 'Healthy Bites',
      discount: '77% OFF',
      price: 2.5,
      oldPrice: 10.99,
      rating: 4.8,
      secondsLeft: 14713, // 04:05:13
      image: burrataFigImg,
    },
    {
      id: 'deal-mushroom-pasta',
      name: 'Creamy Mushroom Pasta',
      category: 'Artisan Pasta',
      discount: '70% OFF',
      price: 6.25,
      oldPrice: 21.0,
      rating: 4.7,
      secondsLeft: 8320, // 02:18:40
      image: truffleRisottoImg,
    },
    {
      id: 'deal-veggie-burger',
      name: 'Gourmet Veggie Burger',
      category: 'Burgers & Fries',
      discount: '80% OFF',
      price: 4.0,
      oldPrice: 19.99,
      rating: 4.5,
      secondsLeft: 12058, // 03:20:58
      image: promoBurgerExplodedImg,
    },
  ],
};

export const EXTRA_OFFERS_DEAL = {
  id: 'deal-triple-chocolate',
  name: 'Triple Chocolate Treat',
  category: 'Desserts & Treats',
  discount: '45% OFF',
  price: 5.99,
  oldPrice: 10.99,
  rating: 4.9,
  image: tiramisuTartImg,
};

export const MENU_FILTER_CATEGORIES = [
  'All',
  'Burgers & Fries',
  'Pizza Paradise',
  'Healthy Bites',
  'Artisan Pasta',
  'Fried & Crispy',
  'Sandwiches & Wraps',
  'Desserts & Treats',
];

export const FULL_MENU_ITEMS = [
  ...TOP_PICKS,
  {
    id: 'menu-exploded-beef',
    name: 'Double Cheddar Smash Burger',
    subtitle: 'Burgers & Fries',
    category: 'Burgers & Fries',
    meta: '15 min | 840 Cal',
    price: 16.25,
    rating: 4.8,
    image: promoBurgerExplodedImg,
    description:
      'Flame-seared double beef patties stacked with melted cheddar, crisp pickles, tomatoes, and brioche.',
  },
  {
    id: 'menu-feast-box',
    name: 'DelishDrop Weekend Feast Box',
    subtitle: 'Burgers & Fries',
    category: 'Burgers & Fries',
    meta: '25 min | 1450 Cal',
    price: 28.5,
    rating: 4.9,
    image: heroFeastImg,
    description:
      'Two signature burgers, crispy seasoned fries, house sourdough, and signature dipping sauces.',
  },
  {
    id: 'menu-bbq-pizza',
    name: 'Spicy Chicken BBQ Pizza',
    subtitle: 'Wood-Fired Special',
    category: 'Pizza Paradise',
    meta: '25 min | 890 Cal',
    price: 15.99,
    rating: 4.7,
    image: offerTastingImg,
    description:
      'Smoky pulled BBQ chicken, pickled jalapeños, red onions, and melted mozzarella on crisp dough.',
  },
  {
    id: 'menu-rustic-herb-pizza',
    name: 'Truffle & Herb Hearth Pizza',
    subtitle: 'Pizza Paradise',
    category: 'Pizza Paradise',
    meta: '24 min | 920 Cal',
    price: 22.5,
    rating: 4.8,
    image: heroFeastImg,
    description:
      'Blistered sourdough crust layered with roasted garlic cream, wild herbs, and aged mozzarella.',
  },
  {
    id: 'menu-mediterranean-bowl',
    name: 'Roasted Harvest Grain Bowl',
    subtitle: 'Healthy Bites',
    category: 'Healthy Bites',
    meta: '16 min | 480 Cal',
    price: 14.25,
    rating: 4.7,
    image: truffleRisottoImg,
    description:
      'Warm ancient grains tossed with wild forest mushrooms, charred greens, and herb olive oil.',
  },
  {
    id: 'menu-mushroom-risotto',
    name: 'Creamy Mushroom Pasta Bowl',
    subtitle: 'Chef Special',
    category: 'Artisan Pasta',
    meta: '20 min | 670 Cal',
    price: 16.5,
    rating: 4.8,
    image: truffleRisottoImg,
    description:
      'Velvety wild porcini & black truffle cream tossed with aged Parmigiano and fresh thyme.',
  },
  {
    id: 'menu-chestnut-agnolotti',
    name: 'Hand-Folded Herb Agnolotti',
    subtitle: 'Artisan Pasta',
    category: 'Artisan Pasta',
    meta: '22 min | 640 Cal',
    price: 19.25,
    rating: 4.9,
    image: aboutAtelierImg,
    description:
      'Delicate handmade pasta parcels finished with roasted garlic butter, microherbs, and pan jus.',
  },
  {
    id: 'menu-short-rib-crispy',
    name: 'Glazed BBQ Bites & Slaw',
    subtitle: 'Fried & Crispy',
    category: 'Fried & Crispy',
    meta: '16 min | 610 Cal',
    price: 14.99,
    rating: 4.7,
    image: shortRibImg,
    description:
      'Crispy-glazed tender medallions paired with golden root purée and charred seasonal veggies.',
  },
  {
    id: 'menu-crispy-tenders',
    name: 'Crispy Golden Crunch Combo',
    subtitle: 'Fried & Crispy',
    category: 'Fried & Crispy',
    meta: '14 min | 710 Cal',
    price: 13.5,
    rating: 4.8,
    image: promoBurgerExplodedImg,
    description:
      'Buttermilk-brined crispy bites tossed in smoked paprika spice with smoky house dipping sauce.',
  },
  {
    id: 'menu-garlic-bites',
    name: 'Pan-Crisped Herb Medallions',
    subtitle: 'Fried & Crispy',
    category: 'Fried & Crispy',
    meta: '18 min | 560 Cal',
    price: 17.5,
    rating: 4.6,
    image: scallopsImg,
    description:
      'Golden-seared crispy bites drizzled with saffron chili oil and toasted garlic crumbs.',
  },
  {
    id: 'menu-artisan-sub',
    name: 'Herb Grilled Club Sandwich',
    subtitle: 'Sandwiches & Wraps',
    category: 'Sandwiches & Wraps',
    meta: '12 min | 530 Cal',
    price: 11.9,
    rating: 4.6,
    image: offerTastingImg,
    description:
      'Toasted country sourdough layered with herb-roasted greens, melted cheese, and garlic aioli.',
  },
  {
    id: 'menu-burrata-tartine',
    name: 'Creamy Burrata & Fig Melt',
    subtitle: 'Sandwiches & Wraps',
    category: 'Sandwiches & Wraps',
    meta: '10 min | 510 Cal',
    price: 13.25,
    rating: 4.8,
    image: burrataFigImg,
    description:
      'Grilled artisan bread stacked with creamy burrata, roasted black figs, hazelnuts, and honey.',
  },
  {
    id: 'menu-loaded-sub-wrap',
    name: 'Signature Cafe Deli Sub',
    subtitle: 'Sandwiches & Wraps',
    category: 'Sandwiches & Wraps',
    meta: '11 min | 590 Cal',
    price: 12.75,
    rating: 4.9,
    image: happyCustomerImg,
    description:
      'Freshly baked seed roll stuffed with crisp lettuce, ripe tomatoes, melted cheddar, and herb mayo.',
  },
  {
    id: 'menu-fig-tart',
    name: 'Honey Fig & Almond Pastry',
    subtitle: 'Desserts & Treats',
    category: 'Desserts & Treats',
    meta: '10 min | 410 Cal',
    price: 7.5,
    rating: 4.8,
    image: aboutAtelierImg,
    description:
      'Warm flaky pastry finished with caramelized orchard figs, whipped cream, and honey drizzle.',
  },
  {
    id: 'menu-honey-berry-tart',
    name: 'Caramelized Fig & Cream Tart',
    subtitle: 'Desserts & Treats',
    category: 'Desserts & Treats',
    meta: '12 min | 440 Cal',
    price: 8.25,
    rating: 4.7,
    image: burrataFigImg,
    description:
      'Toasted almond crust crowned with whipped sweet cream, roasted figs, and wildflower honey.',
  },
];

export const COUPON_CODES = [
  {
    code: 'DELISH40',
    title: '40% Off Crispy Combos',
    desc: 'Valid on all Fried & Crispy meals and glazed chicken boxes over $20.',
    expiry: 'Valid this week',
    tone: 'yellow',
  },
  {
    code: 'PIZZA50',
    title: '50% Off Second 12" Pizza',
    desc: 'Order any Margherita or Spicy BBQ Pizza and get the second half off.',
    expiry: 'Weekend Special',
    tone: 'green',
  },
  {
    code: 'BURGER30',
    title: '30% Off Loaded Beef Burgers',
    desc: 'Instant 30% discount on all Signature & Double Loaded Burgers.',
    expiry: 'Limited Flash Offer',
    tone: 'orange',
  },
];

export const ABOUT_STORY = {
  heroImage: heroFeastImg,
  atelierImage: aboutAtelierImg,
  portraitImage: happyCustomerImg,
  stats: [
    { value: '1,500+', label: 'Happy Daily Customers' },
    { value: '4.8 ★', label: 'Average Guest Rating' },
    { value: '18 min', label: 'Average Kitchen-to-Door' },
    { value: '120+', label: 'Fresh Menu Varieties' },
  ],
  pillars: [
    {
      title: 'Farm-Fresh Ingredients',
      desc: 'Crisp greens, heirloom tomatoes, and herbs delivered every morning from trusted local growers.',
    },
    {
      title: 'Zero Shortcuts Kitchen',
      desc: 'Every burger patty is seared to order, pizza dough is fermented 24 hours, and sauces are house-blended.',
    },
    {
      title: 'Lightning Hot Delivery',
      desc: 'Thermal-sealed eco packaging ensures crispy fries stay crunchy and wood-fired pizzas arrive piping hot.',
    },
    {
      title: 'Chef-Crafted Flavors',
      desc: 'Bold spices, balanced seasoning, and crowd-favorite recipes tuned for everyday indulgence.',
    },
  ],
};

export const REVIEWS_DATA = [
  {
    id: 'rev-1',
    name: 'Maya Lin',
    role: 'Verified Burger Lover',
    rating: 5,
    dish: 'Signature Loaded Burger',
    date: '2 days ago',
    quote:
      "The best burger I've had in ages! Crispy bacon, juicy patty, and super fast delivery too—arrived piping hot in 16 minutes.",
  },
  {
    id: 'rev-2',
    name: 'Liam Carter',
    role: 'Pizza Enthusiast',
    rating: 5,
    dish: 'Spicy Chicken BBQ Pizza',
    date: '5 days ago',
    quote:
      'Snagged the 50% flash deal on the Spicy Chicken BBQ Pizza and now I order it every Friday. Crust is blistered perfection.',
  },
  {
    id: 'rev-3',
    name: 'Aria Patel',
    role: 'Daily Lunch Regular',
    rating: 5,
    dish: 'Fresh Garden Salad',
    date: '1 week ago',
    quote:
      'Finally a fast-food brand that treats salads and healthy bowls with the same care as their burgers. Fresh, crisp, and vibrant!',
  },
  {
    id: 'rev-4',
    name: 'Noah Brooks',
    role: 'Dessert Fanatic',
    rating: 5,
    dish: 'Triple Chocolate Treat',
    date: '1 week ago',
    quote:
      'The Triple Chocolate Treat for $5.50 is unbeatable. Rich dark chocolate layers without being overly sweet.',
  },
  {
    id: 'rev-5',
    name: 'Chloe Bennett',
    role: 'Food Blogger',
    rating: 4.8,
    dish: 'Creamy Saffron Tagliatelle',
    date: '2 weeks ago',
    quote:
      'DelishDrop bridges the gap between gourmet restaurant quality and quick weeknight convenience.',
  },
  {
    id: 'rev-6',
    name: 'Ethan Rivera',
    role: 'Weekend Host',
    rating: 5,
    dish: 'DelishDrop Weekend Feast Box',
    date: '3 weeks ago',
    quote:
      'Ordered the Weekend Feast Box for game night—everything stayed warm and crispy, and the promo code worked right in the cart!',
  },
];

export const INITIAL_CART_ITEMS = [
  {
    id: 'pick-burger',
    name: 'Signature Loaded Burger',
    price: 14.5,
    image: heroBurgerImg,
    category: 'Burgers & Fries',
    quantity: 1,
  },
  {
    id: 'deal-bbq-pizza',
    name: 'Spicy Chicken BBQ Pizza',
    price: 7.99,
    image: catPizzaBoardImg,
    category: 'Pizza Paradise',
    quantity: 1,
  },
];
