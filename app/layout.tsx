import type { Metadata } from "next";
import { Suspense } from "react";
import { Figtree, Fraunces, Pixelify_Sans, VT323 } from "next/font/google";
import { SiteChrome, SiteShell } from "@/components/SiteShell";
import { SITE } from "@/data/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Digital & Traditional Artist`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Where traditional mediums meet digital creativity and games art — a studio for canvas and storytelling.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${fraunces.variable} ${pixelify.variable} ${vt323.variable} h-full`}
    >
      <body className="world-game min-h-full">
        <Suspense fallback={<SiteChrome>{children}</SiteChrome>}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
