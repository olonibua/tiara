import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import { img } from "../lib/images";

export const metadata: Metadata = {
  title: "About · Tiara Shades — Hair & Beauty Salon by Nesrin",
  description:
    "Meet Nesrin and the story behind Tiara Shades — a boutique hair and beauty salon in New Islington, Manchester.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The salon"
        title={
          <>
            A calm, luxurious space in <em>New Islington.</em>
          </>
        }
        tag="Boutique hair & beauty, led by Nesrin."
        image={img.salonInterior2}
        imageAlt="Inside Tiara Shades salon"
      />

      <section>
        <div className="wrap about-grid">
          <div className="about-portrait reveal">
            <Image
              src={img.stylistPortrait}
              alt="Nesrin, founder of Tiara Shades"
              fill
              sizes="(max-width: 900px) 90vw, 45vw"
            />
          </div>
          <div className="about-text reveal" style={{ transitionDelay: ".1s" }}>
            <div className="ey">Meet Nesrin</div>
            <h2>Built on craft, kindness and time.</h2>
            <p>
              Tiara Shades was born from a simple idea: that a good salon
              appointment should never feel rushed. Nesrin has spent years
              refining her craft across cutting, colour and beauty — and built
              this space to deliver every service the way she always wanted
              to: properly, calmly, and with real attention.
            </p>
            <div className="quote">
              &ldquo;Don&rsquo;t hesitate to call or text me — your beauty is worth my time.&rdquo;
            </div>
            <p>
              Tucked into New Islington, the salon is intentionally intimate.
              One client at a time. No double-bookings, no overlapping
              appointments — just the time and care your hair, skin or brows
              actually need.
            </p>
            <div className="stats">
              <div className="stat"><div className="n">9+</div><div className="l">Signature<br />services</div></div>
              <div className="stat"><div className="n">1:1</div><div className="l">Personal<br />attention</div></div>
              <div className="stat"><div className="n">★★★★★</div><div className="l">Client<br />rated</div></div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="ey">Inside the salon</div>
            <h2>Quiet, warm, considered.</h2>
            <p>
              Soft lighting, brushed gold, and a soundtrack you can actually
              talk over. Designed to feel calm from the moment you walk in.
            </p>
          </div>
          <div className="about-interior reveal">
            <div className="tile">
              <Image src={img.salonInterior1} alt="Salon detail" fill sizes="50vw" />
            </div>
            <div className="tile">
              <Image src={img.goldDetail} alt="Gold styling detail" fill sizes="50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <h3>
            Come say <em>hello.</em>
          </h3>
          <p>By appointment only — message Nesrin on WhatsApp.</p>
          <Link href="/book" className="btn btn-gold">
            Book an appointment
          </Link>
        </div>
      </section>
    </>
  );
}
