import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import { img } from "../lib/images";

export const metadata: Metadata = {
  title: "Gallery · Tiara Shades — Hair & Beauty Salon by Nesrin",
  description:
    "A glimpse of the cuts, colours, brows and bridal looks created at Tiara Shades, New Islington Manchester.",
};

type Tile = {
  src: string;
  alt: string;
  label: string;
  className?: string;
};

const tiles: Tile[] = [
  { src: img.colouring, alt: "Colour transformation", label: "Colour", className: "tall" },
  { src: img.cutting, alt: "Cut & style", label: "Cut & style" },
  { src: img.brows, alt: "Eyebrows", label: "Brows" },
  { src: img.bridal, alt: "Bridal makeup", label: "Bridal makeup", className: "wide" },
  { src: img.balayage, alt: "Balayage", label: "Balayage" },
  { src: img.blowDry, alt: "Blow dry", label: "Blow dry" },
  { src: img.beforeAfter, alt: "Before and after", label: "Before & after", className: "wide" },
  { src: img.makeup, alt: "Soft glam makeup", label: "Soft glam" },
  { src: img.facial, alt: "Facial glow", label: "Glow facial", className: "tall" },
  { src: img.nails, alt: "Manicure", label: "Nails" },
  { src: img.lipstick, alt: "Lip detail", label: "Detail" },
  { src: img.threading, alt: "Threading", label: "Threading" },
  { src: img.womanSmile, alt: "Happy client", label: "Finished look", className: "wide" },
  { src: img.hairFlowing, alt: "Long hair gloss", label: "Gloss" },
  { src: img.styled, alt: "Styled hair", label: "Styled" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="The work"
        title={
          <>
            Transformations, <em>crowned in detail.</em>
          </>
        }
        tag="A growing book of looks created at Tiara Shades."
        image={img.bridal}
        imageAlt="Bridal makeup look"
      />

      <section>
        <div className="wrap">
          <div className="gal-grid reveal">
            {tiles.map((t, i) => (
              <div key={i} className={`gal ${t.className ?? ""}`}>
                <Image src={t.src} alt={t.alt} fill sizes="(max-width:900px) 50vw, 25vw" />
                <span>{t.label}</span>
              </div>
            ))}
          </div>
          <p className="gal-note" style={{ marginTop: 36 }}>
            Real photos from{" "}
            <a
              href="https://instagram.com/tiara_shades_hair_beauty_salon"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--gold)" }}
            >
              @tiara_shades_hair_beauty_salon
            </a>{" "}
            — refresh often.
          </p>
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <h3>
            Want <em>this look</em> next?
          </h3>
          <p>Message Nesrin with your reference — we&rsquo;ll build the appointment around it.</p>
          <Link href="/book" className="btn btn-gold">
            Book an appointment
          </Link>
        </div>
      </section>
    </>
  );
}
