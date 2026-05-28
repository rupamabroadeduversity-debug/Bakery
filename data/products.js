export const products = [
  // CROISSANTS
  {
    id: "croissant-classic",
    name: "Classic French Butter Croissant",
    slug: "classic-french-butter-croissant",
    category: "croissants",
    price: 4.50,
    description: "A golden, flaky masterpiece crafted with Normandy butter and stone-ground organic flour, boasting 81 micro-layers.",
    longDescription: "Our signature croissant is the epitome of French baking craft. Using a 72-hour slow fermentation process, Normandy butter is meticulously rolled into organic stone-ground flour to form 81 distinct micro-layers. The result is a deep mahogany, shatteringly crisp outer crust with a feather-light, airy, and custody interior.",
    ingredients: ["Normandy Butter", "Organic Flour", "Fleur de Sel", "Levain (Wild Yeast)", "Malted Barley"],
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Fresh Today", "Premium"],
    customizationOptions: ["Warm before delivery", "Do not warm"],
    calories: 280,
    bakeTime: "04:30 AM"
  },
  {
    id: "croissant-pistachio",
    name: "Sicilian Pistachio & Rose Croissant",
    slug: "sicilian-pistachio-rose-croissant",
    category: "croissants",
    price: 6.50,
    description: "Flaky layered croissant filled with premium Sicilian pistachio cream, kissed with organic rosewater syrup.",
    longDescription: "An artisanal creation combining rich Sicilian green pistachios and organic rosewater. Filled to order with dynamic pistachio cream, topped with cracked pistachios, powdered cardamom-sugar, and delicate organic rose petals.",
    ingredients: ["Normandy Butter", "Sicilian Pistachio Paste", "Rosewater", "Cracked Pistachio", "Organic Wheat Flour"],
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    tags: ["Premium", "Chef Special"],
    customizationOptions: ["Warm before delivery", "Do not warm"],
    calories: 380,
    bakeTime: "05:00 AM"
  },
  {
    id: "croissant-almond",
    name: "Artisan Almond Bostock Croissant",
    slug: "artisan-almond-bostock-croissant",
    category: "croissants",
    price: 5.75,
    description: "Twice-baked butter croissant saturated in orange blossom syrup and loaded with rich almond frangipane.",
    longDescription: "A legendary Parisian breakfast item. Our classic croissants are twice-baked, generously soaked in a delicate wild orange blossom honey syrup, layered inside and out with a premium almond frangipane paste, and topped with sliced toasted almonds.",
    ingredients: ["Normandy Butter", "Valencia Almonds", "Orange Blossom Syrup", "Rum Extract", "Sugar Cane"],
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Fresh Today"],
    customizationOptions: ["Extra toasted almonds", "Regular"],
    calories: 420,
    bakeTime: "05:15 AM"
  },

  // CAKES
  {
    id: "cake-valrhona",
    name: "Valrhona Chocolate Truffle Cake",
    slug: "valrhona-chocolate-truffle-cake",
    category: "cakes",
    price: 55.00,
    description: "An ultra-premium chocolate experience with layers of Valrhona dark chocolate ganache and espresso sponge.",
    longDescription: "Designed for true chocolate connoisseurs. Layers of single-origin Valrhona 70% dark chocolate silk ganache are paired with moist espresso-infused cacao sponge cake. Coated in a flawless mirror glaze and adorned with 24k edible gold leaf.",
    ingredients: ["Valrhona 70% Cacao", "Espresso Beans", "Grass-fed Cream", "Organic Cacao Powder", "Madagascar Vanilla"],
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Eggless Available", "Premium"],
    customizationOptions: ["Standard Style", "Eggless Variant", "Custom Text Overlay (+ $5.00)"],
    calories: 450,
    bakeTime: "06:00 AM"
  },
  {
    id: "cake-passionfruit",
    name: "Passionfruit & Coconut Cloud Cake",
    slug: "passionfruit-coconut-cloud-cake",
    category: "cakes",
    price: 48.00,
    description: "Light-as-air chiffon infused with fresh passionfruit curd, coconut meringue, and wild jasmine.",
    longDescription: "A refreshing tropical composition featuring ultra-light vanilla chiffon cake layered with fresh tart passionfruit nectar curd, roasted coconut flakes, and a whipped jasmine tea cream. Perfectly balanced between sweet and tang.",
    ingredients: ["Passionfruit Nectar", "Wild Jasmine Tea", "Young Coconut Flakes", "Organic Cane Sugar", "Egg Whites"],
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    tags: ["Premium", "New Item"],
    customizationOptions: ["Gluten-Free Sponge (+ $5.00)", "Regular Chiffon"],
    calories: 320,
    bakeTime: "06:30 AM"
  },

  // BREADS
  {
    id: "bread-sourdough",
    name: "48-Hour Wild Yeast Sourdough",
    slug: "48-hour-wild-yeast-sourdough",
    category: "breads",
    price: 8.50,
    description: "Naturally leavened sourdough baked in a stone deck oven, yielding a blistered crust and custard crumb.",
    longDescription: "Hand-shaped bread raised for 48 hours using our legendary 50-year-old wild yeast starter 'Babette'. Baked directly on stone decks under intense steam, developing a beautiful blistered deep crust and a moist, open, custody interior structure.",
    ingredients: ["Ancient Spelt Flour", "Wild Yeast Culture", "Filtered Spring Water", "Grey Guerande Sea Salt"],
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Eggless", "Fresh Today"],
    customizationOptions: ["Sliced", "Whole Boule"],
    calories: 180,
    bakeTime: "03:00 AM"
  },
  {
    id: "bread-fig-walnut",
    name: "Mission Fig & Roasted Walnut Boule",
    slug: "mission-fig-roasted-walnut-boule",
    category: "breads",
    price: 9.75,
    description: "Sourdough loaded with organic black Mission figs, toasted English walnuts, and dark blossom honey.",
    longDescription: "A deep, rustic country bread enriched with sweetness from Turkish black Mission figs and structured crunch from slow-roasted walnuts. Crafted using a mix of rye and whole spelt flour for an earthy flavor profile.",
    ingredients: ["Whole Rye Flour", "Mission Figs", "Toasted English Walnuts", "Wildflower Honey", "Sourdough Starter"],
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    tags: ["Eggless", "Fresh Today", "Premium"],
    customizationOptions: ["Sliced", "Whole Boule"],
    calories: 220,
    bakeTime: "03:30 AM"
  },

  // COOKIES
  {
    id: "cookie-valrhona-chunk",
    name: "Malted Valrhona Sea Salt Cookie",
    slug: "malted-valrhona-sea-salt-cookie",
    category: "cookies",
    price: 3.75,
    description: "Chewy brown-butter cookie dough packed with Valrhona milk chocolate chunks, finished with Maldon flakes.",
    longDescription: "Our legendary cookie is twice-aerated and built on a foundation of organic browned grass-fed butter, malted barley flour, and high-percentage Valrhona milk chocolate chunks. Crispy around the edges, gooey in the center, and sprinkled with Maldon salt.",
    ingredients: ["Browned Normandy Butter", "Malt Powder", "Valrhona Milk Chocolate", "Organic Brown Sugar", "Maldon Sea Salt"],
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Fresh Today"],
    customizationOptions: ["Standard Soft Bake", "Extra Crispy"],
    calories: 290,
    bakeTime: "06:00 AM"
  },

  // PASTRIES
  {
    id: "pastry-tart-citron",
    name: "Amalfi Lemon & Basil Meringue Tart",
    slug: "amalfi-lemon-basil-meringue-tart",
    category: "pastries",
    price: 7.25,
    description: "A sweet pâte sablée crust filled with silky Amalfi lemon curd and fresh garden basil-infused meringue.",
    longDescription: "This contemporary tart is constructed with a precise, crisp butter shortcrust shell, holding a rich Amalfi lemon curd. Crowned with custom-piped Italian meringue infused with organic garden basil oil and gently torched.",
    ingredients: ["Amalfi Lemons", "Sweet Basil Oil", "Normandy Egg Yolks", "French Pastry Butter", "Egg Whites"],
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Premium"],
    customizationOptions: ["Gift box", "Regular wrap"],
    calories: 260,
    bakeTime: "05:30 AM"
  },

  // BEVERAGES
  {
    id: "beverage-vanilla-latte",
    name: "Madagascar Vanilla Bean Latte",
    slug: "madagascar-vanilla-bean-latte",
    category: "beverages",
    price: 5.50,
    description: "Espresso made from organic Ethiopian heirloom beans, steamed grass-fed milk, and house-scraped vanilla pod.",
    longDescription: "Our premium espresso drink. Double shot of heirloom single-origin Ethiopian espresso pulled over our signature house-scraped Madagascar vanilla bean caviar reduction, steamed with micro-foamed organic whole milk.",
    ingredients: ["Ethiopian Espresso Beans", "Scraped Vanilla Caviar", "Organic Whole Milk", "Cane Sugar Syrup"],
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
    tags: ["Best Seller", "Fresh Today"],
    customizationOptions: ["Oat Milk (+ $0.75)", "Almond Milk (+ $0.75)", "Organic Whole Milk", "Ice option"],
    calories: 140,
    bakeTime: "Continuous"
  }
];

export const categories = [
  { id: "croissants", name: "Croissants", count: 3, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400" },
  { id: "cakes", name: "Cakes", count: 2, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400" },
  { id: "breads", name: "Breads", count: 2, image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=400" },
  { id: "cookies", name: "Cookies", count: 1, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400" },
  { id: "pastries", name: "Pastries", count: 1, image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=400" },
  { id: "beverages", name: "Beverages", count: 1, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400" }
];
