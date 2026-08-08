/**
 * SYA CARRIÈRE ET MINE - Centralized CMS Store
 * LocalStorage driven dynamic data engine for 100% full site control.
 */

const DEFAULT_CMS_DATA = {
  settings: {
    siteName: "SYA CARRIÈRE ET MINE",
    slogan: "L'EXPERT DES MATÉRIAUX DE CONSTRUCTION AU BURKINA FASO",
    promoter: "Ibrahim SANON",
    phoneMain: "+226 54 57 30 06",
    phoneSecondary: "+226 70 00 00 00",
    emailMain: "contact@syaminecarriere.com",
    addressMain: "Route Nationale N°1 (RN1, Axe Bobo - Ouaga), Bobo-Dioulasso, Burkina Faso",
    addressOffice: "Ouagadougou & Bobo-Dioulasso, Burkina Faso",
    hours: "Lundi - Samedi : 07h00 - 18h00 (Service Continu)",
    investment: "2,5 Milliards FCFA",
    capacity: "200 tonnes / heure",
    facebookUrl: "https://facebook.com",
    linkedinUrl: "https://linkedin.com",
    whatsappUrl: "https://wa.me/22654573006"
  },
  stats: [
    { id: "stat_1", value: "200 T/H", label: "Capacité de Production de Granite" },
    { id: "stat_2", value: "2,5 Mds FCFA", label: "Investissement Industriel" },
    { id: "stat_3", value: "RN1 Bobo", label: "Site Stratégique (Hauts-Bassins)" },
    { id: "stat_4", value: "100%", label: "Expertise Nationale Burkinabè" }
  ],
  heroSlides: [
    {
      id: "slide_1",
      eyebrow: "BIENVENUE CHEZ SYA CARRIÈRE ET MINE",
      title: "EXTRACTEUR & FOURNISSEUR MAJEUR DE GRANITE AU BURKINA FASO",
      description: "SYA Carrière & Mine s’engage à fournir des matériaux de qualité pour accompagner la croissance des infrastructures et bâtir un avenir durable.",
      image: "images/hero_quarry.jpg",
      ctaText: "DÉCOUVRIR NOS ACTIVITÉS",
      ctaLink: "pages/activites.html"
    },
    {
      id: "slide_2",
      eyebrow: "PRODUCTION NATIONALE INDUSTRIELLE",
      title: "200 TONNES DE GRANITE TRAITÉ PAR HEURE SUR LA RN1 BOBO",
      description: "Notre complexe industriel de pointe répond aux besoins en granulats des plus grands chantiers routiers et de BTP des Hauts-Bassins.",
      image: "images/hero_quarry_2.jpg",
      ctaText: "NOS PRODUITS & GRANULATS",
      ctaLink: "pages/activites.html"
    },
    {
      id: "slide_3",
      eyebrow: "EXPERTISE 100% BURKINABÈ",
      title: "UN INVESTISSEMENT STRATÉGIQUE DE PLUS DE 2,5 MILLIARDS FCFA",
      description: "Soutenue par son promoteur Ibrahim SANON et inaugurée par le Ministère des Mines, SYA garantit la souveraineté en matériaux de construction.",
      image: "images/hero_quarry_3.jpg",
      ctaText: "DEMANDER UN DEVIS",
      ctaLink: "pages/contact.html"
    }
  ],
  articles: [
    {
      id: "article-1",
      title: "Lancement officiel des activités de SYA Carrière et Mine à Bobo-Dioulasso",
      date: "2026-03-02",
      formattedDate: "2 Mars 2026",
      category: "Événement Officiel",
      excerpt: "Inauguration officielle de la carrière par le Ministre de l'Énergie, des Mines et des Carrières, Yacouba Zabré GOUBA, et le promoteur Ibrahim SANON sur la RN1.",
      image: "images/news-1.svg",
      content: "C’est en présence de nombreuses autorités ministérielles, régionales et coutumières que SYA Carrière et Mine a démarré officiellement ses activités à Bobo-Dioulasso le 2 mars 2026, marqueur fort de l'essor industriel du secteur minier au Burkina Faso.\n\nLa cérémonie officielle s'est déroulée sur le site d'exploitation situé sur la Route Nationale N°1 (RN1, axe Bobo - Ouagadougou). L'événement a été présidé par le Ministre Yacouba Zabré GOUBA.",
      published: true,
      link: "pages/article-1.html"
    },
    {
      id: "article-2",
      title: "Un investissement de 2,5 Milliards FCFA pour produire 200 tonnes de granite / heure",
      date: "2026-02-28",
      formattedDate: "28 Février 2026",
      category: "Investissement & Industrie",
      excerpt: "Déploiement d'une unité industrielle de concassage et de tri de haute technologie sur l'axe Bobo-Ouagadougou pour répondre aux besoins nationaux.",
      image: "images/news-2.svg",
      content: "Pour répondre aux défis de l'urbanisation et du développement routier, SYA Carrière et Mine a déployé un équipement d'extraction et de transformation de haute technologie estimé à plus de 2,5 milliards de FCFA.",
      published: true,
      link: "pages/article-2.html"
    },
    {
      id: "article-3",
      title: "Soutien stratégique aux grands chantiers d'infrastructures des Hauts-Bassins",
      date: "2026-02-15",
      formattedDate: "15 Février 2026",
      category: "Infrastructures & Région",
      excerpt: "Fourniture de granulats de haute qualité pour le Stade de Léguéma, le réseau routier de la RN1 et l'assainissement urbain à Bobo-Dioulasso.",
      image: "images/news-3.svg",
      content: "Implantée au cœur de la région des Hauts-Bassins, SYA Carrière et Mine se positionne comme un partenaire clé de la modernisation urbaine et de la souveraineté en matériaux de construction au Burkina Faso.",
      published: true,
      link: "pages/article-3.html"
    }
  ],
  activities: [
    {
      id: "act-1",
      title: "EXTRACTION & MINAGE",
      description: "Extraction responsable de roche granitique saine par tirs de mine contrôlés respectant la réglementation environnementale et la sécurité des sols.",
      icon: "⛏️"
    },
    {
      id: "act-2",
      title: "TRAITEMENT & CONCASSAGE",
      description: "Unité industrielle capable de fournir 200T/H avec concassage primaire, secondaire et criblage étagé de toutes catégories de graviers.",
      icon: "⚙️"
    },
    {
      id: "act-3",
      title: "TRANSPORT & LOGISTIQUE",
      description: "Flotte de camion-bennes lourds assurant la livraison directe sur vos chantiers routiers, BTP et génie civil dans toute la région.",
      icon: "🚛"
    },
    {
      id: "act-4",
      title: "QUALITÉ & LABORATOIRE",
      description: "Essais granulométriques rigoureux et contrôles de dureté Los Angeles / Micro-Deval pour garantir la résistance mécanique maximale.",
      icon: "🔬"
    }
  ],
  products: [
    { id: "p1", name: "Gravier 0/5 (Sable de concassage)", density: 1.5, basePrice: 6500, description: "Pour mortier, dallage, pavés et enrobés bitumineux." },
    { id: "p2", name: "Gravier 5/15 (Mignonette béton)", density: 1.6, basePrice: 7500, description: "Pour béton armé courant, briques et préfabrication." },
    { id: "p3", name: "Gravier 15/25 (Gravier béton armé)", density: 1.65, basePrice: 8000, description: "Idéal pour fondations lourdes, dalles et ouvrages d'art." },
    { id: "p4", name: "Tout-Venant 0/30 (Grave non traitée)", density: 1.8, basePrice: 5500, description: "Pour couche de roulement, remblais et assise de chaussée." },
    { id: "p5", name: "Moellons & Blockaus Granite", density: 2.0, basePrice: 9000, description: "Pour murs de tènement, gabions et enrochements de protection." }
  ],
  deliveryZones: [
    { id: "z1", name: "Bobo-Dioulasso (Centre Ville & Périphérie)", distanceKm: 15, pricePerTon: 2000 },
    { id: "z2", name: "Axe RN1 Bobo - Léguéma / Péni", distanceKm: 30, pricePerTon: 3000 },
    { id: "z3", name: "Axe Bobo - Banfora / Orodara", distanceKm: 85, pricePerTon: 5500 },
    { id: "z4", name: "Axe Bobo - Houndé / Boromo", distanceKm: 150, pricePerTon: 8500 },
    { id: "z5", name: "Ouagadougou & Région du Centre", distanceKm: 360, pricePerTon: 15000 }
  ],
  gallery: [
    { id: "g1", title: "Complexe de concassage 200T/H", category: "Équipements de carrière", type: "photo", image: "images/hero_quarry.jpg", date: "2026-03-02", description: "Complexe industriel de concassage primaire, secondaire et criblage étagé de 200 tonnes par heure." },
    { id: "g2", title: "Chargeuse lourde & Engins de terrassement", category: "Équipements de carrière", type: "photo", image: "images/hero_quarry_2.jpg", date: "2026-03-01", description: "Chargeuses de forte capacité et pelles hydrauliques dédiées à la manutention des blocs de roche." },
    { id: "g3", title: "Perforatrice hydraulique de forage", category: "Équipements de carrière", type: "photo", image: "images/activity-1.svg", date: "2026-02-28", description: "Unité de forage de haute précision pour préparer les tirs de mine en fosse." },
    { id: "g4", title: "Pont-bascule certifié & Poste de pesée", category: "Équipements de carrière", type: "photo", image: "images/activity-4.svg", date: "2026-02-25", description: "Pont-bascule métrologique 100 tonnes garantissant un pesage exact et rapide des camions bennes." },

    { id: "g5", title: "Stock de Gravier 15/25 pour béton armé", category: "Stocks de granulats", type: "photo", image: "images/activity-3.svg", date: "2026-02-20", description: "Gravier lavé et calibré 15/25 idéal pour les dalles, poteaux et fondations d'ouvrages lourds." },
    { id: "g6", title: "Stock Sable de concassage 0/5", category: "Stocks de granulats", type: "photo", image: "images/hero_quarry_3.jpg", date: "2026-02-18", description: "Sable de roche 0/5 anguleux assurant une excellente accroche pour mortiers et enrobés." },
    { id: "g7", title: "Stock Mignonette 5/15 pour préfabrication", category: "Stocks de granulats", type: "photo", image: "images/activity-2.svg", date: "2026-02-15", description: "Gravillon 5/15 calibré pour parpaings de ciment, bordures de trottoir et produits préfabriqués." },
    { id: "g8", title: "Moellons de granite & Enrochements", category: "Stocks de granulats", type: "photo", image: "images/environment.svg", date: "2026-02-12", description: "Blocs de roche massive réservés à la protection des berges, d'ouvrages d'art et murs de soutènement." },

    { id: "g9", title: "Fourniture pour le chantier de la RN1", category: "Chantiers en cours", type: "photo", image: "images/hero_quarry_3.jpg", date: "2026-03-02", description: "Rotation continue de nos camions semi-remorques pour la réhabilitation de la Route Nationale 1." },
    { id: "g10", title: "Voirie & Assainissement urbain à Bobo", category: "Chantiers en cours", type: "photo", image: "images/news-1.svg", date: "2026-02-27", description: "Fourniture de Tout-Venant 0/30 pour la couche de fondation des artères urbaines de Bobo-Dioulasso." },
    { id: "g11", title: "Infrastructures au Stade de Léguéma", category: "Chantiers en cours", type: "photo", image: "images/news-2.svg", date: "2026-02-22", description: "Livraison de granulats certifiés pour les voiles en béton armé et tribunes du complexe sportif." },
    { id: "g12", title: "Construction de ponts & dalots BTP", category: "Chantiers en cours", type: "photo", image: "images/news-3.svg", date: "2026-02-18", description: "Projet de génie civil et d'ouvrages d'art dans les Hauts-Bassins approvisionnés par SYA." }
  ],
  documents: [
    { id: "doc1", title: "Catalogue Officiel des Granulats SYA 2026", category: "Catalogue", fileSize: "2.4 Mo", format: "PDF", link: "#", description: "Spécifications complètes des fractions granulométriques, densités et prix indicatifs." },
    { id: "doc2", title: "Fiche d'Essais Laboratoire Dureté Los Angeles & Micro-Deval", category: "Certifications", fileSize: "1.8 Mo", format: "PDF", link: "#", description: "Procès-verbal de conformité aux normes BTP pour les granulats de granite." },
    { id: "doc3", title: "Charte Sécurité, Hygiène & Environnement (HSE)", category: "HSE & Sécurité", fileSize: "1.2 Mo", format: "PDF", link: "#", description: "Engagements de SYA Carrière & Mine pour la protection de l'environnement et de la biodiversité." },
    { id: "doc4", title: "Formulaire de Candidature & Recrutement RH", category: "Recrutement", fileSize: "850 Ko", format: "PDF", link: "#", description: "Formulaire officiel pour candidater aux postes d'opérateurs d'engins, chauffeurs et ingénieurs mines." }
  ],
  quotes: [
    {
      id: "dev_1720000001",
      date: "2026-08-07 14:20",
      client_name: "Entreprise SOGEA-SATOM Burkina",
      phone: "+226 70 25 11 22",
      email: "logistique.bobo@sogea-satom.com",
      project_type: "Chantier Routier RN1",
      material: "Gravier 15/25 (Gravier béton armé)",
      quantity: 2500,
      unit: "Tonnes",
      delivery_mode: "Livraison par camion benne SYA (10 roues)",
      delivery_zone: "Axe RN1 Bobo - Léguéma / Péni",
      address: "Chantier RN1 PK 18",
      estimated_material: 20000000,
      estimated_transport: 7500000,
      estimated_total: 27500000,
      status: "En cours",
      notes: "Demande prioritaire pour le revêtement de chaussée."
    },
    {
      id: "dev_1720000002",
      date: "2026-08-06 09:15",
      client_name: "Kaboré Issa (BTP & Immobilière)",
      phone: "+226 54 00 11 99",
      email: "kabore.immo@gmail.com",
      project_type: "Construction Immobilière",
      material: "Gravier 5/15 (Mignonette béton)",
      quantity: 150,
      unit: "Tonnes",
      delivery_mode: "Livraison par camion benne SYA (10 roues)",
      delivery_zone: "Bobo-Dioulasso (Centre Ville & Périphérie)",
      address: "Secteur 22 Bobo-Dioulasso",
      estimated_material: 1125000,
      estimated_transport: 300000,
      estimated_total: 1425000,
      status: "Nouveau",
      notes: "Pour dalles en béton armé."
    }
  ],
  messages: [
    {
      id: "msg_101",
      date: "2026-08-05 10:14",
      name: "Samba Traoré (Entreprise BTP Guiriko)",
      email: "straore@btp-guiriko.bf",
      phone: "+226 76 12 34 56",
      subject: "Demande de cotation 5000 tonnes de gravier 15/25",
      message: "Bonjour SYA Carrière, nous avons un chantier d'assainissement sur la voie de Léguéma. Quel est votre tarif à la tonne pour 5000 tonnes de gravier 15/25 livrées sur site ?",
      status: "Non lu"
    },
    {
      id: "msg_102",
      date: "2026-08-02 15:30",
      name: "Dramane Ouédraogo",
      email: "d.ouedraogo@construction.bf",
      phone: "+226 65 99 88 77",
      subject: "Partenariat fourniture régulier gravier béton",
      message: "Félicitations pour le lancement officiel ! Nous souhaitons établir un contrat cadre annuel de fourniture de granulats pour nos programmes immobiliers à Bobo.",
      status: "Traité"
    }
  ],
  applications: [
    {
      id: "cand_201",
      date: "2026-08-04 11:20",
      name: "BAMBARA Salif",
      phone: "+226 70 44 55 66",
      email: "salif.bambara@gmail.com",
      position: "Conducteur d'Engins de Carrière (Pelle & Chargeuse)",
      experience: "8 ans d'expérience en carrière industrielle",
      resume_name: "CV_Salif_Bambara_Conducteur_Engins.pdf",
      status: "Nouveau"
    },
    {
      id: "cand_202",
      date: "2026-07-29 16:45",
      name: "SANOU Moussa",
      phone: "+226 76 88 99 00",
      email: "moussa.sanou@mines.bf",
      position: "Ingénieur Géologue / Responsable Fosse & Minage",
      experience: "5 ans en tirs de mine & géotechnique",
      resume_name: "CV_Moussa_Sanou_Ingenieur.pdf",
      status: "En cours"
    }
  ],
  logs: [
    {
      id: "log_1",
      date: new Date().toLocaleString('fr-FR'),
      user: "Administrateur SYA",
      action: "Connexion réussie",
      ip: "197.239.88.12 (Bobo-Dioulasso)",
      status: "Succès"
    }
  ]
};

class SyaCmsStore {
  constructor() {
    this.STORAGE_KEY = 'sya_cms_data_v1';
    this.init();
    this.syncWithServer();
  }

  init() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.saveLocal(DEFAULT_CMS_DATA);
    }
  }

  async syncWithServer() {
    try {
      // Try Node/Express API endpoint first, then PHP fallback
      let response = await fetch('/api/cms').catch(() => null);
      if (!response || !response.ok) {
        response = await fetch('/api/cms.php').catch(() => null);
      }

      if (response && response.ok) {
        const resData = await response.json();
        if (resData && resData.status === 'success' && resData.data) {
          this.saveLocal(resData.data);
          console.log('✅ Données CMS synchronisées depuis la base de données serveur.');
        }
      }
    } catch (e) {
      console.warn('Mode hors-ligne / lecture BDD serveur indisponible:', e);
    }
  }

  getData() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : DEFAULT_CMS_DATA;
    } catch (e) {
      console.error('Erreur lecture CMS:', e);
      return DEFAULT_CMS_DATA;
    }
  }

  saveLocal(data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent('sya_cms_updated', { detail: data }));
    } catch (e) {
      console.error('Erreur sauvegarde locale CMS:', e);
    }
  }

  save(data) {
    // 1. Instant local persistence
    this.saveLocal(data);

    // 2. Async server database persistence
    try {
      fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      }).catch(() => {
        fetch('/api/cms.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data })
        }).catch(() => console.log('Mode hors-ligne pour la sauvegarde BDD.'));
      });
    } catch (e) {}
  }

  resetToDefault() {
    this.save(DEFAULT_CMS_DATA);
    return DEFAULT_CMS_DATA;
  }

  // --- Settings ---
  getSettings() {
    return this.getData().settings || DEFAULT_CMS_DATA.settings;
  }

  updateSettings(newSettings) {
    const data = this.getData();
    data.settings = { ...data.settings, ...newSettings };
    this.save(data);
  }

  // --- Stats ---
  getStats() {
    return this.getData().stats || DEFAULT_CMS_DATA.stats;
  }

  updateStats(statsArray) {
    const data = this.getData();
    data.stats = statsArray;
    this.save(data);
  }

  // --- Hero Slides ---
  getHeroSlides() {
    return this.getData().heroSlides || DEFAULT_CMS_DATA.heroSlides;
  }

  updateHeroSlides(slides) {
    const data = this.getData();
    data.heroSlides = slides;
    this.save(data);
  }

  // --- Articles / News ---
  getArticles(onlyPublished = false) {
    const articles = this.getData().articles || DEFAULT_CMS_DATA.articles;
    if (onlyPublished) {
      return articles.filter(a => a.published !== false);
    }
    return articles;
  }

  getArticleById(id) {
    return this.getArticles().find(a => a.id === id);
  }

  saveArticle(article) {
    const data = this.getData();
    data.articles = data.articles || [];
    const index = data.articles.findIndex(a => a.id === article.id);
    
    if (index >= 0) {
      data.articles[index] = { ...data.articles[index], ...article };
    } else {
      if (!article.id) article.id = 'article-' + Date.now();
      data.articles.unshift(article);
    }
    this.save(data);
  }

  deleteArticle(id) {
    const data = this.getData();
    data.articles = (data.articles || []).filter(a => a.id !== id);
    this.save(data);
  }

  togglePublishArticle(id) {
    const data = this.getData();
    const article = (data.articles || []).find(a => a.id === id);
    if (article) {
      article.published = !article.published;
      this.save(data);
    }
  }

  // --- Activities ---
  getActivities() {
    return this.getData().activities || DEFAULT_CMS_DATA.activities;
  }

  saveActivity(activity) {
    const data = this.getData();
    data.activities = data.activities || [];
    const index = data.activities.findIndex(a => a.id === activity.id);
    if (index >= 0) {
      data.activities[index] = { ...data.activities[index], ...activity };
    } else {
      if (!activity.id) activity.id = 'act-' + Date.now();
      data.activities.push(activity);
    }
    this.save(data);
  }

  deleteActivity(id) {
    const data = this.getData();
    data.activities = (data.activities || []).filter(a => a.id !== id);
    this.save(data);
  }

  // --- Products / Granulates ---
  getProducts() {
    return this.getData().products || DEFAULT_CMS_DATA.products;
  }

  saveProduct(prod) {
    const data = this.getData();
    data.products = data.products || [];
    const index = data.products.findIndex(p => p.id === prod.id);
    if (index >= 0) {
      data.products[index] = { ...data.products[index], ...prod };
    } else {
      if (!prod.id) prod.id = 'p-' + Date.now();
      data.products.push(prod);
    }
    this.save(data);
  }

  deleteProduct(id) {
    const data = this.getData();
    data.products = (data.products || []).filter(p => p.id !== id);
    this.save(data);
  }

  // --- Delivery Zones ---
  getDeliveryZones() {
    return this.getData().deliveryZones || DEFAULT_CMS_DATA.deliveryZones;
  }

  saveDeliveryZone(zone) {
    const data = this.getData();
    data.deliveryZones = data.deliveryZones || [];
    const index = data.deliveryZones.findIndex(z => z.id === zone.id);
    if (index >= 0) {
      data.deliveryZones[index] = { ...data.deliveryZones[index], ...zone };
    } else {
      if (!zone.id) zone.id = 'z-' + Date.now();
      data.deliveryZones.push(zone);
    }
    this.save(data);
  }

  deleteDeliveryZone(id) {
    const data = this.getData();
    data.deliveryZones = (data.deliveryZones || []).filter(z => z.id !== id);
    this.save(data);
  }

  // --- Gallery ---
  getGallery() {
    return this.getData().gallery || DEFAULT_CMS_DATA.gallery;
  }

  saveGalleryItem(item) {
    const data = this.getData();
    data.gallery = data.gallery || [];
    const index = data.gallery.findIndex(g => g.id === item.id);
    if (index >= 0) {
      data.gallery[index] = { ...data.gallery[index], ...item };
    } else {
      if (!item.id) item.id = 'g-' + Date.now();
      data.gallery.unshift(item);
    }
    this.save(data);
  }

  deleteGalleryItem(id) {
    const data = this.getData();
    data.gallery = (data.gallery || []).filter(g => g.id !== id);
    this.save(data);
  }

  // --- Documents ---
  getDocuments() {
    return this.getData().documents || DEFAULT_CMS_DATA.documents;
  }

  saveDocument(doc) {
    const data = this.getData();
    data.documents = data.documents || [];
    const index = data.documents.findIndex(d => d.id === doc.id);
    if (index >= 0) {
      data.documents[index] = { ...data.documents[index], ...doc };
    } else {
      if (!doc.id) doc.id = 'doc-' + Date.now();
      data.documents.unshift(doc);
    }
    this.save(data);
  }

  deleteDocument(id) {
    const data = this.getData();
    data.documents = (data.documents || []).filter(d => d.id !== id);
    this.save(data);
  }

  // --- Quotes Management ---
  getQuotes() {
    return this.getData().quotes || DEFAULT_CMS_DATA.quotes || [];
  }

  async addQuote(quoteData) {
    const data = this.getData();
    data.quotes = data.quotes || [];
    const newQuote = {
      id: quoteData.id || 'dev_' + Date.now(),
      date: new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }),
      status: 'Nouveau',
      ...quoteData
    };
    data.quotes.unshift(newQuote);
    this.saveLocal(data);

    // Sync to Express backend or PHP backend
    try {
      fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newQuote)
      }).catch(() => {
        fetch('/api/devis.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newQuote)
        }).catch(() => console.log('Mode offline pour devis'));
      });
    } catch (e) {}

    return newQuote;
  }

  updateQuoteStatus(id, status, notes = '') {
    const data = this.getData();
    const quote = (data.quotes || []).find(q => q.id === id);
    if (quote) {
      quote.status = status;
      if (notes) quote.notes = notes;
      this.saveLocal(data);

      try {
        fetch('/api/devis', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, status, notes })
        }).catch(() => {
          fetch('/api/devis.php', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, status, notes })
          }).catch(() => {});
        });
      } catch (e) {}
    }
  }

  deleteQuote(id) {
    const data = this.getData();
    data.quotes = (data.quotes || []).filter(q => q.id !== id);
    this.save(data);
  }

  // --- Messages Inbox ---
  getMessages() {
    return this.getData().messages || DEFAULT_CMS_DATA.messages;
  }

  async addMessage(msg) {
    const data = this.getData();
    data.messages = data.messages || [];
    const newMsg = {
      id: 'msg_' + Date.now(),
      date: new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }),
      status: 'Non lu',
      ...msg
    };
    data.messages.unshift(newMsg);
    this.saveLocal(data);

    try {
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMsg)
      }).catch(() => {
        fetch('/api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newMsg)
        }).catch(() => console.log('Mode offline pour messages'));
      });
    } catch (e) {}

    return newMsg;
  }

  updateMessageStatus(id, status) {
    const data = this.getData();
    const msg = (data.messages || []).find(m => m.id === id);
    if (msg) {
      msg.status = status;
      this.save(data);
    }
  }

  deleteMessage(id) {
    const data = this.getData();
    data.messages = (data.messages || []).filter(m => m.id !== id);
    this.save(data);
  }

  // --- Candidatures & Recrutement ---
  getApplications() {
    return this.getData().applications || DEFAULT_CMS_DATA.applications || [];
  }

  addApplication(cand) {
    const data = this.getData();
    data.applications = data.applications || [];
    const newCand = {
      id: 'cand_' + Date.now(),
      date: new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }),
      status: 'Nouveau',
      ...cand
    };
    data.applications.unshift(newCand);
    this.saveLocal(data);
    return newCand;
  }

  updateApplicationStatus(id, status) {
    const data = this.getData();
    const cand = (data.applications || []).find(c => c.id === id);
    if (cand) {
      cand.status = status;
      this.save(data);
    }
  }

  deleteApplication(id) {
    const data = this.getData();
    data.applications = (data.applications || []).filter(c => c.id !== id);
    this.save(data);
  }

  // --- Audit Logs & Sécurité ---
  getLogs() {
    return this.getData().logs || DEFAULT_CMS_DATA.logs || [];
  }

  addLog(action = 'Connexion', user = 'Administrateur SYA', ip = 'Détection automatique', status = 'Succès') {
    const data = this.getData();
    data.logs = data.logs || [];
    const entry = {
      id: 'log_' + Date.now(),
      date: new Date().toLocaleString('fr-FR'),
      user,
      action,
      ip,
      status
    };
    data.logs.unshift(entry);
    // limit to 50 recent logs
    if (data.logs.length > 50) data.logs = data.logs.slice(0, 50);
    this.saveLocal(data);
    return entry;
  }
}

// Global CMS instance
window.syaCms = new SyaCmsStore();
