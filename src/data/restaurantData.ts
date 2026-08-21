import { MenuItem, ReviewItem, GalleryPhoto } from '../types';

export const RESTAURANT_INFO = {
  name: 'ANAGHA RESTAURANTS',
  tagline: 'Refined Dining & Royal Flavours in Dumka',
  shortLocation: 'Near S K M University Main Gate, Dighi, Dumka, Jharkhand',
  fullAddress: 'S K M UNIVERSITY, Near Main Gate, Dighi, Dumka, Jharkhand 814110',
  phone: '09296313293',
  formattedPhone: '+91 92963 13293',
  whatsappNumber: '919296313293',
  rating: 4.9,
  totalReviewsCount: '27+',
  priceRange: '₹99 – ₹600',
  googleMapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=ANAGHA+RESTAURANTS+Dighi+Dumka+Jharkhand',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=SKM+University+Main+Gate+Dighi+Dumka+Jharkhand&t=&z=15&ie=UTF8&iwloc=&output=embed',
  hours: [
    { day: 'Monday', open: '11:00 AM', close: '10:00 PM' },
    { day: 'Tuesday', open: '11:00 AM', close: '10:00 PM' },
    { day: 'Wednesday', open: '11:00 AM', close: '10:00 PM' },
    { day: 'Thursday', open: '11:00 AM', close: '10:00 PM' },
    { day: 'Friday', open: '11:00 AM', close: '10:30 PM' },
    { day: 'Saturday', open: '11:00 AM', close: '10:30 PM' },
    { day: 'Sunday', open: '11:00 AM', close: '10:30 PM' },
  ],
  features: [
    { label: 'Fully Air-Conditioned', desc: 'Pleasant and comfortable interior dining' },
    { label: 'Family & Student Cabins', desc: 'Special seating for groups, families & study mates' },
    { label: '100% Quality & Hygiene', desc: 'Fresh local ingredients, hygienic modern kitchen' },
    { label: 'Event & Party Hosting', desc: 'Birthdays, anniversaries, student farewells & meetings' },
  ]
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Items', icon: 'Sparkles' },
  { id: 'starters', label: 'Starters & Tandoor', icon: 'Flame' },
  { id: 'mains', label: 'Royal Main Course', icon: 'Utensils' },
  { id: 'biryani', label: 'Dum Biryani & Rice', icon: 'Crown' },
  { id: 'breads', label: 'Indian Breads', icon: 'Layers' },
  { id: 'chinese', label: 'Chinese & Fast Food', icon: 'Soup' },
  { id: 'combos', label: 'Family & Student Meals', icon: 'Users' },
  { id: 'beverages', label: 'Beverages & Mocktails', icon: 'Coffee' },
  { id: 'desserts', label: 'Desserts & Sweets', icon: 'IceCream' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters & Tandoor
  {
    id: 'starter-1',
    name: 'Anagha Special Paneer Tikka',
    hindiName: 'अनघा स्पेशल पनीर टिक्का',
    description: 'Cottage cheese cubes marinated in royal saffron curd and tandoori spices, char-grilled to perfection.',
    price: 189,
    category: 'starters',
    dietary: 'veg',
    isChefSpecial: true,
    isBestseller: true,
    spiceLevel: 'medium',
    portionSize: '6 pcs • Serves 2',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=700&q=80',
    tags: ['Tandoor', 'Tikka', 'House Special']
  },
  {
    id: 'starter-2',
    name: 'Murgh Malai Tikka',
    hindiName: 'मुर्ग मलाई टिक्का',
    description: 'Tender boneless chicken steeped in rich cream, cashew paste, cardamom, and roasted in clay oven.',
    price: 249,
    category: 'starters',
    dietary: 'non-veg',
    isBestseller: true,
    spiceLevel: 'mild',
    portionSize: '6 pcs • Serves 2',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
    tags: ['Tandoori Chicken', 'Mughlai', 'Rich']
  },
  {
    id: 'starter-3',
    name: 'Tandoori Chicken (Full / Half)',
    hindiName: 'तंदूरी चिकन',
    description: 'Classic bone-in whole chicken marinated in Kashmiri red chili, hung curd, and stone-ground spices.',
    price: 299,
    category: 'starters',
    dietary: 'non-veg',
    isBestseller: true,
    spiceLevel: 'hot',
    portionSize: 'Serves 2-3',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80',
    tags: ['Signature', 'Clay Oven']
  },
  {
    id: 'starter-4',
    name: 'Crispy Corn Salt & Pepper',
    hindiName: 'क्रिस्पी कॉर्न साल्ट एंड पेपर',
    description: 'Golden fried sweet corn tossed with spring onions, bell peppers, cracked black pepper, and coriander.',
    price: 149,
    category: 'starters',
    dietary: 'veg',
    spiceLevel: 'mild',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=700&q=80',
    tags: ['Crunchy', 'Student Fav']
  },
  {
    id: 'starter-5',
    name: 'Dahi Ke Kebab',
    hindiName: 'दही के कबाब',
    description: 'Silky hung yogurt patties scented with roasted cumin, mint, and cardamom with a golden crust.',
    price: 169,
    category: 'starters',
    dietary: 'veg',
    isChefSpecial: true,
    spiceLevel: 'mild',
    portionSize: '5 pcs',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
    tags: ['Melt In Mouth', 'Vegetarian']
  },
  {
    id: 'starter-6',
    name: 'Chicken Seekh Kebab',
    hindiName: 'चिकन सीख कबाब',
    description: 'Juicy spiced minced chicken skewered and roasted on flaming charcoals, served with mint chutney.',
    price: 239,
    category: 'starters',
    dietary: 'non-veg',
    spiceLevel: 'medium',
    portionSize: '4 skewers',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80',
    tags: ['Kebabs', 'Smoky']
  },

  // Royal Main Course
  {
    id: 'main-1',
    name: 'Butter Chicken (Murgh Makhani)',
    hindiName: 'बटर चिकन मखमली',
    description: 'Tandoor-roasted chicken simmered in a velvety tomato, butter, and cashew gravy infused with kasuri methi.',
    price: 279,
    category: 'mains',
    dietary: 'non-veg',
    isBestseller: true,
    isChefSpecial: true,
    spiceLevel: 'mild',
    portionSize: '4 pcs • Serves 2',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
    tags: ['Signature Gravy', 'Must Try']
  },
  {
    id: 'main-2',
    name: 'Paneer Butter Masala',
    hindiName: 'पनीर बटर मसाला',
    description: 'Fresh malai paneer cooked in a rich, buttery tomato sauce finished with fresh cream and aromatic spices.',
    price: 229,
    category: 'mains',
    dietary: 'veg',
    isBestseller: true,
    spiceLevel: 'mild',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
    tags: ['Royal Veg', 'North Indian']
  },
  {
    id: 'main-3',
    name: 'Kadhai Chicken Dumka Style',
    hindiName: 'कड़ाही चिकन दुमका स्टाइल',
    description: 'Chicken tossed with freshly pounded coriander seeds, dry red chillies, crunchy capsicum, and sliced onions.',
    price: 269,
    category: 'mains',
    dietary: 'non-veg',
    spiceLevel: 'hot',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=700&q=80',
    tags: ['Spicy', 'Kadhai Special']
  },
  {
    id: 'main-4',
    name: 'Dal Makhani Bukhara',
    hindiName: 'दाल मखनी बुखारा',
    description: 'Slow-cooked whole black lentils and kidney beans simmered overnight over charcoal embers with pure ghee and cream.',
    price: 189,
    category: 'mains',
    dietary: 'veg',
    isChefSpecial: true,
    isBestseller: true,
    spiceLevel: 'mild',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    tags: ['Overnight Cooked', 'Comfort Food']
  },
  {
    id: 'main-5',
    name: 'Mutton Rogan Josh',
    hindiName: 'मटन रोगन जोश',
    description: 'Tender mutton cooked in authentic Kashmiri spices, rattan jot herb, aromatic fennel, and warm brown onion gravy.',
    price: 349,
    category: 'mains',
    dietary: 'non-veg',
    isChefSpecial: true,
    spiceLevel: 'medium',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1545247181-516773ca838b?auto=format&fit=crop&w=700&q=80',
    tags: ['Heritage Recipe', 'Royal Meat']
  },
  {
    id: 'main-6',
    name: 'Kadhai Paneer',
    hindiName: 'कड़ाही पनीर',
    description: 'Cottage cheese chunks braised in a robust wok-tossed bell pepper and onion gravy with freshly roasted spices.',
    price: 219,
    category: 'mains',
    dietary: 'veg',
    spiceLevel: 'medium',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80',
    tags: ['North Indian', 'Wok Tossed']
  },

  // Dum Biryani & Rice
  {
    id: 'biryani-1',
    name: 'Anagha Shahi Chicken Dum Biryani',
    hindiName: 'शाही चिकन दम बिरयानी',
    description: 'Aged basmati rice layered with succulent chicken pieces, saffron milk, fried onions (birista), and sealed under slow dum.',
    price: 249,
    category: 'biryani',
    dietary: 'non-veg',
    isBestseller: true,
    isChefSpecial: true,
    spiceLevel: 'medium',
    portionSize: 'Served with Mirchi Ka Salan & Raita',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
    tags: ['Dum Pukht', 'Customer Favourite']
  },
  {
    id: 'biryani-2',
    name: 'Hyderabadi Veg Dum Biryani',
    hindiName: 'वेजिटेबल दम बिरयानी',
    description: 'Fragrant basmati rice layered with garden fresh vegetables, paneer cubes, mint, saffron, and roasted whole spices.',
    price: 199,
    category: 'biryani',
    dietary: 'veg',
    isBestseller: true,
    spiceLevel: 'medium',
    portionSize: 'Served with Burani Raita',
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=700&q=80',
    tags: ['Aromatic', 'Vegetarian']
  },
  {
    id: 'biryani-3',
    name: 'Royal Mutton Dum Biryani',
    hindiName: 'रॉयल मटन दम बिरयानी',
    description: 'Slow-cooked juicy baby goat pieces infused with rose water, kewra, saffron, and long-grain basmati rice.',
    price: 349,
    category: 'biryani',
    dietary: 'non-veg',
    isChefSpecial: true,
    spiceLevel: 'medium',
    portionSize: 'Serves 1-2 • Includes Raita',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80',
    tags: ['Weekend Special', 'Royal Feast']
  },
  {
    id: 'biryani-4',
    name: 'Jeera Rice / Peas Pulao',
    hindiName: 'जीरा राइस / मटर पुलाव',
    description: 'Steamed basmati rice tempered with roasted cumin seeds and fresh desi ghee.',
    price: 119,
    category: 'biryani',
    dietary: 'veg',
    spiceLevel: 'mild',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80',
    tags: ['Rice', 'Desi Ghee']
  },

  // Indian Breads
  {
    id: 'bread-1',
    name: 'Butter Garlic Naan',
    hindiName: 'बटर गार्लिक नान',
    description: 'Hand-stretched refined wheat bread topped with minced garlic, fresh coriander, and melted butter.',
    price: 49,
    category: 'breads',
    dietary: 'veg',
    isBestseller: true,
    spiceLevel: 'mild',
    portionSize: '1 pc',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80',
    tags: ['Tandoor Bread', 'Bestseller']
  },
  {
    id: 'bread-2',
    name: 'Cheese Chilli Naan',
    hindiName: 'चीज चिली नान',
    description: 'Soft tandoori naan stuffed with melted mozzarella cheese and finely chopped green chillies.',
    price: 79,
    category: 'breads',
    dietary: 'veg',
    isChefSpecial: true,
    spiceLevel: 'medium',
    portionSize: '1 pc',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80',
    tags: ['Cheese Stuffed', 'Chef Special']
  },
  {
    id: 'bread-3',
    name: 'Butter Tandoori Roti (Basket of 4)',
    hindiName: 'बटर तंदूरी रोटी',
    description: 'Crisp whole wheat flour flatbread cooked in clay tandoor and brushed with homemade butter.',
    price: 59,
    category: 'breads',
    dietary: 'veg',
    spiceLevel: 'mild',
    portionSize: '4 pcs',
    image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=700&q=80',
    tags: ['Whole Wheat', 'Healthy']
  },

  // Chinese & Fast Food
  {
    id: 'chinese-1',
    name: 'Chilli Chicken Dry / Gravy',
    hindiName: 'चिली चिकन',
    description: 'Crispy diced chicken wok-tossed with green chillies, garlic, dark soy sauce, and crunchy scallions.',
    price: 219,
    category: 'chinese',
    dietary: 'non-veg',
    isBestseller: true,
    spiceLevel: 'hot',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=700&q=80',
    tags: ['Indo-Chinese', 'Hot & Spicy']
  },
  {
    id: 'chinese-2',
    name: 'Veg Hakka Noodles & Manchurian Combo',
    hindiName: 'वेज हक्का नूडल्स मंचूरियन',
    description: 'Wok-tossed noodles with shredded vegetables served with vegetable dumplings in savoury garlic sauce.',
    price: 179,
    category: 'chinese',
    dietary: 'veg',
    isBestseller: true,
    spiceLevel: 'medium',
    portionSize: 'Serves 1-2',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80',
    tags: ['Student Favorite', 'Combo Bowl']
  },
  {
    id: 'chinese-3',
    name: 'Crispy Honey Chilli Potatoes',
    hindiName: 'हनी चिली पोटैटो',
    description: 'Fried crisp potato fingers tossed in a sweet and spicy honey-sesame glaze with fresh capsicum.',
    price: 139,
    category: 'chinese',
    dietary: 'veg',
    spiceLevel: 'mild',
    portionSize: 'Serves 2',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80',
    tags: ['Sweet & Spicy', 'Snack']
  },

  // Combos & Thalis
  {
    id: 'combo-1',
    name: 'Anagha Grand Family Feast',
    hindiName: 'अनघा ग्रांड फैमिली दावत',
    description: 'Includes Butter Chicken (or Kadhai Paneer), Dal Makhani, Chicken Tikka (4 pcs), Chicken Dum Biryani, 4 Butter Naan, Raita, Salad & Gulab Jamun (4 pcs).',
    price: 499,
    category: 'combos',
    dietary: 'non-veg',
    isBestseller: true,
    isChefSpecial: true,
    portionSize: 'Perfect for 3-4 People',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80',
    tags: ['Best Value', 'Feast for 4']
  },
  {
    id: 'combo-2',
    name: 'SKMU Student Special Thali',
    hindiName: 'एस के एम यूनिवर्सिटी स्टूडेंट थाली',
    description: 'Paneer dish of the day, Yellow Dal Tadka, Seasonal Sabzi, Steamed Rice, 3 Butter Tandoori Rotis, Salad, Papad & Gulab Jamun.',
    price: 149,
    category: 'combos',
    dietary: 'veg',
    isBestseller: true,
    portionSize: 'Full Unlimited Meal for 1',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
    tags: ['University Special', 'Pocket Friendly']
  },

  // Beverages & Mocktails
  {
    id: 'bev-1',
    name: 'Royal Kesariya Lassi (Kulhad)',
    hindiName: 'रॉयल केसरिया लस्सी कुल्हड़',
    description: 'Thick churned sweet yogurt topped with saffron strands, crushed pistachios, almonds, and rich malai.',
    price: 89,
    category: 'beverages',
    dietary: 'veg',
    isChefSpecial: true,
    portionSize: '350 ml in clay kulhad',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80',
    tags: ['Kulhad Lassi', 'Refreshing']
  },
  {
    id: 'bev-2',
    name: 'Blue Lagoon Mocktail',
    hindiName: 'ब्लू लैगून मॉकटेल',
    description: 'Citrusy blue curaçao syrup shaken with lemon juice, fresh mint, and sparkling soda over crushed ice.',
    price: 109,
    category: 'beverages',
    dietary: 'veg',
    portionSize: '300 ml Glass',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80',
    tags: ['Cooler', 'Chilled']
  },
  {
    id: 'bev-3',
    name: 'Cold Coffee with Ice Cream',
    hindiName: 'कोल्ड कॉफी विथ आइसक्रीम',
    description: 'Creamy blended espresso coffee topped with rich vanilla bean ice cream and chocolate drizzle.',
    price: 99,
    category: 'beverages',
    dietary: 'veg',
    portionSize: '350 ml',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80',
    tags: ['Thick Shake', 'Cafe Style']
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Hot Gulab Jamun with Rabri (2 pcs)',
    hindiName: 'गर्म गुलाब जामुन विथ रबड़ी',
    description: 'Warm, soft mawa dumplings steeped in cardamom-rose sugar syrup, served over thick creamy Lucknowi rabri.',
    price: 99,
    category: 'desserts',
    dietary: 'veg',
    isChefSpecial: true,
    isBestseller: true,
    portionSize: '2 pcs with rabri',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80',
    tags: ['Sweet Tooth', 'Signature Dessert']
  },
  {
    id: 'dessert-2',
    name: 'Matka Sizzling Brownie with Ice Cream',
    hindiName: 'सिज़लिंग ब्राउनी विथ वैनिला आइसक्रीम',
    description: 'Rich dark chocolate walnut brownie served on a hot sizzler plate with vanilla ice cream and molten fudge.',
    price: 149,
    category: 'desserts',
    dietary: 'veg',
    portionSize: 'Serves 1-2',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80',
    tags: ['Chocolate', 'Hot & Cold']
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Avishek Anand',
    role: 'Local Foodie & Dumka Resident',
    rating: 5,
    comment: 'Undoubtedly the best dining restaurant near SKM University! The Butter Chicken and Shahi Dum Biryani are rich, flavorful, and freshly prepared. The ambiance has a royal touch and the staff is extremely hospitable.',
    date: '2 days ago',
    dishRecommended: 'Anagha Shahi Dum Biryani & Garlic Naan',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Priya Sharma',
    role: 'Research Scholar, SKM University',
    rating: 5,
    comment: 'We celebrated our department farewell here. Beautiful interior, comfortable air conditioning, and top-tier service. The paneer tikka was so tender and the student thali is absolute value for money!',
    date: '1 week ago',
    dishRecommended: 'Anagha Special Paneer Tikka',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Rajesh Kumar Singh',
    role: 'Family Dining Guest',
    rating: 5,
    comment: 'Dumka needed a high-end yet affordable restaurant like Anagha. We ordered the Family Feast combo for 4 and every item exceeded our expectations. Cleanliness and presentation are 10/10.',
    date: '2 weeks ago',
    dishRecommended: 'Anagha Grand Family Feast',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Neha Kumari',
    role: 'Verified Google Reviewer',
    rating: 5,
    comment: 'The Dal Makhani Bukhara and Dahi Ke Kebab are phenomenal. Great seating arrangement for both families and private couples. Best place in Dighi, Dumka.',
    date: '3 weeks ago',
    dishRecommended: 'Dal Makhani & Cheese Chilli Naan',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Alok Soren',
    role: 'S K M U Student',
    rating: 5,
    comment: 'Quick service, delicious Chinese food, and chilled mocktails. Just a 2-minute walk from the University gate. Highly recommended for hangout with friends!',
    date: '1 month ago',
    dishRecommended: 'Crispy Corn & Blue Lagoon',
    verified: true
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-1',
    title: 'Royal Dining Ambiance',
    category: 'ambiance',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'Warm golden lighting and elegant seating designed for comfort and conversations.'
  },
  {
    id: 'g-2',
    title: 'Clay Oven Tandoori Delights',
    category: 'food',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
    description: 'Traditional charcoal tandoor roasting fresh kebabs and buttery naans.'
  },
  {
    id: 'g-3',
    title: 'Chef Curated Fine Dining Plating',
    category: 'food',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
    description: 'Every plate is crafted with authentic whole spices and artistic finesse.'
  },
  {
    id: 'g-4',
    title: 'Shahi Dum Biryani Feast',
    category: 'food',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    description: 'Aromatic long-grain basmati layered with saffron and tender meat.'
  },
  {
    id: 'g-5',
    title: 'Family & Group Celebrations',
    category: 'celebration',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    description: 'Dedicated spacious zones for birthday parties, anniversaries, and faculty meets.'
  },
  {
    id: 'g-6',
    title: 'Desserts & Artisan Mocktails',
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80',
    description: 'Decadent sweet endings and freshly shaken cooling beverages.'
  },
];
