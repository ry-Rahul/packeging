// Central place for site copy. Replace the placeholder brand/content with your own.

export const brand = {
  name: "JMD Enterprises",
  tagline: "Engineering Better Bonding",
};

// Homepage film on Cloudinary. The parts before the version number make it smaller: best format and quality for the
// visitor's browser, no sound track (it plays muted), and a smaller picture on phones.
const film = "v1798438499/WhatsApp_Video_2026-12-27_at_23.11.49";
const cloudinary = "https://res.cloudinary.com/xy9mbaf8/video/upload";

export const heroVideo = {
  desktop: `${cloudinary}/f_auto:video,q_auto,ac_none/${film}.mp4`,
  mobile: `${cloudinary}/c_limit,w_854,f_auto:video,q_auto,ac_none/${film}.mp4`,
  poster: `${cloudinary}/so_3.8,q_auto/${film}.jpg`,
};

export const contact = {
  person: "Raj Kumar Aggarwal",
  phones: ["+91 9910163052", "+91 9350047674"],
  email: "jmdadhesive@gmail.com",
  website: "www.starchdelhi.com",
  address: "488, Udyog Kendra Ext-2, Ecotech-3, Greater Noida (U.P.) - 201308",
  locations: ["Greater Noida", "Delhi", "Noida", "Faridabad", "YEIDA"],
};

// `blurb` is the short line on the homepage cards; `text` is the full description on the market's own page.
export const markets = [
  {
    slug: "automatic-plants",
    title: "Automatic Plants (3/5/7 Ply)",
    product: "Autobond Adhesive",
    image: "/profile/automatic-corrugation.jpg",
    blurb: "Easy to make, single bag adhesive for higher running speed, higher green bond and quick drying on low viscosity.",
    text: "For automatic plants we provide easy to make single bag packaging adhesive. This adhesive helps in increasing plant's running speed while ensuring higher green bond and quick drying on low viscosity. For automatic plants, corrugation and pasting processes are on the same line, therefore glue plays a vital role in ensuring proper adhesion in both corrugation and pasting. Modified adhesive system over raw starch ensures stable and consistent viscosity for high quality homogenous production.",
    hue: "from-slate-500 to-slate-800",
  },
  {
    slug: "corrugation-solutions",
    title: "Corrugation Solutions",
    product: "Corrugation Gum Powder",
    image: "/profile/semi-automatic-corrugation.jpg",
    blurb: "Immediate drying, even in monsoons and cold winters, with superior bonding for semi-automatic corrugation.",
    text: "For semi-automatic corrugation, our adhesive provides immediate drying (in monsoons and cold winters) with superior bonding. No need for sun drying, heating chambers or dehumidifiers to slow down your plant's production speed. With our adhesive, the box making process can be continued within 15-20 mins from corrugation machine. Our adhesive helps in increasing C.S. and B.S. for your boards.",
    hue: "from-sky-400 to-blue-700",
  },
  {
    slug: "pasting-solutions",
    title: "Pasting Solutions",
    product: "Pasting Gum Powder",
    image: "/profile/flute-lamination.jpg",
    blurb: "100% gelatinized starch premix for auto flute laminators. More rigid, strong and economical than PVA glue.",
    text: "Our modified starch adhesive powder for auto flute laminators is a 100% gelatinized/cooked starch premix which ensures superior bonding, resulting in complete board's fiber tear at the end of conveyor belt. This adhesive powder is much more rigid, strong and economical to use in comparison to PVA glue. With water soluble ratios of 1:3 to 1:4, it provides excellent bonding and solid contents for superior board strength.",
    hue: "from-red-500 to-rose-800",
  },
  {
    slug: "kappa-rigid-board",
    title: "Kappa Board / Rigid Board",
    product: "RBX Starch Powder",
    image: "/profile/kappa-board.jpg",
    blurb: "Strong, uniform bonding for rigid boxes, book covers, premium packaging and laminated boards.",
    text: "Our Kappa Board Adhesive is specially formulated for strong, uniform bonding in the manufacturing of rigid boxes, book covers, premium packaging and laminated boards. It offers excellent adhesion, smooth application and reliable performance, ensuring consistent results across applications. Its exceptional powder whiteness reflects a clean, refined formulation, helping maintain product aesthetics and supporting high-quality finished boards.",
    hue: "from-stone-400 to-stone-700",
  },
  {
    slug: "paper-core",
    title: "Paper Core",
    product: "CBX Starch Powder",
    image: "/profile/paper-tubes.jpg",
    blurb: "Dextrin based adhesive with high tackiness and quick drying for higher compression strength.",
    text: "Our dextrin based adhesive for paper tube/core has high tackiness and quick drying properties. This adhesive powder helps in achieving higher compression strength, simultaneously increasing weight. Water soluble ratios of 1:1 to 1:3, resulting in higher solid content from 25-50%, are recommended for robust strength withstanding capacity.",
    hue: "from-yellow-600 to-amber-900",
  },
  {
    slug: "angle-board",
    title: "Angle Board",
    product: "CBX Starch Powder",
    image: "/profile/modified-starches.jpg",
    blurb: "Dextrin based adhesive with high tackiness and quick drying for higher compression strength.",
    text: "Our dextrin based adhesive for angle board has high tackiness and quick drying properties. This adhesive powder helps in achieving higher compression strength, simultaneously increasing weight. Water soluble ratios of 1:1 to 1:3, resulting in higher solid content from 25-50%, are recommended for robust strength withstanding capacity.",
    hue: "from-amber-500 to-orange-700",
  },
];

export const nav = [
  { label: "Who We Are", href: "/who-we-are" },
  {
    label: "Markets We Serve",
    children: markets.map((m) => ({ label: m.title, href: `/markets/${m.slug}` })),
  },
  { label: "Careers", href: "/careers" },
  {
    label: "Resources",
    children: [
      { label: "News & Media", href: "/news-and-media" },
      { label: "Case Studies", href: "/case-studies" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

// width/height fit a 200x100 box, the size on screens above 1680px. Smaller screens show 40% of it (80x40).
export const clients = [
  { name: "SS", src: "/clients/ss.png", width: 75, height: 100 },
  { name: "Fibre Foils", src: "/clients/fibre-foils.png", width: 200, height: 52 },
  { name: "Apple Printpack Pvt Ltd", src: "/clients/apple-printpack.png", width: 200, height: 31 },
  { name: "Olive Ecopak Private Limited", src: "/clients/olive-ecopak.png", width: 200, height: 36 },
  { name: "MJ Global", src: "/clients/mj-global.png", width: 200, height: 61 },
  { name: "Sain Packaging", src: "/clients/sain-packaging.png", width: 200, height: 52 },
  { name: "Dhingra Graphics & Packaging", src: "/clients/dhingra.png", width: 200, height: 33 },
  { name: "Max Creative Point", src: "/clients/max-creative-point.png", width: 200, height: 62 },
  { name: "S.K. Offset Limited", src: "/clients/sk-offset.png", width: 200, height: 44 },
  { name: "Client logo", src: "/clients/client-30.png", width: 200, height: 66 },
  { name: "Sterling", src: "/clients/sterling.png", width: 200, height: 33 },
  { name: "SJP", src: "/clients/sjp.png", width: 110, height: 100 },
  { name: "Vividh Packaging Industries", src: "/clients/vividh.png", width: 200, height: 88 },
  { name: "Meghdoot Corrugators & Packers Pvt. Ltd.", src: "/clients/meghdoot.png", width: 200, height: 44 },
  { name: "Avyaan", src: "/clients/avyaan.png", width: 200, height: 57 },
  { name: "Creatives", src: "/clients/creatives.png", width: 200, height: 33 },
  { name: "Mahalaxmi", src: "/clients/mahalaxmi.png", width: 100, height: 100 },
  { name: "Canpac", src: "/clients/canpac.png", width: 200, height: 22 },
  { name: "Heraeus", src: "/clients/heraeus.png", width: 200, height: 33 },
  { name: "Packraft", src: "/clients/packraft.png", width: 200, height: 28 },
  { name: "Yuto", src: "/clients/yuto.png", width: 200, height: 23 },
];

export const stats = [
  { value: 1996, suffix: "", label: "Founded" },
  { value: 12000, suffix: "MT", label: "Annual Production", grouped: true },
  { value: 6, suffix: "", label: "Manufacturing Sites" },
  { value: 600, suffix: "+", label: "Satisfied Customers" },
];

export const features = [
  { title: "100% Pure & Filler Free", text: "Lab-checked for quality before dispatch, with a C.O.A. report." },
  { title: "Customized Solutions", text: "Viscosity, solid content, ratio and packaging as per your requirement." },
  { title: "On-Time Delivery", text: "96% on-time delivery performance, backed by responsive service." },
];

export const process = [
  { no: "01", title: "Raw Material Sourcing", text: "Sustainable, eco-friendly raw materials sourced from big MNCs that maintain their quality standards." },
  { no: "02", title: "Continuous R&D", text: "5% of our revenue is set aside for Research & Development to raise the bar of quality production." },
  { no: "03", title: "Manufacturing & Assembly", text: "Fully automatic stainless steel machinery that minimizes human error and avoids contamination due to corrosion." },
  { no: "04", title: "Quality Inspection", text: "Multiple laboratory checks on quality and other parameters before any goods are dispatched." },
  { no: "05", title: "Packaging & Distribution", text: "Packed in branded 25 kg and 40 kg bags and dispatched with a C.O.A. report." },
];

// Each product card opens its own page at /products/<slug>.
export const products = [
  {
    title: "Automatic Corrugated 3/5/7 Ply Plant Adhesive",
    short: "Automatic Corrugation",
    slug: "automatic-corrugation",
    image: "/profile/automatic-corrugation.jpg",
    text: "Easy-to-make, single-bag adhesive for automatic plants. It helps increase the plant's running speed while ensuring higher green bond and quick drying at low viscosity. Corrugation and pasting run on the same line, so glue plays a vital role in both. Our modified adhesive system gives more stable, consistent viscosity than raw starch, for high-quality homogenous production.",
  },
  {
    title: "Semi-Automatic / Manual Corrugated Box Plant Adhesive",
    short: "Semi-Automatic Corrugation",
    slug: "semi-automatic-corrugation",
    image: "/profile/semi-automatic-corrugation.jpg",
    text: "Immediate drying, even in monsoons and cold winters, with superior bonding. No need for sun drying, heating chambers or dehumidifiers to slow down production: box making can continue within 15-20 minutes of the corrugation machine. Helps increase the C.S. and B.S. of your boards.",
  },
  {
    title: "Flute Laminator Machine & Manual Pasting Adhesive",
    short: "Flute Lamination & Pasting",
    slug: "flute-lamination-pasting",
    image: "/profile/flute-lamination.jpg",
    text: "A 100% gelatinized/cooked starch premix for auto flute laminators, giving complete fibre tear at the end of the conveyor belt. More rigid, strong and economical to use than PVA glue. Water soluble ratios of 1:3 to 1:4 provide excellent bonding and solid content for superior board strength.",
  },
  {
    title: "Paper Tube / Cone / Core / Angle Board Adhesive",
    short: "Paper Tube, Core & Angle Board",
    slug: "paper-tube-core-angle-board",
    image: "/profile/paper-tubes.jpg",
    text: "Dextrin-based adhesive with high tackiness and quick drying properties. Helps achieve higher compression strength while increasing weight. Recommended water soluble ratios of 1:1 to 1:3 give a higher solid content of 25-50% for robust strength.",
  },
  {
    title: "Kappa Board / Rigid Board / Grey Board Adhesive",
    short: "Kappa, Rigid & Grey Board",
    slug: "kappa-rigid-grey-board",
    image: "/profile/kappa-board.jpg",
    text: "Specially formulated for strong, uniform bonding in rigid boxes, book covers, premium packaging and laminated boards. Offers excellent adhesion, smooth application and reliable performance. Its exceptional powder whiteness helps maintain product aesthetics and supports high-quality finished boards.",
  },
  {
    title: "Paper Cup Adhesive for Ripple Wall / Double Wall / Insulated",
    short: "Paper Cups",
    slug: "paper-cups",
    image: "/profile/paper-cups.jpg",
    text: "Engineered for superior bonding strength, consistent performance and excellent machine runnability in modern ripple cup manufacturing. Trusted by leading industry players for its dependable quality, uniform application and reliable bonding results.",
  },
];

export const productBenefits = [
  "Quick drying: guaranteed results in monsoons & winters",
  "Higher mileage, less consumption",
  "Superior bonding with 100% fibre tear",
  "Up to 15-20% increase in B.S. & C.S.",
  "Lower gel temp. & higher green bond through advanced intermolecular chemistry",
  "Easy to prepare (comes with S.O.P.)",
  "Consistent and stable viscosity",
  "Specialty additives: anti-cracking & anti-foaming resins",
];

export const customization = "Viscosity, solid content, ratio and packaging can be customized as per client's requirement.";

export const productInterests = [...products.map((p) => p.short), "Others"];

export const profile = {
  about: [
    "JMD Enterprises is a manufacturing company committed to delivering high-performance, reliable, and application-focused solutions for modern packaging industries.",
    "With a strong focus on quality, innovation, consistency, and customer requirements, we manufacture modified starch adhesives designed to address key real-world challenges faced by packaging industries.",
  ],
  motto: "Transforming raw materials into trusted products through expertise and innovation.",
  manufacturing: [
    "We believe in being transparent and honest about our manufacturing process. We source our raw materials from big MNCs who maintain their quality standards, and all our raw materials are sustainable and eco-friendly.",
    "Our facilities are equipped with a fully automatic machinery line, which minimizes human error. All of our machinery is stainless steel, which ensures zero contamination due to corrosion.",
    "All our products are 100% pure and filler free, and customized to our clients' requirements to give them the best solutions for their production challenges. We make multiple checks in our laboratory before dispatching the goods with a C.O.A. report.",
  ],
  gallery: [
    { src: "/profile/modified-starches.jpg", label: "Modified starches adhesive" },
    { src: "/profile/laboratory.jpg", label: "Our laboratory" },
    { src: "/profile/plant.jpg", label: "Stainless steel machinery" },
    { src: "/profile/steel-tank.jpg", label: "Stainless steel tank" },
    { src: "/profile/bag-auto-bond.jpg", label: "Auto Bond Gum Powder bag" },
    { src: "/profile/bag-corrugation.jpg", label: "Corrugation Gum Powder bag" },
  ],
  priorities: [
    "Consistent product quality",
    "Efficient production scheduling",
    "Workplace safety and compliance",
    "Sustainable resource management",
  ],
  excellenceQuote: "A customer's trust is earned through quality, service, and commitment, and once earned, it is valued for life.",
  excellence: [
    "Our clients are at the heart of everything we do, and every relationship we build is treated with trust, care, and personal attention. True service goes beyond supplying a product: it means understanding our clients' needs and standing by them at every step.",
    "Quality is never a compromise for us; every product is developed with consistency, reliability, and performance in mind. We take pride in responsive, personalized service that makes every client feel valued and supported.",
  ],
  performance: [
    { value: "99%", label: "Product Quality Rate" },
    { value: "96%", label: "On-Time Delivery Performance" },
    { value: "99%", label: "Customer Issues Attended" },
  ],
  benefits: [
    { label: "Higher Productivity", value: "Increased production capacity" },
    { label: "Better Quality", value: "Greater customer satisfaction" },
    { label: "Lower Costs", value: "Improved profitability" },
    { label: "Faster Delivery", value: "Stronger customer relationships" },
  ],
  industry: [
    "India's paper and carton packaging industry is witnessing strong growth, driven by e-commerce, FMCG expansion and the shift away from plastic-based packaging. As sustainability and EPR requirements gain momentum, recyclable and fibre-compatible packaging solutions are becoming increasingly important.",
    "This creates a clear need for adhesives that support the recyclability and circularity of paper-based packaging. Starch-based adhesives offer a more sustainable alternative to petrochemical-derived adhesives, with renewable feedstocks and better alignment with paper recycling systems.",
    "Adopting next-generation starch-based adhesive solutions can help the packaging industry reduce its petrochemical dependence while building a more sustainable and circular future.",
  ],
  indicators: [
    { label: "India's Manufacturing Market", value: "$19 Billion+" },
    { label: "Industry Growth Rate", value: "19.48% CAGR" },
    { label: "Expected Market Value by 2030", value: "$46 Billion" },
    { label: "Packaging Paper Alone", value: "$8.44 Billion" },
  ],
  trends: [
    "Expansion of smart factories and automation",
    "Increased use of artificial intelligence and data analytics",
    "Growing demand for sustainable manufacturing practices",
    "Greater focus on supply chain resilience and efficiency",
    "Greater efficiency and speed in production processes",
  ],
  future: [
    "We strive to constantly innovate and find more efficient, economical and sustainable ways to provide adhesive systems of a higher caliber. We aim to provide the best quality adhesive for each use, helping our customers achieve the highest level of board and box quality.",
    "We set aside 5% of our revenue for future Research & Development to raise the bar of quality production.",
  ],
  futureFocus: ["Smart Manufacturing", "Capacity Expansion", "Sustainability Initiatives", "Global Market Growth"],
  closing: "Excellence is not achieved by chance. It is built through precision, innovation, and continuous improvement.",
};

export const footerLinks = {
  Company: [
    { label: "Who We Are", href: "/who-we-are" },
    { label: "Careers", href: "/careers" },
    { label: "News & Media", href: "/news-and-media" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Contact", href: "/contact" },
  ],
  "Markets We Serve": markets.map((m) => ({ label: m.title, href: `/markets/${m.slug}` })),
  Policies: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Compliance", href: "/compliance" },
  ],
};
