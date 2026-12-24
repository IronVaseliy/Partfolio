/* ==========================================================================
   products.js — the menu data
   --------------------------------------------------------------------------
   Add a new item by copying any object in the PRODUCTS array below.
     id          unique slug (used by the cart)
     category    coffee | tea | hot | cold | pastries | desserts | breakfast
     price       number in CHF
     size        volume or weight label shown on the card
     image       path inside assets/images/products/
     tag         optional badge ("Bestseller", "New", "Vegan" …)
     featured    order for the default "Featured" sort (lower = earlier)
     ingredients / allergens   shown in the detail dialog
     i18n        optional translations: { de: { name, description }, fr: {...} }
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  const IMG = 'assets/images/products/';

  const CATEGORIES = [
    { id: 'coffee', key: 'cat.coffee' },
    { id: 'tea', key: 'cat.tea' },
    { id: 'hot', key: 'cat.hot' },
    { id: 'cold', key: 'cat.cold' },
    { id: 'pastries', key: 'cat.pastries' },
    { id: 'desserts', key: 'cat.desserts' },
    { id: 'breakfast', key: 'cat.breakfast' }
  ];

  const PRODUCTS = [
    // ---------------- Coffee ----------------
    {
      id: 'espresso', name: 'Espresso', category: 'coffee', price: 4.2, size: '30 ml',
      image: IMG + 'espresso.jpg', tag: 'Classic', featured: 3,
      description: 'Dense, sweet and syrupy — pulled from our house blend of Brazil and Ethiopia.',
      details: 'A short, concentrated shot with notes of hazelnut, dark chocolate and ripe red fruit. Served the Swiss way: with a small square of dark chocolate and a glass of mountain spring water.',
      ingredients: ['Arabica house blend', 'Spring water'], allergens: [],
      i18n: { de: { name: 'Espresso', description: 'Dicht, süss und sirupartig – aus unserer Hausmischung aus Brasilien und Äthiopien.' }, fr: { name: 'Espresso', description: 'Dense, doux et sirupeux — notre mélange maison Brésil et Éthiopie.' } }
    },
    {
      id: 'cappuccino', name: 'Cappuccino', category: 'coffee', price: 5.5, size: '180 ml',
      image: IMG + 'cappuccino.jpg', tag: 'Bestseller', featured: 1,
      description: 'Double espresso, silky alpine milk and a cloud of velvety foam.',
      details: 'Made with fresh milk from a dairy two valleys away and steamed until glossy. Sweet, round and just the right size for a window seat.',
      ingredients: ['Double espresso', 'Alpine whole milk'], allergens: ['Milk'],
      i18n: { de: { name: 'Cappuccino', description: 'Doppelter Espresso, seidige Alpenmilch und eine Wolke aus samtigem Schaum.' }, fr: { name: 'Cappuccino', description: 'Double espresso, lait alpin soyeux et un nuage de mousse veloutée.' } }
    },
    {
      id: 'flat-white', name: 'Flat White', category: 'coffee', price: 5.8, size: '160 ml',
      image: IMG + 'flat-white.jpg', featured: 4,
      description: 'A ristretto double with micro-foam milk — strong, smooth, wonderfully creamy.',
      details: 'Our favourite for slow mornings. Two ristretto shots, thin velvety milk and a little heart on top, served in a hand-glazed ceramic cup.',
      ingredients: ['Double ristretto', 'Alpine whole milk'], allergens: ['Milk'],
      i18n: { de: { name: 'Flat White', description: 'Doppelter Ristretto mit Mikroschaum – kräftig, mild und herrlich cremig.' }, fr: { name: 'Flat White', description: 'Double ristretto et micro-mousse de lait — corsé, doux, délicieusement crémeux.' } }
    },
    {
      id: 'latte', name: 'Caffè Latte', category: 'coffee', price: 5.9, size: '300 ml',
      image: IMG + 'latte.jpg', featured: 5,
      description: 'Espresso softened with plenty of steamed milk. Oat or almond on request.',
      details: 'A tall, gentle cup for long conversations. Ask for oat or almond milk at no extra charge, or add a spoon of local alpine-flower honey.',
      ingredients: ['Espresso', 'Steamed milk'], allergens: ['Milk'],
      i18n: { de: { name: 'Café Latte', description: 'Espresso, verfeinert mit viel aufgeschäumter Milch. Auf Wunsch mit Hafer- oder Mandelmilch.' }, fr: { name: 'Café latte', description: 'Espresso adouci par beaucoup de lait chaud. Lait d’avoine ou d’amande sur demande.' } }
    },

    // ---------------- Tea ----------------
    {
      id: 'herbal-tea', name: 'Alpine Herbal Tea', category: 'tea', price: 5.2, size: 'Pot · 400 ml',
      image: IMG + 'herbal-tea.jpg', tag: 'Local', featured: 2,
      description: 'Peppermint, thyme and lemon balm from the slope behind our chalet.',
      details: 'Hand-picked in summer, air-dried in the attic and brewed in a glass pot so you can watch the leaves unfurl. Naturally caffeine-free — a gentle cup for cold afternoons.',
      ingredients: ['Peppermint', 'Wild thyme', 'Lemon balm', 'Alpine flowers'], allergens: [],
      i18n: { de: { name: 'Alpenkräutertee', description: 'Pfefferminze, Thymian und Zitronenmelisse vom Hang hinter unserem Chalet.' }, fr: { name: 'Tisane des Alpes', description: 'Menthe poivrée, thym et mélisse de la pente derrière notre chalet.' } }
    },
    {
      id: 'matcha-latte', name: 'Matcha Latte', category: 'tea', price: 7.2, size: '280 ml',
      image: IMG + 'matcha-latte.jpg', tag: 'Vegan option', featured: 6,
      description: 'Ceremonial-grade matcha whisked with steamed milk, lightly sweetened.',
      details: 'Stone-ground Japanese matcha, whisked to order. Vibrant, grassy and calm — with oat milk it’s fully vegan.',
      ingredients: ['Ceremonial matcha', 'Milk or oat drink', 'Touch of honey'], allergens: ['Milk (or oat)'],
      i18n: { de: { name: 'Matcha Latte', description: 'Matcha in Zeremonienqualität, mit heisser Milch aufgeschlagen und leicht gesüsst.' }, fr: { name: 'Matcha latte', description: 'Matcha de qualité cérémonielle fouetté avec du lait chaud, légèrement sucré.' } }
    },
    {
      id: 'jasmine-tea', name: 'Jasmine Green Tea', category: 'tea', price: 5.5, size: 'Pot · 400 ml',
      image: IMG + 'jasmine-tea.jpg', featured: 14,
      description: 'Delicate green tea scented with jasmine blossoms. Floral, light and clear.',
      details: 'A fragrant Chinese green tea, steeped at 80 °C for three minutes. Served with a small bowl of dried flowers to enjoy the aroma.',
      ingredients: ['Green tea', 'Jasmine blossoms'], allergens: [],
      i18n: { de: { name: 'Jasmin-Grüntee', description: 'Zarter Grüntee, mit Jasminblüten parfümiert. Blumig, leicht und klar.' }, fr: { name: 'Thé vert au jasmin', description: 'Thé vert délicat parfumé aux fleurs de jasmin. Floral, léger et clair.' } }
    },

    // ---------------- Hot drinks ----------------
    {
      id: 'hot-chocolate', name: 'Hot Chocolate', category: 'hot', price: 6.5, size: '250 ml',
      image: IMG + 'hot-chocolate.jpg', tag: 'Winter favourite', featured: 7,
      description: 'Thick Swiss dark chocolate melted into warm milk, topped with mini marshmallows.',
      details: 'Made from real 64 % chocolate shavings — not powder. Thick enough to hold a spoon upright, warm enough to forget the snow outside.',
      ingredients: ['Swiss dark chocolate', 'Whole milk', 'Marshmallows'], allergens: ['Milk', 'May contain nuts'],
      i18n: { de: { name: 'Heisse Schokolade', description: 'Dicke Schweizer Zartbitterschokolade in warmer Milch, mit Mini-Marshmallows.' }, fr: { name: 'Chocolat chaud', description: 'Chocolat noir suisse onctueux dans du lait chaud, avec des mini-guimauves.' } }
    },
    {
      id: 'marshmallow-cocoa', name: 'Cocoa & Marshmallow Mug', category: 'hot', price: 7, size: '350 ml',
      image: IMG + 'marshmallow-cocoa.jpg', featured: 15,
      description: 'A big mug of cocoa piled high with toasted marshmallows — made for cold hands.',
      details: 'Our generous take on the apres-ski classic: cocoa, steamed milk and house-made marshmallows, lightly torched at the table.',
      ingredients: ['Cocoa', 'Whole milk', 'House marshmallows', 'Vanilla'], allergens: ['Milk', 'Gelatine'],
      i18n: { de: { name: 'Kakao mit Marshmallows', description: 'Ein grosser Becher Kakao mit gerösteten Marshmallows – für kalte Hände.' }, fr: { name: 'Cacao & guimauves', description: 'Un grand mug de cacao couronné de guimauves grillées — pour les mains froides.' } }
    },

    // ---------------- Cold drinks ----------------
    {
      id: 'cold-brew', name: 'Cold Brew', category: 'cold', price: 6.2, size: '300 ml',
      image: IMG + 'cold-brew.jpg', tag: 'New', featured: 8,
      description: 'Steeped for 18 hours in glacier water. Smooth, low-acid, over ice with a splash of milk.',
      details: 'Slow-steeped with water from the nearby glacier stream for 18 hours, then served over large clear ice cubes.',
      ingredients: ['Cold-brew coffee', 'Glacier water', 'Milk (optional)'], allergens: ['Milk (optional)'],
      i18n: { de: { name: 'Cold Brew', description: '18 Stunden in Gletscherwasser gezogen. Mild, säurearm, auf Eis mit einem Schuss Milch.' }, fr: { name: 'Cold brew', description: 'Infusé 18 heures dans l’eau du glacier. Doux, peu acide, sur glace avec un nuage de lait.' } }
    },
    {
      id: 'iced-cream-coffee', name: 'Iced Cream Coffee', category: 'cold', price: 6.5, size: '350 ml',
      image: IMG + 'iced-cream-coffee.jpg', featured: 16,
      description: 'Chilled espresso, cold milk and a ribbon of sweet cream on top.',
      details: 'Our summer terrace classic: double espresso shaken with ice, finished with vanilla-sweetened Swiss cream.',
      ingredients: ['Espresso', 'Milk', 'Vanilla cream', 'Ice'], allergens: ['Milk'],
      i18n: { de: { name: 'Eiskaffee mit Rahm', description: 'Gekühlter Espresso, kalte Milch und ein Band aus süssem Rahm.' }, fr: { name: 'Café glacé à la crème', description: 'Espresso glacé, lait froid et un ruban de crème sucrée.' } }
    },
    {
      id: 'lemonade', name: 'Alpine Lemonade', category: 'cold', price: 5.8, size: '400 ml',
      image: IMG + 'lemonade.jpg', tag: 'Vegan', featured: 9,
      description: 'Fresh lemon, mint and elderflower syrup, topped with sparkling mountain water.',
      details: 'Pressed to order and sweetened with elderflower syrup from a neighbouring farm. Crisp, floral and very refreshing after a hike.',
      ingredients: ['Lemon', 'Mint', 'Elderflower syrup', 'Sparkling water'], allergens: [],
      i18n: { de: { name: 'Alpen-Limonade', description: 'Frische Zitrone, Minze und Holunderblütensirup, aufgegossen mit Bergquellwasser.' }, fr: { name: 'Limonade des Alpes', description: 'Citron frais, menthe et sirop de sureau, allongés d’eau pétillante de montagne.' } }
    },
    {
      id: 'iced-matcha', name: 'Iced Matcha Latte', category: 'cold', price: 7, size: '350 ml',
      image: IMG + 'iced-matcha.jpg', featured: 17,
      description: 'Bright ceremonial matcha shaken with cold milk over ice.',
      details: 'Whisked matcha, cold oat or whole milk and ice. Fresh, green and gently sweet.',
      ingredients: ['Ceremonial matcha', 'Milk or oat drink', 'Ice'], allergens: ['Milk (or oat)'],
      i18n: { de: { name: 'Iced Matcha Latte', description: 'Leuchtender Matcha, mit kalter Milch auf Eis geschüttelt.' }, fr: { name: 'Matcha latte glacé', description: 'Matcha éclatant secoué avec du lait froid sur glace.' } }
    },

    // ---------------- Pastries ----------------
    {
      id: 'butter-croissant', name: 'Butter Croissant', category: 'pastries', price: 4.2, size: '85 g',
      image: IMG + 'butter-croissant.jpg', tag: 'Baked at 6 am', featured: 10,
      description: 'Flaky, golden and made with 82 % alpine butter. Served with apricot jam.',
      details: 'Laminated by hand over two days with 27 layers of Swiss butter. Crisp outside, honeycomb inside, with a spoon of apricot jam on the side.',
      ingredients: ['Wheat flour', 'Alpine butter', 'Milk', 'Yeast', 'Apricot jam'], allergens: ['Gluten', 'Milk'],
      i18n: { de: { name: 'Butter-Gipfeli', description: 'Blättrig, goldbraun und mit 82 % Alpenbutter gebacken. Mit Aprikosenkonfitüre.' }, fr: { name: 'Croissant au beurre', description: 'Feuilleté, doré, préparé avec 82 % de beurre alpin. Servi avec de la confiture d’abricot.' } }
    },
    {
      id: 'cinnamon-roll', name: 'Cinnamon Roll', category: 'pastries', price: 5.2, size: '120 g',
      image: IMG + 'cinnamon-roll.jpg', tag: 'Bestseller', featured: 11,
      description: 'Soft, spiced and glazed — baked fresh every morning with Ceylon cinnamon.',
      details: 'A pillowy yeast dough rolled with brown sugar, butter and Ceylon cinnamon, finished with a thin vanilla glaze. Best enjoyed warm.',
      ingredients: ['Wheat flour', 'Butter', 'Brown sugar', 'Ceylon cinnamon', 'Vanilla glaze'], allergens: ['Gluten', 'Milk', 'Egg'],
      i18n: { de: { name: 'Zimtschnecke', description: 'Weich, würzig und glasiert – jeden Morgen frisch mit Ceylon-Zimt gebacken.' }, fr: { name: 'Roulé à la cannelle', description: 'Moelleux, épicé et glacé — cuit chaque matin à la cannelle de Ceylan.' } }
    },
    {
      id: 'mini-croissants', name: 'Petit Croissants', category: 'pastries', price: 6.5, size: '4 pcs · 120 g',
      image: IMG + 'mini-croissants.jpg', featured: 18,
      description: 'Four bite-sized golden croissants, perfect for sharing (or not).',
      details: 'Our croissant dough in a smaller, crispier format. Served in a little paper bag with a pot of salted butter.',
      ingredients: ['Wheat flour', 'Alpine butter', 'Yeast'], allergens: ['Gluten', 'Milk'],
      i18n: { de: { name: 'Mini-Gipfeli', description: 'Vier mundgerechte goldene Gipfeli – zum Teilen (oder auch nicht).' }, fr: { name: 'Petits croissants', description: 'Quatre petits croissants dorés, parfaits à partager (ou pas).' } }
    },

    // ---------------- Desserts ----------------
    {
      id: 'chocolate-cake', name: 'Chocolate Cake', category: 'desserts', price: 7.2, size: '140 g',
      image: IMG + 'chocolate-cake.jpg', tag: 'Rich', featured: 12,
      description: 'Layers of moist dark chocolate sponge and ganache, finished with a glossy drizzle.',
      details: 'Made with Swiss couverture chocolate and a splash of espresso for depth. Dense, dark and not too sweet.',
      ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Flour', 'Espresso'], allergens: ['Gluten', 'Milk', 'Egg'],
      i18n: { de: { name: 'Schokoladenkuchen', description: 'Schichten aus saftigem dunklem Biskuit und Ganache mit glänzendem Guss.' }, fr: { name: 'Gâteau au chocolat', description: 'Couches de biscuit au chocolat noir moelleux et de ganache, nappées d’un filet brillant.' } }
    },
    {
      id: 'cheesecake', name: 'Strawberry Cheesecake', category: 'desserts', price: 7.5, size: '150 g',
      image: IMG + 'cheesecake.jpg', featured: 13,
      description: 'Creamy baked cheesecake on a buttery biscuit base with fresh strawberries.',
      details: 'A silky cheesecake made with Swiss quark and cream cheese, baked slowly and served chilled with seasonal berries.',
      ingredients: ['Cream cheese', 'Quark', 'Butter biscuit', 'Strawberries'], allergens: ['Gluten', 'Milk', 'Egg'],
      i18n: { de: { name: 'Erdbeer-Cheesecake', description: 'Cremiger gebackener Käsekuchen auf Butterbiskuit mit frischen Erdbeeren.' }, fr: { name: 'Cheesecake aux fraises', description: 'Cheesecake crémeux sur un fond de biscuit au beurre, avec des fraises fraîches.' } }
    },
    {
      id: 'berry-tart', name: 'Berry Tart', category: 'desserts', price: 7.8, size: '130 g',
      image: IMG + 'berry-tart.jpg', tag: 'Seasonal', featured: 19,
      description: 'Crisp almond shortcrust, vanilla cream and a crown of fresh mountain berries.',
      details: 'A buttery almond pastry shell, filled with Bourbon-vanilla crème pâtissière and topped with whatever berries are ripe this week.',
      ingredients: ['Almond pastry', 'Vanilla cream', 'Seasonal berries'], allergens: ['Gluten', 'Milk', 'Egg', 'Almonds'],
      i18n: { de: { name: 'Beerentarte', description: 'Knuspriger Mandelmürbteig, Vanillecreme und eine Krone aus frischen Bergbeeren.' }, fr: { name: 'Tarte aux baies', description: 'Pâte sablée aux amandes, crème vanille et couronne de baies fraîches de montagne.' } }
    },
    {
      id: 'apple-strudel', name: 'Apfelstrudel', category: 'desserts', price: 8.2, size: '170 g',
      image: IMG + 'apple-strudel.jpg', tag: 'Alpine classic', featured: 20,
      description: 'Warm apple strudel dusted with sugar, served with vanilla sauce.',
      details: 'Paper-thin pastry wrapped around tart apples, raisins, cinnamon and toasted breadcrumbs. Served warm with house vanilla sauce.',
      ingredients: ['Apples', 'Strudel pastry', 'Raisins', 'Cinnamon', 'Vanilla sauce'], allergens: ['Gluten', 'Milk', 'Egg'],
      i18n: { de: { name: 'Apfelstrudel', description: 'Warmer Apfelstrudel mit Puderzucker, serviert mit Vanillesauce.' }, fr: { name: 'Strudel aux pommes', description: 'Strudel aux pommes tiède saupoudré de sucre, servi avec une sauce vanille.' } }
    },

    // ---------------- Breakfast ----------------
    {
      id: 'mountain-breakfast', name: 'Mountain Breakfast', category: 'breakfast', price: 19.5, size: '420 g',
      image: IMG + 'mountain-breakfast.jpg', tag: 'Signature', featured: 21,
      description: 'Soft-boiled eggs, mountain cheese, walnuts, blueberries, bread and a coffee or tea.',
      details: 'Our signature plate: two soft-boiled eggs, aged Engadin cheese, walnuts, fresh blueberries, rye bread with butter and honey, plus a hot drink of your choice.',
      ingredients: ['Free-range eggs', 'Alpine cheese', 'Walnuts', 'Blueberries', 'Rye bread', 'Honey'], allergens: ['Gluten', 'Milk', 'Egg', 'Nuts'],
      i18n: { de: { name: 'Berg-Frühstück', description: 'Weichgekochte Eier, Bergkäse, Baumnüsse, Heidelbeeren, Brot und ein Kaffee oder Tee.' }, fr: { name: 'Petit-déjeuner de montagne', description: 'Œufs mollets, fromage de montagne, noix, myrtilles, pain et un café ou un thé.' } }
    },
    {
      id: 'chalet-tray', name: 'Chalet Breakfast Tray', category: 'breakfast', price: 16.5, size: '380 g',
      image: IMG + 'chalet-tray.jpg', featured: 22,
      description: 'A wooden tray of fresh bread, local cheese, boiled egg and herbs — with a pot of tea.',
      details: 'Made for slow mornings: sourdough and rye, two cheeses, a boiled egg, herbs and fresh butter, served with a small pot of tea.',
      ingredients: ['Sourdough', 'Rye bread', 'Cheese', 'Egg', 'Herbs', 'Butter'], allergens: ['Gluten', 'Milk', 'Egg'],
      i18n: { de: { name: 'Chalet-Frühstücksbrett', description: 'Ein Holzbrett mit frischem Brot, Käse, gekochtem Ei und Kräutern – mit einer Kanne Tee.' }, fr: { name: 'Plateau chalet', description: 'Un plateau en bois avec pain frais, fromage local, œuf dur et herbes — et une théière.' } }
    },
    {
      id: 'salmon-plate', name: 'Smoked Salmon Plate', category: 'breakfast', price: 18.5, size: '350 g',
      image: IMG + 'salmon-plate.jpg', featured: 23,
      description: 'Lake-smoked salmon, a fried egg, cucumber, cream cheese and warm bread.',
      details: 'Gently smoked trout-lake salmon on a wooden board with a fried egg, cucumber ribbons, dill cream cheese and toasted bread.',
      ingredients: ['Smoked salmon', 'Egg', 'Cucumber', 'Dill cream cheese', 'Toasted bread'], allergens: ['Fish', 'Gluten', 'Milk', 'Egg'],
      i18n: { de: { name: 'Rauchlachs-Teller', description: 'Geräucherter Lachs, Spiegelei, Gurke, Frischkäse und warmes Brot.' }, fr: { name: 'Assiette de saumon fumé', description: 'Saumon fumé, œuf au plat, concombre, fromage frais et pain chaud.' } }
    }
  ];

  const moneyFormatter = new Intl.NumberFormat('de-CH', {
    style: 'currency', currency: 'CHF', minimumFractionDigits: 2
  });

  Firn.data = { PRODUCTS, CATEGORIES };

  /** Format a number as "CHF 5.50". */
  Firn.money = (value) => moneyFormatter.format(value).replace(/\u00a0/g, ' ');

  /** Find a product by id. */
  Firn.getProduct = (id) => PRODUCTS.find((p) => p.id === id);

  /** Returns the product's name/description in the active language (falls back to English). */
  Firn.localized = (product) => {
    const lang = Firn.i18n ? Firn.i18n.lang : 'en';
    const tr = (product.i18n && product.i18n[lang]) || {};
    return {
      name: tr.name || product.name,
      description: tr.description || product.description
    };
  };
})();
