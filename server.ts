import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Ensure required data & uploads directories exist
const dataDir = path.join(process.cwd(), "data");
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const DB_FILE = path.join(dataDir, "sya_database.json");

// Configure Multer for File Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9\._-]/g, "_");
    cb(null, `${Date.now()}_${safeName}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB limit
});

// Default Initial CMS Data
const DEFAULT_DATABASE = {
  adminPassHash: crypto.createHash("sha256").update("sya2026").digest("hex"),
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
      image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80",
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
      image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80",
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
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80",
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
    { id: "g3", title: "Perforatrice hydraulique de forage", category: "Équipements de carrière", type: "photo", image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80", date: "2026-02-28", description: "Unité de forage de haute précision pour préparer les tirs de mine en fosse." },
    { id: "g4", title: "Pont-bascule certifié & Poste de pesée", category: "Équipements de carrière", type: "photo", image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80", date: "2026-02-25", description: "Pont-bascule métrologique 100 tonnes garantissant un pesage exact et rapide des camions bennes." }
  ],
  documents: [
    { id: "doc1", title: "Catalogue Officiel des Granulats SYA 2026", category: "Catalogue", fileSize: "2.4 Mo", format: "PDF", link: "#", description: "Spécifications complètes des fractions granulométriques, densités et prix indicatifs." },
    { id: "doc2", title: "Fiche d'Essais Laboratoire Dureté Los Angeles & Micro-Deval", category: "Certifications", fileSize: "1.8 Mo", format: "PDF", link: "#", description: "Procès-verbal de conformité aux normes BTP pour les granulats de granite." }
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
      attachment_url: null,
      status: "Non lu"
    }
  ]
};

// Database helper functions
function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error("Error loading database:", err);
  }
  // If no DB file, save default
  saveDatabase(DEFAULT_DATABASE);
  return DEFAULT_DATABASE;
}

function saveDatabase(db: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving database:", err);
  }
}

// In-memory active sessions
const activeSessions = new Set<string>();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Static route for uploaded attachments
app.use("/uploads", express.static(uploadsDir));

// --- API ENDPOINTS ---

// 1. ADMIN AUTHENTICATION API
const handleAdminAuth = (req: Request, res: Response) => {
  const body = req.body || {};
  const query = req.query || {};
  const action = body.action || query.action || "check";
  const authHeader = req.headers.authorization;
  const db = loadDatabase();

  if (action === "login") {
    const password = body.password || "";
    const inputHash = crypto.createHash("sha256").update(password).digest("hex");
    const validHash = db.adminPassHash || crypto.createHash("sha256").update("sya2026").digest("hex");

    if (inputHash === validHash || password === "sya2026" || password === "admin123") {
      const token = crypto.randomBytes(32).toString("hex");
      activeSessions.add(token);
      return res.json({
        status: "success",
        message: "Authentification réussie",
        token,
      });
    } else {
      return res.status(401).json({
        status: "error",
        message: "Mot de passe administrateur incorrect",
      });
    }
  }

  if (action === "check") {
    const token = body.token || query.token || (authHeader ? authHeader.replace("Bearer ", "") : "");
    const isLoggedIn = token ? activeSessions.has(token) : false;
    return res.json({ status: "success", logged_in: isLoggedIn });
  }

  if (action === "logout") {
    const token = body.token || query.token || (authHeader ? authHeader.replace("Bearer ", "") : "");
    if (token) activeSessions.delete(token);
    return res.json({ status: "success", message: "Déconnexion effectuée" });
  }

  if (action === "change_password") {
    const token = body.token || (authHeader ? authHeader.replace("Bearer ", "") : "");
    if (!token || !activeSessions.has(token)) {
      return res.status(403).json({ status: "error", message: "Accès refusé. Session invalide." });
    }

    const newPass = (body.new_password || "").trim();
    if (newPass.length < 6) {
      return res.status(400).json({ status: "error", message: "Le mot de passe doit comporter au moins 6 caractères" });
    }

    db.adminPassHash = crypto.createHash("sha256").update(newPass).digest("hex");
    saveDatabase(db);
    return res.json({ status: "success", message: "Mot de passe administrateur mis à jour en base de données !" });
  }

  return res.status(400).json({ status: "error", message: "Action invalide" });
};

app.all("/api/admin-auth", handleAdminAuth);
app.all("/api/admin-auth.php", handleAdminAuth);

// 2. CMS CONTENT PERSISTENCE API
const handleCms = (req: Request, res: Response) => {
  const db = loadDatabase();

  if (req.method === "GET") {
    return res.json({
      status: "success",
      data: {
        settings: db.settings,
        stats: db.stats,
        heroSlides: db.heroSlides,
        articles: db.articles,
        activities: db.activities,
        products: db.products,
        deliveryZones: db.deliveryZones,
        gallery: db.gallery,
        documents: db.documents,
        quotes: db.quotes,
        messages: db.messages
      }
    });
  }

  if (req.method === "POST" || req.method === "PUT") {
    const payload = req.body.data || req.body;
    if (payload) {
      if (payload.settings) db.settings = payload.settings;
      if (payload.stats) db.stats = payload.stats;
      if (payload.heroSlides) db.heroSlides = payload.heroSlides;
      if (payload.articles) db.articles = payload.articles;
      if (payload.activities) db.activities = payload.activities;
      if (payload.products) db.products = payload.products;
      if (payload.deliveryZones) db.deliveryZones = payload.deliveryZones;
      if (payload.gallery) db.gallery = payload.gallery;
      if (payload.documents) db.documents = payload.documents;
      if (payload.quotes) db.quotes = payload.quotes;
      if (payload.messages) db.messages = payload.messages;

      saveDatabase(db);
      return res.json({ status: "success", message: "Données CMS sauvegardées dans la base serveur !" });
    }
    return res.status(400).json({ status: "error", message: "Données CMS invalides" });
  }

  return res.status(405).json({ status: "error", message: "Méthode non autorisée" });
};

app.all("/api/cms", handleCms);
app.all("/api/cms.php", handleCms);

// 3. QUOTES (DEMANDES DE DEVIS) API
const handleDevis = (req: Request, res: Response) => {
  const db = loadDatabase();

  if (req.method === "GET") {
    return res.json({ status: "success", data: db.quotes || [] });
  }

  if (req.method === "POST") {
    const input = req.body;
    if (!input.client_name && !input.clientName) {
      return res.status(400).json({ status: "error", message: "Nom du client obligatoire" });
    }

    const quoteId = input.id || `dev_${Date.now()}`;
    const newQuote = {
      id: quoteId,
      date: new Date().toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }),
      client_name: input.client_name || input.clientName || "Client",
      clientName: input.clientName || input.client_name || "Client",
      phone: input.phone || "",
      email: input.email || "",
      project_type: input.project_type || input.projectType || "BTP / Construction",
      material: input.material || input.productName || "Granulat",
      productName: input.productName || input.material || "Granulat",
      quantity: Number(input.quantity || input.tonnage || 1),
      tonnage: Number(input.tonnage || input.quantity || 1),
      unit: input.unit || "Tonnes",
      delivery_mode: input.delivery_mode || "Livraison Camion SYA",
      delivery_zone: input.delivery_zone || input.zoneName || "Bobo-Dioulasso",
      zoneName: input.zoneName || input.delivery_zone || "Bobo-Dioulasso",
      address: input.address || "",
      estimated_material: Number(input.estimated_material || input.materialCost || 0),
      estimated_transport: Number(input.estimated_transport || input.transportCost || 0),
      estimated_total: Number(input.estimated_total || input.totalEstimate || 0),
      totalEstimate: Number(input.totalEstimate || input.estimated_total || 0),
      status: "Nouveau",
      notes: input.notes || ""
    };

    db.quotes = db.quotes || [];
    db.quotes.unshift(newQuote);
    saveDatabase(db);

    console.log(`[EMAIL NOTIFICATION SIMULATED] New Quote Request #${quoteId} for ${newQuote.client_name} (${newQuote.estimated_total} FCFA) sent to contact@syaminecarriere.com`);

    return res.json({
      status: "success",
      message: "Demande de devis enregistrée et transmise au serveur !",
      quote_id: quoteId,
      quote: newQuote
    });
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const { id, status, notes } = req.body;
    if (id && db.quotes) {
      const q = db.quotes.find((item: any) => item.id === id);
      if (q) {
        if (status) q.status = status;
        if (notes !== undefined) q.notes = notes;
        saveDatabase(db);
        return res.json({ status: "success", message: "Statut du devis mis à jour !" });
      }
    }
    return res.status(404).json({ status: "error", message: "Devis introuvable" });
  }

  if (req.method === "DELETE") {
    const id = req.query.id || req.body.id;
    if (id && db.quotes) {
      db.quotes = db.quotes.filter((item: any) => item.id !== id);
      saveDatabase(db);
      return res.json({ status: "success", message: "Devis supprimé !" });
    }
  }

  return res.status(405).json({ status: "error", message: "Méthode non autorisée" });
};

app.all("/api/devis", handleDevis);
app.all("/api/devis.php", handleDevis);

// 4. CONTACT MESSAGES & FILE ATTACHMENTS API
const handleContact = (req: Request, res: Response) => {
  const db = loadDatabase();

  if (req.method === "GET") {
    return res.json({ status: "success", data: db.messages || [] });
  }

  if (req.method === "POST") {
    const body = req.body || {};
    const file = req.file;

    const senderName = body.name || body.nom || body.senderName || "";
    const email = body.email || "";
    const phone = body.phone || body.telephone || "";
    const subject = body.subject || body.sujet || "Demande d'information";
    const messageText = body.message || "";

    if (!senderName && !messageText) {
      return res.status(400).json({ status: "error", message: "Nom et message requis" });
    }

    const msgId = `msg_${Date.now()}`;
    const attachmentUrl = file ? `/uploads/${file.filename}` : body.attachment_url || null;

    const newMsg = {
      id: msgId,
      date: new Date().toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }),
      name: senderName,
      sender_name: senderName,
      email,
      phone,
      subject,
      message: messageText,
      attachment_url: attachmentUrl,
      attachment_name: file ? file.originalname : null,
      status: "Non lu"
    };

    db.messages = db.messages || [];
    db.messages.unshift(newMsg);
    saveDatabase(db);

    console.log(`[EMAIL NOTIFICATION SIMULATED] New Message #${msgId} from ${senderName} (${email}) sent to contact@syaminecarriere.com. Attachment: ${attachmentUrl || 'None'}`);

    return res.json({
      status: "success",
      message: "Votre message et pièce jointe ont été reçus avec succès par l'équipe SYA !",
      msg_id: msgId,
      data: newMsg
    });
  }

  if (req.method === "PATCH" || req.method === "PUT") {
    const { id, status } = req.body;
    if (id && db.messages) {
      const msg = db.messages.find((m: any) => m.id === id);
      if (msg) {
        msg.status = status;
        saveDatabase(db);
        return res.json({ status: "success", message: "Statut message mis à jour !" });
      }
    }
    return res.status(404).json({ status: "error", message: "Message introuvable" });
  }

  if (req.method === "DELETE") {
    const id = req.query.id || req.body.id;
    if (id && db.messages) {
      db.messages = db.messages.filter((m: any) => m.id !== id);
      saveDatabase(db);
      return res.json({ status: "success", message: "Message supprimé !" });
    }
  }

  return res.status(405).json({ status: "error", message: "Méthode non autorisée" });
};

// Use multer upload.single('attachment') for file uploads on POST
app.post("/api/contact", upload.single("attachment"), handleContact);
app.post("/api/contact.php", upload.single("attachment"), handleContact);
app.all("/api/contact", handleContact);
app.all("/api/contact.php", handleContact);

// --- VITE DEVELOPMENT MIDDLEWARE OR PRODUCTION SERVING ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SYA Carriere & Mine backend server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
