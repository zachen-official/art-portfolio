import type { Metadata } from "next";
import { SITE, SITE_SKILLS, SITE_SOFTWARE } from "@/data/site";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <section className="sky-wash px-6 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/artworks/studio-portrait.svg")}
            alt={`Portrait of ${SITE.artistName}`}
            className="w-full"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="text-[11px] uppercase tracking-[0.28em] text-forest/50">
            {SITE.artistName} · {SITE.role}
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-tight">About me</h1>
          <p className="mt-3 text-sm text-forest/60">{SITE.location}</p>
          <div className="mt-8 space-y-6 text-base leading-8 text-forest/75">
            <p>
              I am currently looking for an internship. My work spans character design, 3D concept, and
              traditional painting — from spell-witches and creatures built for games to slower, handmade
              landscapes and portraits.
            </p>
            <p>
              This site gathers selected pieces in one place; a fuller breakdown of 3D work lives on my{" "}
              <a
                href={SITE.artstationUrl}
                className="text-iris underline decoration-gold/60 underline-offset-4 transition-opacity hover:opacity-80"
                target="_blank"
                rel="noreferrer"
              >
                ArtStation
              </a>
              .
            </p>
          </div>

          <dl className="mt-10 space-y-8">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-forest/45">Skills</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {SITE_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="border border-gold/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-forest/80"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-forest/45">
                Software proficiency
              </dt>
              <dd className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-forest/75">
                {SITE_SOFTWARE.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-forest/45">Contact</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-iris underline decoration-gold/60 underline-offset-4"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}