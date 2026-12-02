// Single source of truth for all copy, links and images.
// Edit here and the page, JSON-LD, sitemap and llms.txt-style data stay in sync.

export const site = {
  name: "Mamba Tattoos",
  tagline: "Ink · Art · Precision",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mambatattoos.in").replace(/\/$/, ""),
  title: "Mamba Tattoos | Premium Tattoo & Piercing Studio in Pune",
  description:
    "Mamba Tattoos is a premium tattoo and piercing studio in Pune, India, specialising in black and grey realism, fine line, custom, cover-up, lettering and colour tattoos, plus professional body piercing.",
  phone: "+91 98765 43210",
  phoneRaw: "+919876543210",
  whatsapp: "https://wa.me/919876543210",
  instagram: "https://instagram.com/mambatattoos",
  instagramHandle: "@mambatattoos",
  maps: "https://www.google.com/maps/search/?api=1&query=Mamba+Tattoos+Pune",
  mapEmbed: "https://www.google.com/maps?q=Koregaon+Park,+Pune,+Maharashtra,+India&output=embed",
  address: {
    street: "Koregaon Park",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411001",
    country: "India",
    countryCode: "IN",
  },
  hours: "Mon – Sun · 11:00 AM – 9:00 PM",
  opens: "11:00",
  closes: "21:00",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Artists", href: "#artists" },
  { label: "Contact", href: "#contact" },
];

export type Img = { src: string; alt: string; w: number; h: number };
const unsplash = (id: string, alt: string, ratio: string): Img => {
  const [a, b] = ratio.split(":").map(Number);
  const w = 1200;
  const h = Math.round((w * b) / a);
  return { src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`, alt, w, h };
};
const local = (src: string, alt: string, ratio: string): Img => {
  const [a, b] = ratio.split(":").map(Number);
  const w = 1200;
  return { src, alt, w, h: Math.round((w * b) / a) };
};

export const img = {
  hero: local("/images/hero.jpg", "Tattoo artist creating a detailed black and grey tattoo under dramatic studio lighting", "16:9"),
  about: unsplash("photo-1769485016772-c5a4234a6be3", "Intricate custom tattoo flash and drawings displayed on the studio wall", "9:16"),
  artist: unsplash("photo-1552627019-947c3789ffb5", "Black and white portrait of the lead tattoo artist at Mamba Tattoos", "2:3"),
  standards: local("/images/standards.jpg", "Clean, organised tattoo workstation with prepared equipment", "2:3"),
  piercing: local("/images/piercing.jpg", "Close-up editorial photograph of elegant ear piercing jewellery", "3:2"),
  book: local("/images/book.jpg", "Moody interior of the Mamba Tattoos studio in Pune", "16:9"),
};

export const portfolio: (Img & { title: string; sub: string })[] = [
  { ...unsplash("photo-1568515045052-f9a854d70bfd", "Black and grey realism tattoo sleeve with fine shading", "3:2"), title: "Black & Grey Realism", sub: "Serpentine Realism" },
  { ...unsplash("photo-1562379825-415aea84ebcf", "Fine line minimalist floral tattoo with delicate detail", "3:4"), title: "Fine Line", sub: "Delicate Linework" },
  { ...unsplash("photo-1597852075234-fd721ac361d3", "Custom artistic tattoo design on the forearm", "2:3"), title: "Custom Tattoos", sub: "Bespoke Composition" },
  { ...local("/images/portfolio-coverup.jpg", "Cover-up tattoo transforming existing ink on a shoulder", "2:3"), title: "Cover-Up Tattoos", sub: "Reimagined" },
  { ...unsplash("photo-1542727365-19732a80dcfd", "Lettering and wrist tattoo with clean detail", "4:5"), title: "Lettering & Script", sub: "Script & Verse" },
  { ...local("/images/portfolio-colour.jpg", "Colour tattoo with vivid artistic detail", "2:3"), title: "Colour Tattoos", sub: "Vivid Detail" },
  { ...unsplash("photo-1769107418962-ec5ecd084014", "Large-scale blackwork sleeve and arm tattoos", "5:7"), title: "Large-Scale Tattoos", sub: "Full Canvas" },
];

export const services = [
  {
    n: "01",
    title: "Custom Tattoo Design",
    text: "One-of-a-kind artwork designed around your idea, placement and story, refined through a personal consultation.",
    tag: "From concept sketches",
    image: unsplash("photo-1769485016772-c5a4234a6be3", "Custom tattoo flash and artwork sketches in the studio", "16:9"),
  },
  {
    n: "02",
    title: "Realism & Blackwork",
    text: "Detailed black and grey realism and bold blackwork, rendered with depth, contrast and considered shading.",
    tag: "Black & grey · Blackwork",
    image: unsplash("photo-1769605767701-6e5a680ef685", "Detailed blackwork and realism tattoo session on the arm", "3:2"),
  },
  {
    n: "03",
    title: "Fine Line Tattoos",
    text: "Delicate, minimal line work for subtle, elegant designs that stay refined and age gracefully.",
    tag: "Minimal · Delicate",
    image: unsplash("photo-1565058379802-bbe93b2f703a", "Fine line minimalist tattoo with clean line work", "16:9"),
  },
  {
    n: "04",
    title: "Cover-Up Tattoos",
    text: "Thoughtful cover-up design that transforms existing ink into something you are proud to wear.",
    tag: "Redesign & transform",
    image: local("/images/portfolio-coverup.jpg", "Cover-up tattoo transformation on the arm", "3:2"),
  },
  {
    n: "05",
    title: "Lettering & Script",
    text: "Flowing script and crisp typography, carefully composed for clarity, balance and longevity.",
    tag: "Script · Typography",
    image: unsplash("photo-1564426622559-5af68da63b96", "Tattoo artist crafting detailed script and linework", "3:2"),
  },
  {
    n: "06",
    title: "Professional Body Piercing",
    text: "Considered piercing with quality jewellery, precise placement and clear aftercare guidance.",
    tag: "Studs · Rings · Hoops",
    image: local("/images/piercing.jpg", "Professional ear piercing in a clean studio setting", "16:9"),
  },
];

export const artistWork: Img[] = [
  unsplash("photo-1775135981378-4e7c1767436d", "Black and grey tattoo detail close-up in studio", "16:9"),
  unsplash("photo-1775134061575-80f4bbd1a189", "Artist tattooing fine detail on skin", "3:2"),
  unsplash("photo-1562379825-415aea84ebcf", "Floral fine line tattoo detail", "16:9"),
  unsplash("photo-1565058379802-bbe93b2f703a", "Custom blackwork tattoo artwork close-up", "16:9"),
];

export const standards = [
  { title: "Sterile single-use needles", text: "Fresh, single-use needles opened in front of you for every session." },
  { title: "Properly sanitised equipment", text: "All equipment and surfaces are cleaned and sanitised between appointments." },
  { title: "Clean and organised workspace", text: "A calm, tidy workstation prepared before your appointment begins." },
  { title: "Disposable protective materials", text: "Single-use protective coverings and barriers throughout the session." },
  { title: "Professional aftercare guidance", text: "Clear aftercare instructions and support while your tattoo heals." },
];

export const processSteps = [
  { n: "01", title: "Share Your Idea", text: "Tell us your concept, reference and preferred placement." },
  { n: "02", title: "Design & Consultation", text: "Discuss the artwork, size, placement and details." },
  { n: "03", title: "The Art of Ink", text: "Experience your tattoo session with professional attention to detail." },
  { n: "04", title: "Aftercare & Healing", text: "Receive proper aftercare instructions and guidance." },
];

export const aftercareTips = [
  { title: "Keep it clean", text: "Gently wash with lukewarm water and a mild, fragrance-free soap." },
  { title: "Moisturise lightly", text: "Apply a thin layer of recommended aftercare balm, morning and night." },
  { title: "Protect from the sun", text: "Keep fresh ink out of direct sunlight while it heals." },
  { title: "Never pick or scratch", text: "Let the skin settle naturally and resist scratching the area." },
];

export const faqs = [
  {
    q: "How should I care for my new tattoo?",
    a: "Keep it clean and lightly moisturised. Wash gently with lukewarm water and a mild, fragrance-free soap, pat dry, then apply a thin layer of the recommended aftercare balm.",
  },
  {
    q: "How long does a tattoo take to heal?",
    a: "Surface healing usually takes around two to four weeks, with deeper layers settling over a few months. Follow your aftercare routine closely and avoid picking or scratching.",
  },
  {
    q: "Can I swim or train after my session?",
    a: "Avoid pools, saunas, sea water and long soaking baths for the first two weeks. Light activity is usually fine — just keep the area clean, dry and protected.",
  },
  {
    q: "What if I have questions after my appointment?",
    a: "You are always welcome to reach out. Contact the studio by phone or WhatsApp and we will guide you through your healing.",
  },
];

export const aftercareSteps = [
  { n: "01", title: "Leave the initial covering in place", text: "Follow the timing we advise at the studio before removing the protective covering." },
  { n: "02", title: "Wash gently", text: "Use lukewarm water and a mild, fragrance-free soap. Pat dry with a clean paper towel." },
  { n: "03", title: "Moisturise sparingly", text: "Apply a thin layer of recommended aftercare balm two to three times a day." },
  { n: "04", title: "Avoid sun, pools and saunas", text: "Keep fresh ink out of direct sunlight and avoid soaking for the first two weeks." },
  { n: "05", title: "Do not pick or scratch", text: "Allow any flaking to fall away naturally to protect the finished artwork." },
  { n: "06", title: "Reach out if unsure", text: "Contact the studio by phone or WhatsApp if you have any aftercare questions." },
];

export const interests = [
  "Custom Tattoo Design",
  "Realism & Blackwork",
  "Fine Line Tattoos",
  "Cover-Up Tattoos",
  "Lettering & Script",
  "Colour Tattoos",
  "Professional Body Piercing",
  "Not sure yet",
];

export const artist = {
  name: "Arjun Mehta",
  role: "Founder & Lead Artist",
  bio: "Twelve years of shaping black and grey realism, fine line and custom composition — each piece built around the person wearing it.",
  experience: "12+ years of professional tattoo artistry",
  specialisations: "Black & Grey Realism · Fine Line · Custom",
};
