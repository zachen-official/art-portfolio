export type ArtworkCategory = "digital" | "oil" | "game";
export type ArtworkStatus = "available" | "sold" | "archived";
export type ArtworkOrientation = "portrait" | "landscape" | "square";

export type Artwork = {
  slug: string;
  title: string;
  year: number;
  medium: string;
  technique: string;
  category: ArtworkCategory;
  collection?: string;
  orientation: ArtworkOrientation;
  status: ArtworkStatus;
  dimensions?: string;
  price?: string;
  description: string;
  image: string;
  /** Additional views (process shots, turnarounds, etc.) */
  gallery?: string[];
  video?: string;
  featured?: boolean;
};

export const artworks: Artwork[] = [
  {
    slug: "eclipsed-by-enchantment",
    title: "Eclipsed By Enchantment",
    year: 2025,
    medium: "3D Character Design",
    technique: "High-poly spell-witch concept — gown, jewelry, and asset breakdowns",
    category: "game",
    collection: "Character Design",
    orientation: "landscape",
    status: "available",
    description:
      "Verna, a spell witch in Victorian-inspired dress and emerald jewelry. The project traces how past eras echo in the present through detailed modeling, props, and narrative-focused turnarounds.",
    image: "/artworks/eclipsed-by-enchantment/panel-1.jpg",
    gallery: [
      "/artworks/eclipsed-by-enchantment/panel-1.jpg",
      "/artworks/eclipsed-by-enchantment/panel-2.jpg",
      "/artworks/eclipsed-by-enchantment/panel-3.jpg",
      "/artworks/eclipsed-by-enchantment/panel-4.jpg",
      "/artworks/eclipsed-by-enchantment/panel-5.jpg",
      "/artworks/eclipsed-by-enchantment/panel-6.jpg",
    ],
    featured: true,
  },
  {
    slug: "quiet-horizons",
    title: "Quiet Horizons",
    year: 2024,
    medium: "Oil on Canvas",
    technique: "Layered glazes over a warm ground, with atmospheric edges",
    category: "oil",
    collection: "Landscapes",
    orientation: "landscape",
    status: "available",
    dimensions: "36 × 24 in",
    price: "$2,400",
    description:
      "A late afternoon valley held in haze. The work is concerned with the moment land meets sky, when distance becomes a kind of silence.",
    image: "/artworks/quiet-horizons.svg",
  },
  {
    slug: "demon-baker-sculpt",
    title: "Demon Baker Sculpt",
    year: 2026,
    medium: "Digital Sculpture",
    technique: "ZBrush character bust — chef-demon concept in progress",
    category: "game",
    collection: "Midnight Confection",
    orientation: "landscape",
    status: "available",
    description:
      "Sculptural study for a demonic pastry chef: horns, third eye, and toque built as a game-ready character bust before paint and costume passes.",
    image: "/artworks/demon-baker-sculpt/view-2.png",
    gallery: [
      "/artworks/demon-baker-sculpt/view-1.png",
      "/artworks/demon-baker-sculpt/view-2.png",
      "/artworks/demon-baker-sculpt/view-3.png",
    ],
    featured: true,
  },
  {
    slug: "emerald-gaze",
    title: "Emerald Gaze",
    year: 2025,
    medium: "Digital Painting",
    technique: "Portrait study — golden gown, emerald earring, and restrained warmth",
    category: "oil",
    collection: "Portraits",
    orientation: "portrait",
    status: "available",
    description:
      "A quiet portrait held between worry and wonder — hands at the lips, red eyes catching the light, and fabric that pools like late afternoon.",
    image: "/artworks/emerald-gaze/painting.jpg",
    featured: true,
  },
  {
    slug: "midnight-confection",
    title: "Midnight Confection",
    year: 2026,
    medium: "Game Character Concept",
    technique: "3D turnaround, wireframe mesh, and UV layout for a demon pastry chef",
    category: "game",
    collection: "Midnight Confection",
    orientation: "landscape",
    status: "available",
    description:
      "Full-color character turnaround for a horned chef-server — striped uniform, apron, and third eye — with production wireframe and UV passes for games art.",
    image: "/artworks/midnight-confection/turnaround.png",
    gallery: [
      "/artworks/midnight-confection/turnaround.png",
      "/artworks/midnight-confection/wire-mesh.png",
      "/artworks/midnight-confection/uv-layout.png",
    ],
    featured: true,
  },
  {
    slug: "distant-places",
    title: "Distant Places",
    year: 2024,
    medium: "Oil on Canvas",
    technique: "Soft atmospheric perspective with restrained palette",
    category: "oil",
    collection: "Landscapes",
    orientation: "landscape",
    status: "available",
    dimensions: "40 × 20 in",
    price: "$2,800",
    description:
      "Far hills dissolve into weather. The composition invites the eye to travel without arriving, lingering in the space between.",
    image: "/artworks/distant-places.svg",
  },
  {
    slug: "valley-haze",
    title: "Valley Haze",
    year: 2022,
    medium: "Oil on Canvas",
    technique: "Cool mists over warm earth tones",
    category: "oil",
    collection: "Landscapes",
    orientation: "landscape",
    status: "available",
    dimensions: "30 × 20 in",
    price: "$1,950",
    description:
      "Morning settling into a low valley. Edges are allowed to blur so the landscape feels breathed rather than drawn.",
    image: "/artworks/valley-haze.svg",
  },
  {
    slug: "jackalope-process",
    title: "Jackalope Process",
    year: 2026,
    medium: "3D Creature Design",
    technique: "Sculpt progression, lighting passes, and painted render for a horned jackalope beast",
    category: "game",
    collection: "Creature Design",
    orientation: "landscape",
    status: "available",
    description:
      "From clay sculpt and turnaround studies to fog-lit lighting grids and a final painted creature — a jackalope-inspired horror design built for games.",
    image: "/artworks/jackalope-process/final-render.jpg",
    gallery: [
      "/artworks/jackalope-process/final-render.jpg",
      "/artworks/jackalope-process/lighting-pass-grid.png",
      "/artworks/jackalope-process/sculpt-progress-grid.png",
      "/artworks/jackalope-process/model-turnaround.png",
    ],
    featured: true,
  },
  {
    slug: "evening-field",
    title: "Evening Field",
    year: 2021,
    medium: "Oil on Canvas",
    technique: "Warm scumbles and low-contrast dusk",
    category: "oil",
    collection: "Landscapes",
    orientation: "landscape",
    status: "sold",
    dimensions: "28 × 18 in",
    description:
      "A field at the edge of night. This work has found a home; it remains in the archive as part of the landscape sequence.",
    image: "/artworks/evening-field.svg",
  },
  {
    slug: "drift",
    title: "Drift",
    year: 2023,
    medium: "Digital Artwork",
    technique: "Cloud-like mesh and slow opacity shifts",
    category: "digital",
    orientation: "portrait",
    status: "archived",
    description:
      "An early study of weightless form. Kept in the archive as a note toward later motion pieces.",
    image: "/artworks/drift.svg",
  },
  {
    slug: "moonlit-arch",
    title: "Moonlit Arch",
    year: 2025,
    medium: "Digital Painting",
    technique: "Fantasy portrait — stone arch, alpine haze, and luminous vine light",
    category: "oil",
    collection: "Portraits",
    orientation: "portrait",
    status: "available",
    description:
      "A red-haired figure beneath ivy and stone, turning toward the viewer as green light gathers at her hands — mountains, moon, and lavender fields beyond the arch.",
    image: "/artworks/moonlit-arch/painting.jpg",
    featured: true,
  },
  {
    slug: "still-current",
    title: "Still Current",
    year: 2025,
    medium: "Digital Animation",
    technique: "Looping water-plane refraction",
    category: "digital",
    collection: "Motion Studies",
    orientation: "landscape",
    status: "available",
    description:
      "A surface that never quite settles. The animation holds a single, patient rhythm—current without destination.",
    image: "/artworks/still-current.svg",
  },
];

export function getArtwork(slug: string) {
  return artworks.find((artwork) => artwork.slug === slug);
}

/** Matches featured order on kaylichen.artstation.com */
export const ARTWORK_DISPLAY_ORDER = [
  "eclipsed-by-enchantment",
  "jackalope-process",
  "demon-baker-sculpt",
  "midnight-confection",
  "emerald-gaze",
  "moonlit-arch",
  "quiet-horizons",
  "distant-places",
  "valley-haze",
  "evening-field",
  "drift",
  "still-current",
] as const;

export function sortArtworksByDisplayOrder(items: Artwork[]) {
  return [...items].sort((a, b) => {
    const aIndex = ARTWORK_DISPLAY_ORDER.indexOf(
      a.slug as (typeof ARTWORK_DISPLAY_ORDER)[number],
    );
    const bIndex = ARTWORK_DISPLAY_ORDER.indexOf(
      b.slug as (typeof ARTWORK_DISPLAY_ORDER)[number],
    );
    const rankA = aIndex === -1 ? ARTWORK_DISPLAY_ORDER.length : aIndex;
    const rankB = bIndex === -1 ? ARTWORK_DISPLAY_ORDER.length : bIndex;
    return rankA - rankB;
  });
}

export function getFeaturedArtworks() {
  return sortArtworksByDisplayOrder(artworks.filter((artwork) => artwork.featured));
}

export function getArtworkSlugs() {
  return artworks.map((artwork) => artwork.slug);
}

export function categoryLabel(category: ArtworkCategory) {
  if (category === "oil") return "Traditional Mediums";
  if (category === "game") return "3D Concept Game Art";
  return "Digital & Animation";
}
