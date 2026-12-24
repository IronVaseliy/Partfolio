/* ==========================================================================
   i18n.js — tiny translation layer (EN · DE · FR)
   --------------------------------------------------------------------------
   HOW TO ADD / EDIT TEXT
   1. Put  data-i18n="some.key"  on any element in index.html.
      (add  data-i18n-attr="placeholder"  to translate an attribute instead).
   2. Add "some.key" to every language below. Missing keys fall back to English.
   Product names/descriptions can be translated by adding an `i18n` object to a
   product in products.js (see README).
   ========================================================================== */
(function () {
  'use strict';

  window.Firn = window.Firn || {};

  const STORAGE_KEY = 'firn.lang';
  const SUPPORTED = ['en', 'de', 'fr'];

  const dictionary = {
    en: {
      'nav.home': 'Home',
      'nav.menu': 'Menu',
      'nav.story': 'Our Story',
      'nav.experience': 'Experience',
      'nav.reservation': 'Reservation',
      'nav.location': 'Location',
      'cta.book': 'Book a table',

      'hero.eyebrow': 'Alpine Café · Engadin · 2,184 m',
      'hero.title': 'Coffee above <em>the clouds.</em>',
      'hero.lead': 'A quiet place in the Swiss Alps, where every cup comes with a view.',
      'hero.cta1': 'Explore the Menu',
      'hero.cta2': 'Discover Our Café',

      'menu.eyebrow': 'The Menu',
      'menu.title': 'Baked at dawn, <em>brewed to the view.</em>',
      'menu.lead': 'Everything is made in our small kitchen from mountain dairy, local grains and carefully roasted beans. Choose a favourite and we’ll bring it to your window seat.',
      'menu.searchLabel': 'Search the menu',
      'menu.searchPh': 'Search the menu…',
      'menu.sortLabel': 'Sort by',
      'sort.featured': 'Featured',
      'sort.priceAsc': 'Price: low to high',
      'sort.priceDesc': 'Price: high to low',
      'sort.name': 'Name: A–Z',

      'cat.all': 'All',
      'cat.coffee': 'Coffee',
      'cat.tea': 'Tea',
      'cat.hot': 'Hot Drinks',
      'cat.cold': 'Cold Drinks',
      'cat.pastries': 'Pastries',
      'cat.desserts': 'Desserts',
      'cat.breakfast': 'Breakfast',

      'ui.add': 'Add',
      'ui.added': 'Added',
      'ui.details': 'Details',
      'ui.addToCart': 'Add to cart',
      'ui.showing': 'Showing {n} of {total}',
      'ui.item': 'item',
      'ui.items': 'items',

      'story.eyebrow': 'Our Story',
      'story.title': 'A little escape <em>in the mountains.</em>',
      'story.p1': 'Firn began with a thermos, a wooden bench and a view we couldn’t stop looking at. Today it’s a small timber café at 2,184 metres, where the air is thin, the light is soft and nobody is in a hurry.',
      'story.p2': 'We roast in small batches, bake before the first cable car arrives and pour every cup slowly. Our butter comes from the valley, our herbs from the slope behind the house — and the rest we simply borrow from the mountains: calm, clarity and a little bit of snow.',

      'experience.eyebrow': 'Experience',
      'experience.title': 'Windows made <em>for mountains.</em>',
      'experience.lead': 'Fourteen metres of glass, larch-wood tables and a fireplace that crackles all winter. Sit down, take a breath — the view will do the rest.',

      'reservation.eyebrow': 'Reservation',
      'reservation.title': 'Save a seat <em>by the window.</em>',
      'reservation.lead': 'Tell us when you’re coming and we’ll keep the best view for you. Window tables are popular on sunny weekends.',
      'form.name': 'Name',
      'form.email': 'Email',
      'form.phone': 'Phone',
      'form.date': 'Date',
      'form.time': 'Time',
      'form.guests': 'Number of guests',
      'form.note': 'Additional note',
      'form.submit': 'Request a table',

      'location.eyebrow': 'Location',
      'location.title': 'Find us <em>up high.</em>',
      'location.lead': 'Ten minutes on foot from the Alp Languard chairlift, with a long view over the Engadin valley. Demo location — Firn is a fictional café.',

      'cart.title': 'Your order',
      'cart.total': 'Total',
      'cart.hint': 'Pay at the café · prices include VAT',
      'cart.checkout': 'Checkout (demo)',
      'cart.clear': 'Clear cart',
      'cart.emptyTitle': 'Your cart is empty',
      'cart.emptyText': 'A croissant is never a bad idea.',
      'cart.browse': 'Browse the menu',
      'cart.demoToast': 'Demo only — no order is placed.'
    },

    de: {
      'nav.home': 'Start',
      'nav.menu': 'Karte',
      'nav.story': 'Unsere Geschichte',
      'nav.experience': 'Erlebnis',
      'nav.reservation': 'Reservation',
      'nav.location': 'Standort',
      'cta.book': 'Tisch reservieren',

      'hero.eyebrow': 'Alpencafé · Engadin · 2’184 m',
      'hero.title': 'Kaffee über <em>den Wolken.</em>',
      'hero.lead': 'Ein ruhiger Ort in den Schweizer Alpen, an dem jede Tasse mit Aussicht serviert wird.',
      'hero.cta1': 'Zur Karte',
      'hero.cta2': 'Unser Café entdecken',

      'menu.eyebrow': 'Die Karte',
      'menu.title': 'Bei Sonnenaufgang gebacken, <em>mit Aussicht gebrüht.</em>',
      'menu.lead': 'Alles entsteht in unserer kleinen Küche aus Bergmilch, regionalem Getreide und sorgfältig gerösteten Bohnen. Wählen Sie Ihren Favoriten – wir bringen ihn an Ihren Fensterplatz.',
      'menu.searchLabel': 'Karte durchsuchen',
      'menu.searchPh': 'Karte durchsuchen…',
      'menu.sortLabel': 'Sortieren nach',
      'sort.featured': 'Empfohlen',
      'sort.priceAsc': 'Preis: aufsteigend',
      'sort.priceDesc': 'Preis: absteigend',
      'sort.name': 'Name: A–Z',

      'cat.all': 'Alle',
      'cat.coffee': 'Kaffee',
      'cat.tea': 'Tee',
      'cat.hot': 'Heissgetränke',
      'cat.cold': 'Kaltgetränke',
      'cat.pastries': 'Gebäck',
      'cat.desserts': 'Desserts',
      'cat.breakfast': 'Frühstück',

      'ui.add': 'Hinzufügen',
      'ui.added': 'Hinzugefügt',
      'ui.details': 'Details',
      'ui.addToCart': 'In den Warenkorb',
      'ui.showing': '{n} von {total} angezeigt',
      'ui.item': 'Artikel',
      'ui.items': 'Artikel',

      'story.eyebrow': 'Unsere Geschichte',
      'story.title': 'Eine kleine Auszeit <em>in den Bergen.</em>',
      'story.p1': 'Firn begann mit einer Thermosflasche, einer Holzbank und einer Aussicht, von der wir nicht genug bekamen. Heute ist es ein kleines Holzcafé auf 2’184 Metern, wo die Luft dünn, das Licht weich und niemand in Eile ist.',
      'story.p2': 'Wir rösten in kleinen Chargen, backen vor der ersten Gondel und giessen jede Tasse langsam auf. Die Butter stammt aus dem Tal, die Kräuter vom Hang hinter dem Haus – den Rest leihen wir uns von den Bergen: Ruhe, Klarheit und ein bisschen Schnee.',

      'experience.eyebrow': 'Erlebnis',
      'experience.title': 'Fenster, gemacht <em>für Berge.</em>',
      'experience.lead': 'Vierzehn Meter Glas, Tische aus Lärchenholz und ein Kamin, der den ganzen Winter knistert. Setzen Sie sich, atmen Sie durch – den Rest erledigt die Aussicht.',

      'reservation.eyebrow': 'Reservation',
      'reservation.title': 'Ein Platz <em>am Fenster.</em>',
      'reservation.lead': 'Sagen Sie uns, wann Sie kommen, und wir halten die beste Aussicht für Sie frei. Fenstertische sind an sonnigen Wochenenden gefragt.',
      'form.name': 'Name',
      'form.email': 'E-Mail',
      'form.phone': 'Telefon',
      'form.date': 'Datum',
      'form.time': 'Uhrzeit',
      'form.guests': 'Anzahl Gäste',
      'form.note': 'Zusätzliche Notiz',
      'form.submit': 'Tisch anfragen',

      'location.eyebrow': 'Standort',
      'location.title': 'Hoch oben <em>zu finden.</em>',
      'location.lead': 'Zehn Gehminuten von der Sesselbahn Alp Languard entfernt, mit weitem Blick über das Engadin. Demo-Standort – Firn ist ein fiktives Café.',

      'cart.title': 'Ihre Bestellung',
      'cart.total': 'Total',
      'cart.hint': 'Bezahlung im Café · Preise inkl. MwSt.',
      'cart.checkout': 'Zur Kasse (Demo)',
      'cart.clear': 'Warenkorb leeren',
      'cart.emptyTitle': 'Ihr Warenkorb ist leer',
      'cart.emptyText': 'Ein Gipfeli geht immer.',
      'cart.browse': 'Zur Karte',
      'cart.demoToast': 'Nur Demo – es wird keine Bestellung aufgegeben.'
    },

    fr: {
      'nav.home': 'Accueil',
      'nav.menu': 'Carte',
      'nav.story': 'Notre histoire',
      'nav.experience': 'Expérience',
      'nav.reservation': 'Réservation',
      'nav.location': 'Accès',
      'cta.book': 'Réserver une table',

      'hero.eyebrow': 'Café alpin · Engadine · 2 184 m',
      'hero.title': 'Du café <em>au-dessus des nuages.</em>',
      'hero.lead': 'Un lieu paisible dans les Alpes suisses, où chaque tasse se déguste avec une vue.',
      'hero.cta1': 'Découvrir la carte',
      'hero.cta2': 'Découvrir notre café',

      'menu.eyebrow': 'La carte',
      'menu.title': 'Cuit à l’aube, <em>infusé face aux sommets.</em>',
      'menu.lead': 'Tout est préparé dans notre petite cuisine avec du lait de montagne, des céréales locales et des grains soigneusement torréfiés. Choisissez votre favori, nous l’apportons à votre table près de la fenêtre.',
      'menu.searchLabel': 'Rechercher dans la carte',
      'menu.searchPh': 'Rechercher dans la carte…',
      'menu.sortLabel': 'Trier par',
      'sort.featured': 'Sélection',
      'sort.priceAsc': 'Prix croissant',
      'sort.priceDesc': 'Prix décroissant',
      'sort.name': 'Nom : A–Z',

      'cat.all': 'Tout',
      'cat.coffee': 'Café',
      'cat.tea': 'Thé',
      'cat.hot': 'Boissons chaudes',
      'cat.cold': 'Boissons froides',
      'cat.pastries': 'Viennoiseries',
      'cat.desserts': 'Desserts',
      'cat.breakfast': 'Petit-déjeuner',

      'ui.add': 'Ajouter',
      'ui.added': 'Ajouté',
      'ui.details': 'Détails',
      'ui.addToCart': 'Ajouter au panier',
      'ui.showing': '{n} sur {total} affichés',
      'ui.item': 'article',
      'ui.items': 'articles',

      'story.eyebrow': 'Notre histoire',
      'story.title': 'Une petite évasion <em>en montagne.</em>',
      'story.p1': 'Firn est né d’une bouteille thermos, d’un banc en bois et d’une vue que nous ne pouvions cesser d’admirer. Aujourd’hui, c’est un petit café en bois à 2 184 mètres, où l’air est rare, la lumière douce et personne n’est pressé.',
      'story.p2': 'Nous torréfions en petites quantités, cuisons avant la première télécabine et versons chaque tasse lentement. Le beurre vient de la vallée, les herbes de la pente derrière la maison — le reste, nous l’empruntons aux montagnes : le calme, la clarté et un peu de neige.',

      'experience.eyebrow': 'Expérience',
      'experience.title': 'Des fenêtres faites <em>pour les montagnes.</em>',
      'experience.lead': 'Quatorze mètres de verre, des tables en mélèze et une cheminée qui crépite tout l’hiver. Asseyez-vous, respirez — la vue fait le reste.',

      'reservation.eyebrow': 'Réservation',
      'reservation.title': 'Une place <em>près de la fenêtre.</em>',
      'reservation.lead': 'Dites-nous quand vous venez et nous garderons la plus belle vue pour vous. Les tables près des fenêtres sont prisées les week-ends ensoleillés.',
      'form.name': 'Nom',
      'form.email': 'E-mail',
      'form.phone': 'Téléphone',
      'form.date': 'Date',
      'form.time': 'Heure',
      'form.guests': 'Nombre de personnes',
      'form.note': 'Remarque supplémentaire',
      'form.submit': 'Demander une table',

      'location.eyebrow': 'Accès',
      'location.title': 'Retrouvez-nous <em>là-haut.</em>',
      'location.lead': 'À dix minutes à pied du télésiège d’Alp Languard, avec une vue dégagée sur la vallée de l’Engadine. Lieu fictif — Firn est un café imaginaire.',

      'cart.title': 'Votre commande',
      'cart.total': 'Total',
      'cart.hint': 'Paiement au café · TVA incluse',
      'cart.checkout': 'Commander (démo)',
      'cart.clear': 'Vider le panier',
      'cart.emptyTitle': 'Votre panier est vide',
      'cart.emptyText': 'Un croissant est toujours une bonne idée.',
      'cart.browse': 'Voir la carte',
      'cart.demoToast': 'Démo uniquement — aucune commande n’est passée.'
    }
  };

  let current = 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) current = saved;
  } catch (e) { /* storage unavailable */ }

  function t(key, vars) {
    let text = (dictionary[current] && dictionary[current][key]) || dictionary.en[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { text = text.replace('{' + k + '}', vars[k]); });
    return text;
  }

  function apply(root) {
    (root || document).querySelectorAll('[data-i18n]').forEach((el) => {
      const value = t(el.dataset.i18n);
      if (el.dataset.i18nAttr) el.setAttribute(el.dataset.i18nAttr, value);
      else el.innerHTML = value;
    });
    document.documentElement.lang = current;
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === current));
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang) || lang === current) return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  Firn.i18n = {
    t,
    apply,
    setLang,
    get lang() { return current; },
    supported: SUPPORTED
  };
})();
