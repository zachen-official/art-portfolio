export const SITE = {
  name: "Studio Kayli",
  artistName: "Kayli Chen",
  role: "Games Artist",
  location: "London, United Kingdom",
  navTitle: "Studio",
  logoSrc: "/brand/logo-nav.png",
  logoAlt: "Kayli studio mark",
  tagline: "MULTIDISCIPLINARY ARTIST / DIGITAL & TRADITIONAL",
  email: "kaylicental@gmail.com",
  artstationUrl: "https://kaylichen.artstation.com",
  artstationLabel: "kaylichen.artstation.com",
  paypalMe: "https://www.paypal.me/YOURHANDLE",
} as const;

export const SITE_SKILLS = ["Character design"] as const;

export const SITE_SOFTWARE = [
  "Maya",
  "ZBrush",
  "Substance 3D Painter",
  "Unreal Engine",
] as const;

export function inquiryMailto(artworkTitle: string) {
  const subject = encodeURIComponent(`Inquiry: ${artworkTitle}`);
  const body = encodeURIComponent(
    `Hello,\n\nI would like to inquire about “${artworkTitle}”.\n\nThank you.`,
  );
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
}

export function paypalMeUrl(price?: string) {
  const base = SITE.paypalMe.replace(/\/$/, "");
  if (!price) return base;
  const amount = price.replace(/[^0-9]/g, "");
  if (!amount) return base;
  return `${base}/${amount}`;
}
