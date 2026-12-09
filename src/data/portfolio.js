export const personalInfo = {
  name: "Ahamed Sagar",
  title: "Creative Designer & Photographer",
  taglines: [
    "Graphic Designer.",
    "Photographer.",
    "Social Media Manager.",
    "Content Creator.",
    "Visual Storyteller.",
  ],
  bio: [
    "Hi, I'm Ahamed Sagar — a passionate graphic designer, photographer, and social media manager dedicated to creating designs and visuals that inspire and connect.",
    "I believe every brand has a unique story worth telling. Through creative photography, compelling graphics, and strategic content, I help brands stand out and build meaningful connections with their audience.",
    "From fashion brands to tech companies, I've helped businesses grow their online presence, create viral content, and build visual identities that leave lasting impressions.",
  ],
  location: "Bangladesh",
  available: true,
  stats: [
    { number: 6, suffix: "+", label: "Years Experience" },
    { number: 20, suffix: "+", label: "Projects Done" },
    { number: 100, suffix: "%", label: "Pure Passion" },
    { number: 15, suffix: "+", label: "Happy Clients" },
  ],
  contact: {
    email: "md@sagarmiah.com",
    whatsapp: "Ahamed Sagar",
    whatsappLink: "https://wa.me/+19283943114",
    facebook: "Ahamed Sagar",
    facebookLink: "https://facebook.com/ahmedsagarsp",
    instagram: "Ahamed Sagar",
    instagramLink: "https://instagram.com/sag0r.sp",
    linkedin: "Sagar Miah",
    linkedinLink: "https://linkedin.com/in/Sagorsp",
  },
};

export const skills = [
  {
    icon: "📱",
    name: "Social Media Management",
    level: 92,
    color: "cyan",
    desc: "Facebook, Instagram, TikTok, YouTube — building brand presence, community engagement, and driving measurable growth across all major platforms.",
    tags: ["Facebook", "Instagram", "TikTok", "YouTube"],
  },
  {
    icon: "🎬",
    name: "Video Editing",
    level: 88,
    color: "purple",
    desc: "Cinematic edits, reels, Shorts, and brand videos. From raw footage to polished final content with motion graphics and storytelling.",
    tags: ["Premiere Pro", "After Effects", "CapCut"],
  },
  {
    icon: "📷",
    name: "Photo Editing & Retouching",
    level: 95,
    color: "pink",
    desc: "Professional retouching, color grading, and enhancement. Delivering gallery-quality images with precision and artistic flair.",
    tags: ["Photoshop", "Lightroom"],
  },
  {
    icon: "🎭",
    name: "Photography",
    level: 90,
    color: "cyan",
    desc: "Event coverage, product photography, portraits, and cinematic storytelling that captures emotions and creates lasting impressions.",
    tags: ["Events", "Portraits", "Products"],
  },
  {
    icon: "✏️",
    name: "Logo & Graphic Design",
    level: 87,
    color: "purple",
    desc: "Brand identity systems, logos, posters, and creative graphics that leave a memorable visual impression across all touchpoints.",
    tags: ["Illustrator", "Canva", "Figma"],
  },
  {
    icon: "✍️",
    name: "Copywriting & Content Creation",
    level: 84,
    color: "pink",
    desc: "Compelling captions, ad copy, campaign strategies, and content plans that convert audiences into loyal customers.",
    tags: ["Ad Copy", "Captions", "Strategy"],
  },
];

export const tools = [
  { icon: "🎨", name: "Photoshop" },
  { icon: "✒️", name: "Illustrator" },
  { icon: "🎬", name: "Premiere Pro" },
  { icon: "⭐", name: "After Effects" },
  { icon: "🖼️", name: "Canva" },
  { icon: "📐", name: "Figma" },
  { icon: "📷", name: "Lightroom" },
  { icon: "✂️", name: "CapCut" },
];

export const projects = [
  {
    id: 1,
    // To show real work, add images to the public/work folder and list them here, e.g.
    //   images: ["/work/fashion-1.jpg", "/work/fashion-2.jpg"],
    // The first image becomes the card cover; all of them open in the full-screen viewer.
    emoji: "🛍️",
    title: "Fashion Brand",
    desc: "Complete brand management including social media strategy, product showcases, and online campaigns that boosted sales and community engagement.",
    tags: ["Branding", "Social Media"],
    cats: ["branding", "social"],
    gradient: "from-cyan-500/10 to-purple-500/10",
  },
  {
    id: 2,
    emoji: "📸",
    title: "Event Photography Portfolio",
    desc: "Capturing memorable moments through creative photography and cinematic videography — events, portraits, and storytelling content designed to preserve emotions.",
    tags: ["Photography", "Events"],
    cats: ["photo"],
    gradient: "from-purple-500/10 to-pink-500/10",
  },
  {
    id: 3,
    emoji: "🎯",
    title: "Viral Content Campaigns",
    desc: "Strategic content for Facebook, Instagram, TikTok and YouTube — creative videos highlighting products, offers and customer stories to build trust and boost sales.",
    tags: ["Social Media", "TikTok"],
    cats: ["social", "video"],
    gradient: "from-pink-500/10 to-cyan-500/10",
  },
  {
    id: 4,
    emoji: "✏️",
    title: "Brand Identity Systems",
    desc: "Creating complete visual identity systems including logo design, color palettes, typography, and brand guidelines for growing businesses.",
    tags: ["Logo Design", "Branding"],
    cats: ["branding"],
    gradient: "from-cyan-500/8 to-purple-500/8",
  },
  {
    id: 5,
    emoji: "🎬",
    title: "Cinematic Video Projects",
    desc: "Cinematic storytelling through video — from event reels to brand films, crafting compelling narratives that capture attention and drive action.",
    tags: ["Video", "Cinematic"],
    cats: ["video", "photo"],
    gradient: "from-purple-500/8 to-pink-500/8",
  },
  {
    id: 6,
    emoji: "📊",
    title: "Social Growth Strategy",
    desc: "Developing and executing data-driven social media strategies that grew follower counts, increased engagement, and converted audiences into customers.",
    tags: ["Strategy", "Growth"],
    cats: ["social", "branding"],
    gradient: "from-cyan-500/8 to-pink-500/8",
  },
];

export const experience = [
  {
    period: "Feb 2026 — Present",
    company: "Rockline",
    role: "Co-Founder & Operations Manager",
    desc: "I oversee daily operations, team coordination, and customer service, ensuring Rockline delivers quality fashion and a great shopping experience for every customer.",
    tags: ["Team Management", "Operations", "Customer Service"],
    color: "cyan",
    current: true,
    duration: "Present",
  },
  {
  role: "Social Media Manager & Video Editor",
  company: "Cell X",
  period: "Jul 2026 — Present",
  duration: "Remote",
  desc:
    "Managing Cell X’s social media presence through strategic content planning, engaging campaigns, and professional video editing. I create and optimize short-form video content, promotional reels, and social media creatives to strengthen brand visibility and audience engagement.",
  tags: [
    "Social Media Management",
    "Video Editing",
    "Content Strategy",
    "Reels",
    "Digital Marketing",
    "Brand Promotion"
  ],
  current: true,
  remote: true
},
{
    period: "Jan 2025 — Feb 2026",
    company: "Gadget & Park",
    role: "Social Media Manager",
    desc: "I manage social media, marketing, and content creation to promote our brand and engage customers. I handle product showcases, online campaigns, and creative videos for Facebook, Instagram, TikTok, and YouTube. My work focuses on highlighting our latest products, offers, and customer experiences to build trust and boost sales.",
    tags: ["Social Media", "Content Strategy", "Video Production", "Digital Marketing"],
    color: "purple",
    current: false,
    duration: "1 yr 2 mos",
  },
  {
    period: "Nov 2023 — Apr 2024",
    company: "MY Outsourcing LTD",
    role: "Call Center Representative",
    desc: "Handling client inquiries, resolving customer issues, and providing support to ensure a smooth and satisfactory customer experience. Responsible for maintaining communication, managing service requests, and upholding company service standards.",
    tags: ["Client Relations", "Communication", "Customer Support"],
    color: "pink",
    current: false,
    duration: "6 mos",
  },
  {
    period: "Sep 2021 — Oct 2023",
    company: "Moments Keeper",
    role: "HR & Core Photographer",
    desc: "Focused on capturing, editing, and presenting memorable moments through creative photography and videography. Work included event coverage, cinematic edits, and storytelling content designed to preserve emotions and create lasting impressions.",
    tags: ["Photography", "Videography", "Event Coverage", "Photo Editing"],
    color: "cyan",
    current: false,
    duration: "2 yrs 2 mos",
  },
  {
    period: "Oct 2018 — Mar 2020",
    company: "Bikolpo Photostat & computer",
    role: "Computer Operator",
    desc: "Efficient and detail-oriented computer operator managing data entry, office software, and computer systems. Maintaining accurate records, supporting administrative tasks, and ensuring smooth digital operations.",
    tags: ["Data Entry", "MS Office", "Administration"],
    color: "muted",
    current: false,
    duration: "1 yr 6 mos",
  },
];

export const values = [
  { icon: "🎯", title: "Precision", color: "cyan", desc: "Every pixel, every frame, every caption is crafted with intention and attention to detail." },
  { icon: "✨", title: "Creativity", color: "purple", desc: "Pushing boundaries to deliver work that surprises, inspires, and makes a real impact." },
  { icon: "🤝", title: "Connection", color: "pink", desc: "Building authentic relationships between brands and their audiences through storytelling." },
];

// Names shown in the "Brands I've worked with" strip on the home page.
export const brands = ["Rockline", "Cell X", "Gadget & Park", "Moments Keeper"];

// Cell X social media posters. Files live in public/work (full size) and public/work/thumbs (grid).
// To add one more: put name.jpg in both folders, then add a line here.
export const posters = [
  { file: "galaxy-s26", title: "Galaxy S26", w: 512, h: 640 },
  { file: "redmi-note-17-pro-china", title: "Redmi Note 17 Pro (China)", w: 512, h: 640 },
  { file: "pixel-11-pro-xl", title: "Pixel 11 Pro XL", w: 512, h: 640 },
  { file: "xiaomi-pad-7", title: "Xiaomi Pad 7", w: 512, h: 640 },
  { file: "iqoo-neo-12", title: "iQOO Neo12", w: 512, h: 640 },
  { file: "macbook-neo", title: "MacBook Neo", w: 640, h: 640 },
  { file: "note-15-pro", title: "Note 15 Pro (China Variant)", w: 640, h: 640 },
  { file: "oneplus-buds-4-pro", title: "OnePlus Buds 4 Pro", w: 640, h: 640 },
  { file: "moto-g24", title: "Moto G24", w: 512, h: 640 },
  { file: "redmi-note-17-pro", title: "Redmi Note 17 Pro", w: 512, h: 640 },
  { file: "samsung-25w-charger", title: "Samsung 25W Super Fast Charger", w: 640, h: 640 },
  { file: "oppo-find-x10", title: "OPPO Find X10", w: 512, h: 640 },
  { file: "honor-600-pro", title: "Honor 600 Pro", w: 512, h: 640 },
  { file: "redmi-17", title: "Redmi 17", w: 512, h: 640 },
  { file: "galaxy-a36", title: "Galaxy A36", w: 512, h: 640 },
  { file: "oppo-reno-15-pro-mini", title: "OPPO Reno15 Pro Mini", w: 512, h: 640 },
  { file: "nothing-phone-4a-pro", title: "Nothing Phone (4a) Pro", w: 512, h: 640 },
  { file: "ipad-11th-gen", title: "iPad 11th Gen", w: 512, h: 640 },
  { file: "cmf-phone-2-pro", title: "CMF Phone 2 Pro", w: 512, h: 640 },
];

export const filterCategories = [
  { id: "all", label: "All Work" },
  { id: "branding", label: "Branding" },
  { id: "photo", label: "Photography" },
  { id: "social", label: "Social Media" },
  { id: "video", label: "Video" },
];
