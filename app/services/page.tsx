import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import { img } from "../lib/images";

export const metadata: Metadata = {
  title: "Services · Tiara Shades — Hair & Beauty Salon by Nesrin",
  description:
    "Cutting, colouring, threading, brows, waxing, makeup, facials and nails — every service at Tiara Shades, Manchester.",
};

type Service = {
  num: string;
  title: string;
  image: string;
  alt: string;
  blurb: string;
  details: string;
  price: string;
};

const services: Service[] = [
  {
    num: "01",
    title: "Cutting",
    image: img.cutting,
    alt: "Precision haircut at Tiara Shades",
    blurb:
      "Precision cuts and restyles tailored to your face shape, hair type and the life you actually live.",
    details:
      "Includes consultation, wash, condition and finish. We take the time to understand your hair before a single snip — so the cut still looks beautiful three weeks in.",
    price: "From £45",
  },
  {
    num: "02",
    title: "Colouring",
    image: img.colouring,
    alt: "Hair colour application",
    blurb:
      "Full colour, root retouch, balayage and bespoke tones that catch the light beautifully.",
    details:
      "From a soft refresh to a complete transformation. Bond-care included on all lightening services to keep your hair feeling as good as it looks.",
    price: "From £85",
  },
  {
    num: "03",
    title: "Balayage & Highlights",
    image: img.balayage,
    alt: "Balayage hair colour",
    blurb:
      "Hand-painted lightening that grows out softly — no harsh regrowth lines, just light.",
    details:
      "Foilyage, classic balayage, micro-highlights or face-frame brightening — finished with a glossing toner for that hair-feed glow.",
    price: "From £140",
  },
  {
    num: "04",
    title: "Threading",
    image: img.threading,
    alt: "Brow threading technique",
    blurb:
      "Clean, defined shaping using the traditional threading technique. Precise, gentle, fast.",
    details:
      "Brows, lip, chin or full face. A great option for sensitive skin, and the most accurate way to redraw a brow shape.",
    price: "From £8",
  },
  {
    num: "05",
    title: "Eyebrows & Tint",
    image: img.brows,
    alt: "Sculpted eyebrows with tint",
    blurb:
      "Sculpted, balanced brows with optional tint for lasting definition between visits.",
    details:
      "Mapped to your bone structure, not a trend. Includes shape, tidy, tint and a quick brow-care chat so the regrowth stays neat.",
    price: "From £18",
  },
  {
    num: "06",
    title: "Waxing",
    image: img.waxing,
    alt: "Salon waxing service",
    blurb:
      "Smooth, gentle hair removal using premium warm wax — kind to sensitive skin.",
    details:
      "Brow, lip, chin, full-face, arms or legs. Honest aftercare advice included; we want regrowth softer, not harsher.",
    price: "From £10",
  },
  {
    num: "07",
    title: "Makeup",
    image: img.makeup,
    alt: "Makeup application",
    blurb:
      "Soft glam to full occasion looks — for weddings, events, photoshoots and big nights out.",
    details:
      "Consultation first, then a flawless application using long-wear, photograph-friendly products. Lashes included.",
    price: "From £55",
  },
  {
    num: "08",
    title: "Bridal Makeup",
    image: img.bridal,
    alt: "Bridal makeup look",
    blurb:
      "A bridal experience designed around you — calm, considered, and timeless on camera.",
    details:
      "Trial session, wedding-day application, lashes and a touch-up kit. Travel available for Manchester and the North West.",
    price: "From £180",
  },
  {
    num: "09",
    title: "Facials",
    image: img.facial,
    alt: "Facial treatment",
    blurb:
      "Cleansing and rejuvenating facials to leave your skin glowing and refreshed.",
    details:
      "Express glow, deep cleanse or hydration facial — finished with a gentle facial massage. Always tailored to your skin on the day.",
    price: "From £45",
  },
  {
    num: "10",
    title: "Nails",
    image: img.nails,
    alt: "Manicure",
    blurb:
      "Manicures and finishes that complete the look, top to fingertips.",
    details:
      "Classic manicure, gel, builder gel or french. Cuticle care, shape and finish, with a colour edit if you can't decide.",
    price: "From £25",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title={
          <>
            Refined craft, <em>delivered with care.</em>
          </>
        }
        tag="Every treatment, given the time it deserves."
        image={img.salonInterior1}
        imageAlt="Inside Tiara Shades salon"
      />

      <section>
        <div className="wrap">
          {services.map((s, i) => (
            <div
              key={s.num}
              className={`svc-row reveal ${i % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="svc-row-media">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 900px) 90vw, 45vw"
                />
              </div>
              <div className="svc-row-body">
                <div className="num">— {s.num} —</div>
                <h2>{s.title}</h2>
                <p>{s.blurb}</p>
                <p>{s.details}</p>
                <div className="price">{s.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <h3>
            Ready to find <em>your shade?</em>
          </h3>
          <p>Message Nesrin to build the perfect appointment for you.</p>
          <Link href="/book" className="btn btn-gold">
            Book an appointment
          </Link>
        </div>
      </section>
    </>
  );
}
