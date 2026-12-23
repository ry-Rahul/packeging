// Central place for site copy. Replace the placeholder brand/content with your own.

export const brand = {
  name: "Packora",
  tagline: "Redefining Packaging",
};

export const markets = [
  { slug: "food-beverages", title: "Food & Beverages", blurb: "Fresh, safe and shelf-ready from factory to fork.", hue: "from-amber-500 to-orange-700" },
  { slug: "foodservice", title: "Foodservice", blurb: "Holds heat, shape and hygiene from kitchen to doorstep.", hue: "from-red-500 to-rose-800" },
  { slug: "quick-commerce", title: "Quick Commerce", blurb: "Light, tamper-evident packs built for fast delivery.", hue: "from-lime-500 to-emerald-700" },
  { slug: "personal-care", title: "Personal Care", blurb: "Protects what's inside and looks premium on shelf.", hue: "from-pink-400 to-fuchsia-700" },
  { slug: "fashion-apparel", title: "Fashion & Apparel", blurb: "Durable, eco-friendly boxes that feel like the brand.", hue: "from-stone-400 to-stone-700" },
  { slug: "healthcare", title: "Healthcare", blurb: "Safety, hygiene and compliance in every carton.", hue: "from-sky-400 to-blue-700" },
  { slug: "electricals", title: "Electricals", blurb: "Shields products from impact, moisture and dust.", hue: "from-slate-500 to-slate-800" },
  { slug: "industrial-agro", title: "Industrial & Agro", blurb: "Corrugated cartons that keep supply chains moving.", hue: "from-yellow-600 to-amber-900" },
  { slug: "homeware", title: "Homeware", blurb: "Impact-resistant cartons and retail-ready boxes.", hue: "from-teal-400 to-cyan-800" },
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

export const clients = [
  "Northwind", "Lumen Foods", "Aster Labs", "Bluepeak", "Crestline", "Driftwood",
  "Evergreen", "Fable & Co", "Granite", "Harbor", "Ironleaf", "Juniper",
  "Kestrel", "Lattice", "Monarch", "Nimbus", "Orchid", "Pinnacle",
];

export const stats = [
  { value: 12, suffix: "+", label: "Years of Excellence" },
  { value: 1200, suffix: "+", label: "Team Members" },
  { value: 500, suffix: "+", label: "Happy Customers" },
  { value: 1.35, suffix: "M sq ft", label: "Production Infrastructure", decimals: 2 },
];

export const features = [
  { title: "Certified Quality", text: "Audited processes and certified materials across every plant." },
  { title: "Tailored Solutions", text: "Structures and finishes engineered for your product." },
  { title: "Smart Logistics", text: "Pan-India dispatch planned around your supply chain." },
];

export const process = [
  { no: "01", title: "Concept", text: "Creating packaging concepts that communicate your brand's story." },
  { no: "02", title: "Design", text: "Turning ideas into designs that align with your brand identity." },
  { no: "03", title: "Development", text: "Prototyping structures that hold the essence of the product." },
  { no: "04", title: "Testing", text: "Rigorous checks for performance, function and durability." },
  { no: "05", title: "Brand Experience", text: "Packaging that carries your story to the customer." },
];

export const productInterests = [
  "Folding Cartons",
  "Corrugated Cartons",
  "Paper Bags",
  "Flexible Laminates",
  "Others",
];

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
