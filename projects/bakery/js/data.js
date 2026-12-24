/**
 * Конфігурація магазину, словник перекладів (i18n) та структура каталогу товарів.
 * Щоб змінити фотографію, ціну, опис або додати новий товар — редагуйте масив PRODUCTS нижче.
 */

window.BakeryData = (() => {
  const CONFIG = {
    defaultLang: "uk",
    currency: {
      uk: "грн",
      en: "UAH"
    },
    freeDeliveryThreshold: 600,
    deliveryFee: 80,
    initialVisibleCount: 8
  };

  const CATEGORIES = [
    { id: "all", label: { uk: "Усі", en: "All" } },
    { id: "bread", label: { uk: "Хліб", en: "Bread" } },
    { id: "croissants", label: { uk: "Круасани", en: "Croissants" } },
    { id: "buns", label: { uk: "Булочки", en: "Buns" } },
    { id: "desserts", label: { uk: "Торти та десерти", en: "Cakes & Desserts" } },
    { id: "cookies", label: { uk: "Печиво", en: "Cookies" } },
    { id: "seasonal", label: { uk: "Сезонні пропозиції", en: "Seasonal" } }
  ];

  const PRODUCTS = [
    {
      id: "country-sourdough",
      category: "bread",
      price: 115,
      featuredOrder: 1,
      image: "assets/images/products/bread-sourdough.jpg",
      badge: { uk: "Хіт продажів", en: "Bestseller" },
      badgeTone: "accent",
      weight: { uk: "≈ 750 г", en: "≈ 750 g" },
      name: {
        uk: "Сільський хліб на заквасці",
        en: "Country Sourdough Loaf"
      },
      shortDescription: {
        uk: "Жива пшенично-житня закваска, хрустка карамельна скоринка та пористий м’якуш.",
        en: "Wild fermented starter, blistered golden crust, and an airy tender crumb."
      },
      fullDescription: {
        uk: "Наш фірмовий хліб готується протягом 28 годин на природній заквасці з кам’яномеленого борошна. Ідеально смакує теплим з вершковим маслом або оливковою олією.",
        en: "Our signature loaf ferments slowly for 28 hours using wild starter and stone-milled organic flour. Delicious warm with cultured butter or olive oil."
      },
      ingredients: {
        uk: "Борошно пшеничне цільнозернове та вищого ґатунку, житня закваска, вода, морська сіль.",
        en: "Stone-milled wheat flour, rye starter, filtered water, flaky sea salt."
      },
      bakingNote: {
        uk: "Дістаємо з печі о 07:00 та 12:00",
        en: "Fresh from the oven at 07:00 & 12:00"
      }
    },
    {
      id: "butter-croissant",
      category: "croissants",
      price: 75,
      featuredOrder: 2,
      image: "assets/images/products/croissant-butter.jpg",
      badge: { uk: "Ранковий вибір", en: "Morning Pick" },
      badgeTone: "accent",
      weight: { uk: "85 г · 1 шт.", en: "85 g · 1 pc" },
      name: {
        uk: "Французький круасан на маслі",
        en: "French Butter Croissant"
      },
      shortDescription: {
        uk: "Тонкі хрусткі шари листкового тіста та вершковий аромат фермерського масла.",
        en: "Delicate honeycomb layers made with cultured Normandy-style butter."
      },
      fullDescription: {
        uk: "Триденне шарування тіста на вершковому маслі 82,5% жирності. Ніжна текстура всередині та легкий карамельний хрускіт зовні — класика європейського сніданку.",
        en: "Three-day laminated dough crafted with 82.5% cultured butter. Crisp golden shell with a tender, aromatic interior."
      },
      ingredients: {
        uk: "Пшеничне борошно, вершкове масло 82,5%, молоко, яйця, цукор, сіль, дріжджі.",
        en: "Wheat flour, 82.5% cultured butter, whole milk, free-range eggs, sugar, salt, yeast."
      },
      bakingNote: {
        uk: "Перша партія о 07:30",
        en: "First warm batch at 07:30"
      }
    },
    {
      id: "cinnamon-roll",
      category: "buns",
      price: 82,
      featuredOrder: 3,
      image: "assets/images/products/bun-cinnamon.jpg",
      badge: { uk: "Тепла класика", en: "Warm Classic" },
      badgeTone: "accent",
      weight: { uk: "110 г · 1 шт.", en: "110 g · 1 pc" },
      name: {
        uk: "Булочка з корицею та ваніллю",
        en: "Vanilla Glazed Cinnamon Roll"
      },
      shortDescription: {
        uk: "М’яке здобне тісто з цейлонською корицею, тростинним цукром і легкою глазур’ю.",
        en: "Pillow-soft brioche swirled with Ceylon cinnamon, brown sugar, and vanilla glaze."
      },
      fullDescription: {
        uk: "Ароматна скандинавська закрутка, спечена до золотистого кольору й доповнена ніжним вершково-ванільним кремом.",
        en: "Aromatic Nordic-style swirl baked golden and finished with a light vanilla bean cream glaze."
      },
      ingredients: {
        uk: "Борошно, вершкове масло, молоко, яйця, цейлонська кориця, тростинний цукор, мадагаскарська ваніль.",
        en: "Wheat flour, butter, milk, eggs, Ceylon cinnamon, cane sugar, Madagascar vanilla."
      },
      bakingNote: {
        uk: "Щогодини до 15:00",
        en: "Baked hourly until 15:00"
      }
    },
    {
      id: "strawberry-custard-tart",
      category: "desserts",
      price: 145,
      featuredOrder: 4,
      image: "assets/images/products/dessert-strawberry-tart.jpg",
      badge: { uk: "Улюбленець", en: "Guest Favorite" },
      badgeTone: "muted",
      weight: { uk: "160 г · 1 порція", en: "160 g · 1 slice" },
      name: {
        uk: "Полуничний тарт із заварним кремом",
        en: "Strawberry Vanilla Custard Tart"
      },
      shortDescription: {
        uk: "Тонке пісочне тісто, шовковистий крем патісьєр і соковита свіжа полуниця.",
        en: "Crisp pate sucree shell filled with silky pastry cream and glazed strawberries."
      },
      fullDescription: {
        uk: "Легкий французький десерт із балансом солодкості та ягідної свіжості. Основа з мигдального пісочного тіста тримає форму, а крем готується з натуральною ваніллю.",
        en: "A balanced French patisserie tart featuring almond sablé crust, real vanilla bean custard, and fresh seasonal berries."
      },
      ingredients: {
        uk: "Свіжа полуниця, мигдальне та пшеничне борошно, вершки, жовтки, масло, ваніль.",
        en: "Fresh strawberries, almond & wheat flour, cream, egg yolks, butter, vanilla bean."
      },
      bakingNote: {
        uk: "Подається охолодженим щодня",
        en: "Prepared fresh every morning"
      }
    },
    {
      id: "rye-malt-loaf",
      category: "bread",
      price: 120,
      featuredOrder: 5,
      image: "assets/images/products/bread-rye.jpg",
      badge: { uk: "На заквасці", en: "Sourdough" },
      badgeTone: "muted",
      weight: { uk: "≈ 700 г", en: "≈ 700 g" },
      name: {
        uk: "Житній хліб із солодом та кмином",
        en: "Malted Rye & Caraway Loaf"
      },
      shortDescription: {
        uk: "Насичений смак жита, ферментований солод, кмин і тривала витримка.",
        en: "Deep rye aroma with roasted malt, caraway seeds, and natural fermentation."
      },
      fullDescription: {
        uk: "Щільний, запашний житній буханець, який довго зберігає свіжість. Чудово поєднується із сирами, крем-супами та ранковими тостами.",
        en: "Hearty dark rye bread that stays moist for days. Wonderful with aged cheeses, soups, or morning buttered toast."
      },
      ingredients: {
        uk: "Житнє обдирне борошно, житня закваска, ферментований солод, насіння кмину, мед, сіль.",
        en: "Whole rye flour, rye starter, fermented malt, caraway seeds, raw honey, sea salt."
      },
      bakingNote: {
        uk: "Випікається щодня о 08:00",
        en: "Baked daily at 08:00"
      }
    },
    {
      id: "almond-croissant",
      category: "croissants",
      price: 98,
      featuredOrder: 6,
      image: "assets/images/products/croissant-almond.jpg",
      badge: { uk: "Хрусткий мигдаль", en: "Almond Rich" },
      badgeTone: "muted",
      weight: { uk: "115 г · 1 шт.", en: "115 g · 1 pc" },
      name: {
        uk: "Мигдалевий круасан із франжипаном",
        en: "Almond Frangipane Croissant"
      },
      shortDescription: {
        uk: "Листковий круасан із ніжним мигдалевим кремом і підсмаженими пластівцями.",
        en: "Twice-baked butter croissant filled with almond cream and toasted flakes."
      },
      fullDescription: {
        uk: "Подвійне випікання робить краї особливо хрусткими, а мигдалевий франжипан із ноткою темного рому додає глибини смаку до ранкової кави.",
        en: "Twice-baked for caramelized edges and generously filled with house-made almond frangipane."
      },
      ingredients: {
        uk: "Листкове тісто на маслі, мигдальне борошно, мигдальні пластівці, цукрова пудра, яйця.",
        en: "Laminated butter dough, almond meal, toasted almond flakes, powdered sugar, eggs."
      },
      bakingNote: {
        uk: "Ранкова партія о 08:30",
        en: "Morning batch at 08:30"
      }
    },
    {
      id: "chocolate-hazelnut-cake",
      category: "desserts",
      price: 165,
      featuredOrder: 7,
      image: "assets/images/products/dessert-chocolate-cake.jpg",
      badge: { uk: "Бестселер", en: "Best Choice" },
      badgeTone: "accent",
      weight: { uk: "170 г · 1 шматочок", en: "170 g · 1 slice" },
      name: {
        uk: "Шоколадний ганаш-торт із фундуком",
        en: "Dark Chocolate Hazelnut Cake"
      },
      shortDescription: {
        uk: "Оксамитовий ганаш на темному шоколаді 70% та праліне з обсмаженого фундука.",
        en: "Velvety 70% dark chocolate ganache layered with roasted Piedmont hazelnut praline."
      },
      fullDescription: {
        uk: "Глибокий шоколадний бісквіт без зайвої солодкості, просочений еспресо, вкритий ніжним ганашем та хрустким лісовим горіхом.",
        en: "Rich dark cocoa sponge brushed with espresso, finished with silky ganache and toasted hazelnuts."
      },
      ingredients: {
        uk: "Чорний бельгійський шоколад 70%, вершки 33%, лісовий горіх, какао, яйця, масло.",
        en: "70% Belgian dark chocolate, heavy cream, roasted hazelnuts, cocoa, eggs, butter."
      },
      bakingNote: {
        uk: "Доступний щодня до вечора",
        en: "Available daily until close"
      }
    },
    {
      id: "sea-salt-choc-cookies",
      category: "cookies",
      price: 110,
      featuredOrder: 8,
      image: "assets/images/products/cookie-chocolate.jpg",
      badge: { uk: "Хрустке й м’яке", en: "Crisp & Gooey" },
      badgeTone: "muted",
      weight: { uk: "180 г · 4 шт.", en: "180 g · 4 pcs" },
      name: {
        uk: "Печиво з темним шоколадом і сіллю",
        en: "Sea Salt Dark Chocolate Cookies"
      },
      shortDescription: {
        uk: "Карамелізовані краї, м’яка серединка та шматочки чорного шоколаду з морською сіллю.",
        en: "Brown-butter cookies studded with dark chocolate chunks and flaky Maldon salt."
      },
      fullDescription: {
        uk: "Випікаємо невеликими деками на топленому вершковому маслі — воно надає теплий горіховий присмак, який ідеально підкреслює дрібка морської солі.",
        en: "Baked in small trays with nutty browned butter, dark chocolate puddles, and sea salt flakes."
      },
      ingredients: {
        uk: "Пшеничне борошно, топлене масло, коричневий цукор, чорний шоколад, морська сіль.",
        en: "Wheat flour, browned butter, muscovado sugar, dark chocolate chunks, sea salt."
      },
      bakingNote: {
        uk: "Тепле печиво о 10:00 та 15:00",
        en: "Warm cookies at 10:00 & 15:00"
      }
    },
    {
      id: "cardamom-brioche-knot",
      category: "buns",
      price: 78,
      featuredOrder: 9,
      image: "assets/images/products/bun-cardamom.jpg",
      badge: { uk: "Аромат спецій", en: "Spiced Note" },
      badgeTone: "muted",
      weight: { uk: "95 г · 1 шт.", en: "95 g · 1 pc" },
      name: {
        uk: "Кардамоновий вузлик бріош",
        en: "Cardamom Brioche Knot"
      },
      shortDescription: {
        uk: "Свіжозмелений зелений кардамон, ніжне здобне тісто та перловий цукор.",
        en: "Hand-twisted brioche dough infused with freshly ground green cardamom."
      },
      fullDescription: {
        uk: "Заплетений вручну вузлик зі здобного тіста на жовтках. Свіжозмелений у ступці кардамон дарує витончений квітково-пряний аромат.",
        en: "Hand-braided egg-rich brioche knot scented with mortar-ground green cardamom seeds and pearl sugar."
      },
      ingredients: {
        uk: "Борошно, вершкове масло, свіжозмелений кардамон, молоко, яйця, перловий цукор.",
        en: "Wheat flour, butter, freshly ground cardamom, milk, eggs, pearl sugar."
      },
      bakingNote: {
        uk: "Ранкова партія о 08:00",
        en: "Morning bake at 08:00"
      }
    },
    {
      id: "almond-cantuccini",
      category: "cookies",
      price: 105,
      featuredOrder: 10,
      image: "assets/images/products/cookie-cantuccini.jpg",
      badge: { uk: "Італійська традиція", en: "Italian Classic" },
      badgeTone: "muted",
      weight: { uk: "160 г · упаковка", en: "160 g · box" },
      name: {
        uk: "Мигдалеве печиво кантучіні",
        en: "Orange & Almond Cantuccini"
      },
      shortDescription: {
        uk: "Хрустке двічі запечене тосканське печиво з цілим мигдалем і цедрою апельсина.",
        en: "Crisp twice-baked Tuscan biscotti with whole roasted almonds and orange zest."
      },
      fullDescription: {
        uk: "Створене для занурення в капучино або вечірній чай. Зберігає хрусткість до трьох тижнів у герметичній баночці.",
        en: "Made to dip in espresso or evening tea. Stays crisp for weeks and brings Mediterranean warmth to the table."
      },
      ingredients: {
        uk: "Цілий мигдаль, борошно, яйця, цукор, цедра апельсина, мед, дрібка ванілі.",
        en: "Whole almonds, wheat flour, eggs, sugar, fresh orange zest, blossom honey, vanilla."
      },
      bakingNote: {
        uk: "Завжди в наявності у крафтових пакунках",
        en: "Packed daily in kraft boxes"
      }
    },
    {
      id: "seasonal-apricot-galette",
      category: "seasonal",
      price: 130,
      featuredOrder: 11,
      image: "assets/images/products/seasonal-galette.jpg",
      badge: { uk: "Сезонне", en: "Seasonal" },
      badgeTone: "accent",
      weight: { uk: "190 г · 1 шт.", en: "190 g · 1 pc" },
      name: {
        uk: "Сезонна галета з абрикосом і чебрецем",
        en: "Seasonal Apricot & Thyme Galette"
      },
      shortDescription: {
        uk: "Рустикальне вершкове тісто, соковиті абрикоси та делікатна нотка свіжого чебрецю.",
        en: "Rustic flaky butter pastry folded around ripe apricots and a hint of fresh thyme."
      },
      fullDescription: {
        uk: "Лімітована пропозиція сезону: відкритий пиріг із тонким шаруватим краєм, мигдальною подушкою та карамелізованими фруктами.",
        en: "Limited seasonal release: open-faced pastry baked over almond cream with caramelized orchard fruit."
      },
      ingredients: {
        uk: "Свіжі абрикоси, рублене тісто на маслі, мигдальне борошно, тростинний цукор, чебрець.",
        en: "Ripe apricots, flaky butter pastry, almond flour, cane sugar, fresh thyme."
      },
      bakingNote: {
        uk: "Обмежена партія щодня о 10:30",
        en: "Small seasonal batch at 10:30"
      }
    },
    {
      id: "seasonal-raspberry-danish",
      category: "seasonal",
      price: 92,
      featuredOrder: 12,
      image: "assets/images/products/seasonal-raspberry-bun.jpg",
      badge: { uk: "Ягідний сезон", en: "Berry Season" },
      badgeTone: "accent",
      weight: { uk: "125 г · 1 шт.", en: "125 g · 1 pc" },
      name: {
        uk: "Слойка з малиною та маскарпоне",
        en: "Raspberry & Mascarpone Danish"
      },
      shortDescription: {
        uk: "Хрустке листкове тісто з кремом маскарпоне та свіжою садовою малиною.",
        en: "Flaky laminated danish topped with whipped mascarpone cream and fresh raspberries."
      },
      fullDescription: {
        uk: "Ніжна ягідна кислинка малини врівноважує вершковий сир маскарпоне та хрустку основу з листкового тіста.",
        en: "Bright garden raspberries balanced with velvety mascarpone cheese over crisp caramelized pastry."
      },
      ingredients: {
        uk: "Листкове тісто на маслі, сир маскарпоне, свіжа малина, ваніль, цукрова пудра.",
        en: "Laminated butter pastry, mascarpone cheese, fresh raspberries, vanilla, icing sugar."
      },
      bakingNote: {
        uk: "Ранкова та денна партії",
        en: "Morning & afternoon batches"
      }
    }
  ];

  const I18N = {
    uk: {
      pageTitle: "Тісто & Тепло — крафтова європейська пекарня",
      metaDescription: "Свіжа реміснича випічка на живій заквасці, французькі круасани, булочки з корицею та десерти. Онлайн-замовлення з самовивозом або доставкою.",
      announcement: "Випікаємо щодня з 06:30 · Натуральна закваска та фермерське масло · Демо-версія онлайн-замовлення",
      brandName: "Тісто & Тепло",
      brandTagline: "Реміснича пекарня",
      navHome: "Головна",
      navCatalog: "Каталог",
      navAbout: "Про пекарню",
      navHow: "Як замовити",
      navContacts: "Контакти",
      searchOpenAria: "Відкрити пошук",
      cartAria: "Відкрити кошик",
      cartLabel: "Кошик",
      menuAria: "Відкрити меню",
      searchLabel: "Що саме шукаєте до кави чи на стіл?",
      searchPlaceholder: "Хліб, круасан, кориця, тарт…",
      searchSubmit: "Знайти",
      searchClear: "Скинути",
      heroEyebrow: "Маленька європейська пекарня · Випікаємо щодня",
      heroTitle: "Смак, що <em>починається</em> з тепла",
      heroSubtitle: "Свіжа випічка, натуральні інгредієнти та трохи щастя у кожному шматочку.",
      heroCtaCatalog: "До каталогу",
      heroCtaAbout: "Про пекарню",
      heroNoteTitle: "Щодня зранку",
      heroNoteText: "малі партії на живій заквасці",
      heroSticker: "Зроблено<br>з теплом",
      heroCaptionLeft: "01 / 04",
      heroCaptionRight: "Ранковий хліб із печі",
      scrollCue: "Гортайте та обирайте",
      trust1Title: "Натуральні складники",
      trust1Text: "без штучних покращувачів",
      trust2Title: "Ручне формування",
      trust2Text: "печемо малими партіями",
      trust3Title: "Жива закваска",
      trust3Text: "28 годин тихої ферментації",
      trust4Title: "Зручне отримання",
      trust4Text: "самовивіз або доставка",
      catalogEyebrow: "Щойно з печі",
      catalogTitle: "Що сьогодні пахне найкраще?",
      catalogIntro: "Оберіть хрусткий хліб до сніданку, круасан до кави або ніжний десерт на спільний стіл.",
      catalogSearchPlaceholder: "Пошук за назвою…",
      sortLabel: "Сортування:",
      sortFeatured: "Рекомендовані",
      sortPriceAsc: "Ціна: від нижчої",
      sortPriceDesc: "Ціна: від вищої",
      sortName: "За назвою",
      addToCart: "Додати",
      addedToCart: "Додано",
      detailsBtn: "Детальніше",
      showMore: "Показати всю випічку",
      showLess: "Згорнути каталог",
      catalogBottomHint: "Плануєте особливу подію або велике замовлення?",
      catalogBottomLink: "Напишіть нам",
      emptyCatalog: "За вашим запитом нічого не знайдено. Спробуйте змінити категорію або скинути пошук.",
      foundCount: "Показано позицій: {count}",
      aboutEyebrow: "Наша тепла історія",
      aboutTitle: "Віримо, що <em>справжній смак</em> потребує часу.",
      aboutP1: "«Тісто & Тепло» народилася з любові до тихих європейських ранків, де день починається із запаху карамельної скоринки та щойно звареної кави. Ми надихаємося традиціями невеликих французьких буланжерій та італійських сімейних пекарень.",
      aboutP2: "Кожен буханець замішується вручну з кам’яномеленого борошна, живе на заквасці понад добу та випікається на кам’яному поді невеликими партіями — щоб ви завжди отримували свіжу випічку з натуральних інгредієнтів.",
      aboutCta: "Дізнатися, як замовити",
      aboutBadgeMain: "Малі партії. Жива закваска.",
      aboutBadgeSecondary: "Затишний простір у центрі",
      aboutSignTitle: "Команда «Тісто & Тепло»",
      aboutSignSub: "випікаємо щоранку з 06:30",
      aboutStat1Num: "28 год",
      aboutStat1Text: "ферментації тіста",
      aboutStat2Num: "100%",
      aboutStat2Text: "фермерське масло",
      aboutStat3Num: "06:30",
      aboutStat3Text: "перша випічка з печі",
      bannerEyebrow: "Маленька радість, великий день",
      bannerTitle: "Аромат свіжої випічки <em>залишається з вами.</em>",
      bannerText: "Забронюйте улюблений хліб чи десерти заздалегідь — ми підготуємо замовлення до зручного для вас часу.",
      bannerCta: "Оформити замовлення",
      bannerTag1: "свіжо",
      bannerTag2: "натурально",
      bannerTag3: "з душею",
      howEyebrow: "Без поспіху",
      howTitle: "Як зробити замовлення",
      howIntro: "Три зрозумілі кроки від вибору ароматної випічки до теплого пакунка у ваших руках.",
      step1Title: "Оберіть улюблену випічку",
      step1Text: "Перегляньте каталог, відкрийте деталі складу й додайте до кошика улюблений хліб, круасани чи десерти.",
      step2Title: "Оформіть замовлення",
      step2Text: "Вкажіть контакти, оберіть самовивіз із пекарні або доставку по місту та зручний час отримання.",
      step3Title: "Отримайте свіжу випічку",
      step3Text: "Заберіть теплий крафтовий пакунок у пекарні або зустрічайте нашого кур’єра прямо біля дверей.",
      quoteText: "«Найкращі речі не потребують ускладнень. Іноді достатньо теплого хліба, доброго масла і спокійного ранку.»",
      quoteAuthor: "Філософія пекарні «Тісто & Тепло»",
      orderEyebrow: "Просто та зручно",
      orderTitle: "Оформлення замовлення",
      orderIntro: "Перевірте склад вашого кошика та заповніть деталі отримання. Демонстраційна форма без онлайн-оплати.",
      orderMethodLegend: "Спосіб отримання",
      methodPickupTitle: "Самовивіз із пекарні",
      methodPickupDesc: "Заберіть безкоштовно у зручний час",
      methodDeliveryTitle: "Доставка містом",
      methodDeliveryDesc: "Кур’єр привезе теплим (безкоштовно від 600 грн)",
      fieldName: "Ім’я покупця *",
      fieldNamePlaceholder: "Як до вас звертатися?",
      fieldPhone: "Номер телефону *",
      fieldPhonePlaceholder: "+38 (0__) ___-__-__",
      fieldEmail: "Електронна пошта *",
      fieldEmailPlaceholder: "name@example.com",
      fieldAddress: "Адреса доставки *",
      fieldAddressPlaceholder: "Вулиця, будинок, квартира, під’їзд",
      fieldDate: "Бажана дата *",
      fieldTime: "Бажаний час *",
      fieldTimeSelect: "Оберіть час",
      fieldNote: "Коментар до замовлення",
      fieldNotePlaceholder: "Наприклад: нарізати хліб, додати листівку або зателефонувати за 10 хвилин…",
      orderDisclaimer: "Демонстраційне замовлення: форма перевіряє коректність даних, формує підтвердження та готова до підключення реального API.",
      orderSubmit: "Підтвердити замовлення",
      summaryTitle: "Склад замовлення",
      summaryEmpty: "Ваш кошик зараз порожній. Оберіть випічку у каталозі, щоб оформити замовлення.",
      summaryGoCatalog: "Перейти до каталогу",
      summarySubtotal: "Випічка",
      summaryDelivery: "Доставка",
      summaryDeliveryFree: "Безкоштовно",
      summaryDeliveryPickup: "Самовивіз — 0 грн",
      summaryTotal: "До сплати",
      contactsEyebrow: "Завітайте на запашну каву",
      contactsTitle: "Контакти та доставка",
      contactsIntro: "Наведена адреса, телефон і карта є демонстраційними та легко змінюються під реальну локацію вашої пекарні.",
      contactAddressLabel: "Адреса пекарні",
      contactAddressValue: "м. Львів, вул. Театральна, 18 (демо-адреса)",
      contactHoursLabel: "Години роботи",
      contactHoursValue: "Пн–Сб: 07:00–19:00 · Нд: 08:00–17:00",
      contactPhoneLabel: "Телефон",
      contactEmailLabel: "Електронна пошта",
      contactDeliveryLabel: "Умови доставки",
      contactDeliveryValue: "Щодня з 09:00 до 18:00 · 80 грн (безкоштовно від 600 грн)",
      openMapBtn: "Відкрити на карті",
      mapCardPin: "Тісто & Тепло",
      mapCaptionTitle: "Пекарня у центрі міста",
      mapCaptionSub: "Вул. Театральна, 18 · демонстраційна карта",
      newsletterEyebrow: "Лист із пекарні",
      newsletterTitle: "Нові сезонні рецепти на вашу пошту?",
      newsletterText: "Повідомляємо про вихід лімітованих тартів і теплої святкової випічки. Демо-форма без розсилки.",
      newsletterPlaceholder: "Ваш e-mail",
      newsletterBtn: "Підписатися",
      newsletterSuccess: "Дякуємо! Підписку для {email} успішно зафіксовано (демо).",
      cartTitle: "Кошик",
      cartSubtitle: "Ваш вибір",
      cartEmpty: "Кошик порожній. Додайте свіжий хліб, круасан або десерт із каталогу.",
      cartTotalLabel: "Разом",
      cartNote: "Вартість розраховується автоматично. Кошик зберігається після оновлення сторінки.",
      cartCheckoutBtn: "Перейти до оформлення",
      cartClearBtn: "Очистити кошик",
      dialogIngredients: "Склад:",
      dialogAdd: "Додати до кошика",
      footerDesc: "Маленька європейська пекарня зі свіжою випічкою на живій заквасці, фермерському маслі та теплом ручної праці.",
      footerExplore: "Навігація",
      footerInfo: "Покупцям",
      footerSocial: "Ми у мережі",
      footerCopyright: "© {year} Тісто & Тепло · Демонстраційний інтернет-магазин",
      footerNote: "Чистий HTML5, CSS3 та Vanilla JavaScript",
      footerTop: "Догори ↑",
      toastAdded: "«{name}» додано до кошика",
      toastRemoved: "«{name}» видалено з кошика",
      toastCleared: "Кошик очищено",
      errorEmptyCart: "Додайте хоча б один товар до кошика перед оформленням замовлення.",
      errorName: "Вкажіть ваше ім’я (мінімум 2 символи).",
      errorPhone: "Вкажіть коректний номер телефону.",
      errorEmail: "Перевірте формат електронної пошти.",
      errorAddress: "Для доставки вкажіть вулицю та номер будинку.",
      errorDate: "Оберіть бажану дату отримання.",
      errorTime: "Оберіть зручний час.",
      orderSuccessTitle: "Замовлення #{num} сформовано!",
      orderSuccessSubtitle: "Дякуємо, {name}! Це демонстраційне підтвердження — реальна оплата не списувалася.",
      orderSuccessFulfillmentPickup: "Самовивіз із пекарні: {date} о {time}",
      orderSuccessFulfillmentDelivery: "Доставка за адресою «{address}»: {date} о {time}",
      orderSuccessItems: "Обрані позиції:",
      orderSuccessTotal: "Загальна сума: {total}",
      orderSuccessClose: "Чудово, повернутися до сайту"
    },
    en: {
      pageTitle: "Tisto & Teplo — Artisan European Bakery",
      metaDescription: "Fresh sourdough loaves, French butter croissants, cinnamon rolls, and patisserie tarts baked daily with natural ingredients.",
      announcement: "Baked fresh daily from 06:30 · Natural sourdough & cultured butter · Demo online ordering",
      brandName: "Tisto & Teplo",
      brandTagline: "Artisan Bakery",
      navHome: "Home",
      navCatalog: "Catalog",
      navAbout: "About",
      navHow: "How to Order",
      navContacts: "Contacts",
      searchOpenAria: "Open search",
      cartAria: "Open cart",
      cartLabel: "Cart",
      menuAria: "Toggle menu",
      searchLabel: "What are you craving today?",
      searchPlaceholder: "Sourdough, croissant, cinnamon, tart…",
      searchSubmit: "Search",
      searchClear: "Reset",
      heroEyebrow: "Cosy European Bakery · Baked Every Morning",
      heroTitle: "Taste that <em>begins</em> with warmth",
      heroSubtitle: "Freshly baked goods, honest natural ingredients, and a moment of joy in every slice.",
      heroCtaCatalog: "Explore Catalog",
      heroCtaAbout: "Our Story",
      heroNoteTitle: "Fresh every morning",
      heroNoteText: "small batches on wild starter",
      heroSticker: "Baked<br>with warmth",
      heroCaptionLeft: "01 / 04",
      heroCaptionRight: "Morning hearth loaves",
      scrollCue: "Scroll & explore",
      trust1Title: "Natural Ingredients",
      trust1Text: "zero artificial additives",
      trust2Title: "Hand-Shaped",
      trust2Text: "baked in small batches",
      trust3Title: "Wild Sourdough",
      trust3Text: "28-hour slow fermentation",
      trust4Title: "Easy Pickup",
      trust4Text: "in-store or local delivery",
      catalogEyebrow: "Straight from the Oven",
      catalogTitle: "What smells best today?",
      catalogIntro: "Choose crusty sourdough for breakfast, flaky croissants for coffee, or delicate tarts for sharing.",
      catalogSearchPlaceholder: "Search by name…",
      sortLabel: "Sort by:",
      sortFeatured: "Featured",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      sortName: "Alphabetical",
      addToCart: "Add",
      addedToCart: "Added",
      detailsBtn: "Details",
      showMore: "Show all pastries",
      showLess: "Show less",
      catalogBottomHint: "Planning a celebration or bespoke pastry box?",
      catalogBottomLink: "Write to us",
      emptyCatalog: "No pastries match your filter. Try selecting another category or clearing search.",
      foundCount: "Showing items: {count}",
      aboutEyebrow: "Our Warm Story",
      aboutTitle: "We believe <em>true flavor</em> begins with time.",
      aboutP1: "Tisto & Teplo was born from a love for unhurried European mornings—where the day starts with caramelized crusts and freshly brewed coffee, inspired by French boulangeries and Italian family bakeries.",
      aboutP2: "Every loaf is mixed by hand from stone-milled flour, fermented naturally for over 24 hours, and stone-deck baked in small batches for honest daily freshness.",
      aboutCta: "See how ordering works",
      aboutBadgeMain: "Small batches. Wild starter.",
      aboutBadgeSecondary: "Warm neighbourhood space",
      aboutSignTitle: "Tisto & Teplo Bakers",
      aboutSignSub: "baking daily from 06:30",
      aboutStat1Num: "28 hrs",
      aboutStat1Text: "dough fermentation",
      aboutStat2Num: "100%",
      aboutStat2Text: "cultured butter",
      aboutStat3Num: "06:30",
      aboutStat3Text: "first warm batch",
      bannerEyebrow: "Small Pleasure, Big Day",
      bannerTitle: "The aroma of warm bread <em>stays with you.</em>",
      bannerText: "Reserve your favourite loaves and pastries ahead of time for effortless pickup or city delivery.",
      bannerCta: "Place an Order",
      bannerTag1: "fresh",
      bannerTag2: "natural",
      bannerTag3: "handmade",
      howEyebrow: "Unhurried",
      howTitle: "How to Order",
      howIntro: "Three simple steps from choosing warm pastries to enjoying them at your table.",
      step1Title: "Choose your favourites",
      step1Text: "Browse our categories, inspect ingredients, and add sourdough, croissants, or tarts to your cart.",
      step2Title: "Complete your details",
      step2Text: "Select bakery pickup or city delivery and pick your preferred date and time slot.",
      step3Title: "Enjoy fresh pastries",
      step3Text: "Collect your warm kraft bag at the counter or welcome our courier at your doorstep.",
      quoteText: "“The best things do not need to be complicated. Sometimes warm bread, good butter, and a quiet morning are enough.”",
      quoteAuthor: "Philosophy of Tisto & Teplo",
      orderEyebrow: "Simple & Convenient",
      orderTitle: "Checkout",
      orderIntro: "Review your basket and choose pickup or delivery details. Demonstration checkout without real payment.",
      orderMethodLegend: "Fulfillment Method",
      methodPickupTitle: "Bakery Pickup",
      methodPickupDesc: "Free collection at your chosen time",
      methodDeliveryTitle: "City Delivery",
      methodDeliveryDesc: "Delivered warm (free over 600 UAH)",
      fieldName: "Customer Name *",
      fieldNamePlaceholder: "Your name",
      fieldPhone: "Phone Number *",
      fieldPhonePlaceholder: "+38 (0__) ___-__-__",
      fieldEmail: "Email Address *",
      fieldEmailPlaceholder: "name@example.com",
      fieldAddress: "Delivery Address *",
      fieldAddressPlaceholder: "Street, building, apartment",
      fieldDate: "Preferred Date *",
      fieldTime: "Preferred Time *",
      fieldTimeSelect: "Choose a time",
      fieldNote: "Order Note",
      fieldNotePlaceholder: "e.g., slice the bread, include a gift note, or call upon arrival…",
      orderDisclaimer: "Demo order form: validates all inputs, renders confirmation, and includes an integration hook for a real backend.",
      orderSubmit: "Confirm Order",
      summaryTitle: "Order Summary",
      summaryEmpty: "Your cart is currently empty. Add freshly baked goods from the catalog to proceed.",
      summaryGoCatalog: "Browse Catalog",
      summarySubtotal: "Pastries",
      summaryDelivery: "Delivery",
      summaryDeliveryFree: "Free",
      summaryDeliveryPickup: "Pickup — 0 UAH",
      summaryTotal: "Total",
      contactsEyebrow: "Drop by for Coffee",
      contactsTitle: "Contacts & Delivery",
      contactsIntro: "Sample address, phone, and neighborhood map below can be easily swapped with your real bakery details.",
      contactAddressLabel: "Bakery Address",
      contactAddressValue: "18 Teatralna St, Lviv (Demo Address)",
      contactHoursLabel: "Opening Hours",
      contactHoursValue: "Mon–Sat: 07:00–19:00 · Sun: 08:00–17:00",
      contactPhoneLabel: "Phone",
      contactEmailLabel: "Email",
      contactDeliveryLabel: "Delivery Info",
      contactDeliveryValue: "Daily 09:00–18:00 · 80 UAH (free from 600 UAH)",
      openMapBtn: "Open on Map",
      mapCardPin: "Tisto & Teplo",
      mapCaptionTitle: "Old Town Bakery",
      mapCaptionSub: "18 Teatralna St · demo map",
      newsletterEyebrow: "Notes from the Oven",
      newsletterTitle: "Seasonal recipes in your inbox?",
      newsletterText: "Hear when limited fruit tarts and holiday loaves come out. Demo form without sending emails.",
      newsletterPlaceholder: "Your email address",
      newsletterBtn: "Subscribe",
      newsletterSuccess: "Thank you! Subscribed {email} in demo mode.",
      cartTitle: "Your Cart",
      cartSubtitle: "Selected Items",
      cartEmpty: "Your cart is empty. Pick something warm from our catalog.",
      cartTotalLabel: "Total",
      cartNote: "Calculated automatically. Saved across page reloads.",
      cartCheckoutBtn: "Proceed to Checkout",
      cartClearBtn: "Clear Cart",
      dialogIngredients: "Ingredients:",
      dialogAdd: "Add to Cart",
      footerDesc: "A warm European bakery crafting daily sourdough, laminated pastries, and seasonal tarts from honest ingredients.",
      footerExplore: "Explore",
      footerInfo: "Information",
      footerSocial: "Follow Us",
      footerCopyright: "© {year} Tisto & Teplo · Demo Online Bakery",
      footerNote: "Pure HTML5, CSS3 & Vanilla JavaScript",
      footerTop: "Back to top ↑",
      toastAdded: "Added “{name}” to cart",
      toastRemoved: "Removed “{name}” from cart",
      toastCleared: "Cart cleared",
      errorEmptyCart: "Please add at least one item to your cart before placing an order.",
      errorName: "Please enter your name (at least 2 characters).",
      errorPhone: "Please enter a valid phone number.",
      errorEmail: "Please enter a valid email address.",
      errorAddress: "Please enter your street and building number for delivery.",
      errorDate: "Please select your preferred date.",
      errorTime: "Please choose a preferred time slot.",
      orderSuccessTitle: "Order #{num} Confirmed!",
      orderSuccessSubtitle: "Thank you, {name}! This is a demonstration confirmation — no real payment was processed.",
      orderSuccessFulfillmentPickup: "Bakery pickup: {date} at {time}",
      orderSuccessFulfillmentDelivery: "Delivery to “{address}”: {date} at {time}",
      orderSuccessItems: "Ordered items:",
      orderSuccessTotal: "Order total: {total}",
      orderSuccessClose: "Wonderful, back to bakery"
    }
  };

  return {
    CONFIG,
    CATEGORIES,
    PRODUCTS,
    I18N
  };
})();
