export const FREE_SHIPPING_THRESHOLD = 3999;
export const STORAGE_KEY = "nidha_perfumes_bag_v1";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export function formatPrice(amount) {
  return inrFormatter.format(amount);
}

export const FRAGRANCES = [
  {
    id: "amber-nocturne",
    edition: "NO. 01",
    name: "Amber Nocturne",
    family: "AMBER WOODY",
    size: "50 ML",
    price: 2899,
    image: "/assets/amber-nocturne.jpg",
    alt: "Amber Nocturne 50 ml bottle beside a piece of raw amber resin against a warm ochre backdrop",
    gallery: [
      {
        src: "/assets/amber-nocturne.jpg",
        alt: "Amber Nocturne 50 ml bottle beside a piece of raw amber resin against a warm ochre backdrop",
        label: "Studio view"
      },
      {
        src: "/assets/hero-amber.jpg",
        alt: "Amber Nocturne 50 ml eau de parfum bottle on dark volcanic stone with glowing amber resin and deep crimson silk",
        label: "Campaign view"
      }
    ],
    sizes: [
      { id: "50ml", label: "50 ml", caption: "Signature Glass Bottle", price: 2899 },
      { id: "10ml", label: "10 ml", caption: "Travel Spray", price: 899 }
    ],
    shortNotes: "Amber resin · Vanilla · Sandalwood",
    tagline: "Warm resin, hushed vanity, midnight skin.",
    description:
      "Warm and quietly magnetic. Opening with golden amber resin before settling into soft Madagascar vanilla and creamy sandalwood that stays close to the skin well past midnight.",
    story: [
      "Amber Nocturne was composed around the quiet warmth left behind on a wool coat after an evening out. We paired raw golden amber resin with a touch of green cardamom so the opening glows rather than overwhelms.",
      "Within half an hour, labdanum and un-sugared vanilla bean round out the edges before yielding to smooth Australian sandalwood and soft smoked cedar—lingering intimately on skin for up to ten hours."
    ],
    notes: {
      Top: "Golden amber resin, cardamom",
      Heart: "Labdanum, soft vanilla bean",
      Base: "Sandalwood, smoked cedar, benzoin"
    },
    noteTimings: {
      Top: "First spray · 0–20 min",
      Heart: "Unfolding · 30 min–3 hrs",
      Base: "Dry-down · 4–10 hrs"
    },
    longevity: "8–10 hours",
    sillage: "Moderate – Intimate",
    season: "Autumn · Winter · Evening",
    mood: "Warm, velvety, enveloping",
    quote: "Like candlelight caught in glass—quietly magnetic long after dusk.",
    intensity: [
      { label: "Longevity", score: 4.5 },
      { label: "Projection", score: 3.4 },
      { label: "Warmth", score: 4.8 }
    ],
    ritual:
      "Mist twice onto warm pulse points—wrists, collarbone, or the nape of the neck. Allow the amber resin to settle without rubbing so the cardamom top notes stay intact.",
    ingredients:
      "Alcohol Denat., Parfum (Fragrance), Aqua (Water), Benzyl Benzoate, Coumarin, Linalool, Limonene, Eugenol, Isoeugenol. Vegan, cruelty-free, compounded without phthalates or synthetic dyes."
  },
  {
    id: "rose-veil",
    edition: "NO. 02",
    name: "Rose Veil",
    family: "SOFT FLORAL",
    size: "50 ML",
    price: 2699,
    image: "/assets/rose-veil.jpg",
    alt: "Rose Veil 50 ml bottle beside a pink damask rose petal against a muted mauve backdrop",
    gallery: [
      {
        src: "/assets/rose-veil.jpg",
        alt: "Rose Veil 50 ml bottle beside a pink damask rose petal against a muted mauve backdrop",
        label: "Studio view"
      },
      {
        src: "/assets/philosophy-rose.jpg",
        alt: "A blooming dusty pink damask rose with fallen petals and amber resin on dark silk",
        label: "Botanical study"
      }
    ],
    sizes: [
      { id: "50ml", label: "50 ml", caption: "Signature Glass Bottle", price: 2699 },
      { id: "10ml", label: "10 ml", caption: "Travel Spray", price: 849 }
    ],
    shortNotes: "Damask rose · Pink pepper · White musk",
    tagline: "Crushed petals drifting over clean linen and skin.",
    description:
      "An airy, modern rose stripped of excess sweetness. Bright crushed pink pepper lifts velvet damask petals over a weightless cloud of clean white musk.",
    story: [
      "Designed for people who usually shy away from traditional florals, Rose Veil treats damask rose like sheer silk instead of heavy velvet. Cool pear skin and cracked pink pepper open the scent with effortless brightness.",
      "As the spice softens, dewy peony and rose settle into skin-like ambrette seed and pale cashmere wood—delicate, composed, and quietly unmistakable at arm’s length."
    ],
    notes: {
      Top: "Pink pepper, pear skin",
      Heart: "Damask rose, sheer peony",
      Base: "White musk, ambrette seed, cashmere wood"
    },
    noteTimings: {
      Top: "First spray · 0–20 min",
      Heart: "Unfolding · 30 min–3 hrs",
      Base: "Dry-down · 4–8 hrs"
    },
    longevity: "6–8 hours",
    sillage: "Intimate – Moderate",
    season: "Spring · Year-round",
    mood: "Airy, poetic, skin-close",
    quote: "A rose softened by morning air and crisp white musk—never powdery, never loud.",
    intensity: [
      { label: "Longevity", score: 3.8 },
      { label: "Projection", score: 2.9 },
      { label: "Warmth", score: 3.2 }
    ],
    ritual:
      "Wear solo for a clean skin-scent effect, or layer lightly over Amber Nocturne at the collarbone to deepen the damask petals into evening warmth.",
    ingredients:
      "Alcohol Denat., Parfum (Fragrance), Aqua (Water), Citronellol, Geraniol, Limonene, Linalool, Farnesol, Citral. Vegan, cruelty-free, compounded without phthalates or synthetic dyes."
  },
  {
    id: "citrus-reverie",
    edition: "NO. 03",
    name: "Citrus Reverie",
    family: "FRESH CITRUS",
    size: "50 ML",
    price: 2499,
    image: "/assets/citrus-reverie.jpg",
    alt: "Citrus Reverie 50 ml bottle beside a fresh bergamot slice and citrus leaf against a sage green backdrop",
    gallery: [
      {
        src: "/assets/citrus-reverie.jpg",
        alt: "Citrus Reverie 50 ml bottle beside a fresh bergamot slice and citrus leaf against a sage green backdrop",
        label: "Studio view"
      }
    ],
    sizes: [
      { id: "50ml", label: "50 ml", caption: "Signature Glass Bottle", price: 2499 },
      { id: "10ml", label: "10 ml", caption: "Travel Spray", price: 799 }
    ],
    shortNotes: "Bergamot · Neroli · Vetiver",
    tagline: "Open windows, bruised citrus leaves, sunlit stone.",
    description:
      "Sunlit morning air bottled. Crisp Calabrian bergamot and green neroli blossom drift into cool, earthy Haitian vetiver for an effortless daily signature.",
    story: [
      "Citrus Reverie captures the sharp clarity of peeling a green bergamot in early sunlight. Bitter petitgrain and crushed garden basil keep the citrus lively and herbal rather than sugary.",
      "Where most fresh colognes fade within an hour, neroli blossom bridges the brightness into pale moss, dry white cedar, and clean Haitian vetiver for a grounded finish that lasts through the afternoon."
    ],
    notes: {
      Top: "Calabrian bergamot, petitgrain",
      Heart: "Neroli blossom, crushed basil",
      Base: "Haitian vetiver, pale moss, white cedar"
    },
    noteTimings: {
      Top: "First spray · 0–25 min",
      Heart: "Unfolding · 30 min–2.5 hrs",
      Base: "Dry-down · 3–7 hrs"
    },
    longevity: "6–7 hours",
    sillage: "Light – Moderate",
    season: "Spring · Summer · Day",
    mood: "Crisp, luminous, grounding",
    quote: "Early sunlight over garden leaves, anchored by cool vetiver and pale cedar.",
    intensity: [
      { label: "Longevity", score: 3.4 },
      { label: "Projection", score: 3.1 },
      { label: "Warmth", score: 2.0 }
    ],
    ritual:
      "Ideal right after a morning shower on warm skin or lightly over crisp cotton sleeves. Carry the 10 ml travel spray for a bright mid-afternoon refresh.",
    ingredients:
      "Alcohol Denat., Parfum (Fragrance), Aqua (Water), Limonene, Linalool, Citral, Geraniol, Farnesol, Coumarin. Vegan, cruelty-free, compounded without phthalates or synthetic dyes."
  }
];

export const SCENT_FAMILIES = [
  { num: "01", label: "AMBER & WOODS", filterId: "amber-nocturne" },
  { num: "02", label: "PETALS & MUSK", filterId: "rose-veil" },
  { num: "03", label: "CITRUS & HERBS", filterId: "citrus-reverie" }
];

export const FRAGRANCE_MAP = Object.fromEntries(
  FRAGRANCES.map((item) => [item.id, item])
);

export function makeBagKey(productId, sizeId = "50ml") {
  return `${productId}::${sizeId}`;
}

export function parseBagKey(key) {
  const [productId, sizeId = "50ml"] = key.split("::");
  const product = FRAGRANCE_MAP[productId];
  if (!product) return null;
  const sizeObj = product.sizes.find((s) => s.id === sizeId) || product.sizes[0];
  return { product, size: sizeObj };
}

export const INFO_CONTENT = {
  story: {
    eyebrow: "OUR STORY",
    titleBefore: "Made to be worn. ",
    titleEm: "Meant to be remembered.",
    paragraphs: [
      {
        lead: "nidha",
        text: " began with a quiet conviction: a great fragrance should feel like an extension of yourself, never an announcement that walks into the room before you do."
      },
      {
        text: "Our Signature Collection brings together three distinct eau de parfums—compounded at 20% concentration in small batches with thoughtfully sourced botanicals, resins, and woods—so each scent unfolds slowly over hours on skin."
      },
      {
        text: "Housed in heavy apothecary glass topped with turned dark walnut caps, every 50 ml bottle is designed to live comfortably on your shelf and travel effortlessly in your day."
      }
    ]
  },
  contact: {
    eyebrow: "CUSTOMER CARE",
    titleBefore: "Get in ",
    titleEm: "touch.",
    paragraphs: [
      {
        text: "Have a question about fragrance notes, layering, or an existing order? We’d love to help you find your signature."
      },
      {
        lead: "Email:",
        text: " care@nidhaperfumes.com",
        secondLead: "Studio hours:",
        secondText: " Monday – Friday, 9:00 AM – 6:00 PM"
      },
      {
        text: "We reply to every note within one business day."
      }
    ]
  },
  shipping: {
    eyebrow: "CUSTOMER CARE",
    titleBefore: "Shipping & ",
    titleEm: "returns.",
    paragraphs: [
      {
        lead: "Standard Shipping:",
        text: " Orders ship within 1–2 business days across India. Complimentary standard shipping applies to all orders of ₹3,999 or more."
      },
      {
        lead: "Returns & Exchanges:",
        text: " Unopened bottles in their original packaging may be returned within 30 days of delivery for a full refund or exchange."
      },
      {
        text: "Because fragrance is deeply personal, every order ships with a complimentary vial preview so you can wear the scent on skin before breaking the seal."
      }
    ]
  },
  privacy: {
    eyebrow: "LEGAL",
    titleBefore: "Privacy ",
    titleEm: "policy.",
    paragraphs: [
      {
        text: "We respect your inbox and your privacy. When you subscribe to Letters from Nidha, we use your email address solely to share new fragrance launches and seasonal releases."
      },
      {
        text: "We never sell or share customer details with third parties, and you may unsubscribe at any time with a single click."
      }
    ]
  },
  terms: {
    eyebrow: "LEGAL",
    titleBefore: "Terms of ",
    titleEm: "service.",
    paragraphs: [
      {
        text: "All prices displayed on Nidha Perfumes are in INR (₹), inclusive of applicable taxes. Product availability and seasonal editions may change without notice."
      },
      {
        text: "For questions regarding orders, gifting, or policy details, please write to us at care@nidhaperfumes.com."
      }
    ]
  }
};
