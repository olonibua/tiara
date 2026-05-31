import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import { img } from "../lib/images";

export const metadata: Metadata = {
  title: "Reviews · Tiara Shades — Hair & Beauty Salon by Nesrin",
  description:
    "What clients say about Tiara Shades — kind words from people who know exactly what unhurried beauty feels like.",
};

const reviews = [
  { q: "Great haircut and a fabulous blow dry. Lovely, relaxed atmosphere too.", who: "Verified client" },
  { q: "Nesrin takes her time and really listens. I left feeling completely pampered.", who: "Salon guest" },
  { q: "Beautiful little salon, luxurious and calm. My brows have never looked better.", who: "Regular client" },
  { q: "First-time client, won't be the last. Honest advice on colour, no rushing, gorgeous result.", who: "New client" },
  { q: "My bridal makeup was beyond what I imagined. I felt like myself, just glowing.", who: "Bride" },
  { q: "Threading is so quick and so neat — and the shape lasts properly between visits.", who: "Repeat client" },
  { q: "Calm, warm, and genuinely talented. I drive across Manchester for my appointments.", who: "Loyal client" },
  { q: "The balayage was worth every penny. Hair felt healthier afterwards too.", who: "Colour client" },
  { q: "Lovely facial — skin glowed for days. Already booked in again.", who: "Skin care client" },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Kind words"
        title={
          <>
            Loved by <em>clients.</em>
          </>
        }
        tag="The reason we keep doing it the slow way."
        image={img.womanSmile}
        imageAlt="Happy client at Tiara Shades"
      />

      <section>
        <div className="wrap">
          <div className="reviews-feature reveal">
            <div className="reviews-feature-media">
              <Image
                src={img.bridal}
                alt="Bridal client at Tiara Shades"
                fill
                sizes="(max-width: 900px) 90vw, 45vw"
              />
            </div>
            <div>
              <div className="ey" style={{ color: "var(--gold)", marginBottom: 18, fontSize: ".7rem", letterSpacing: ".42em", textTransform: "uppercase" }}>
                Featured review
              </div>
              <div className="feature-quote">
                &ldquo;Honestly the best salon I&rsquo;ve been to in Manchester. Nesrin is a
                proper artist — she listened, she advised, and she made my hair
                feel like mine again.&rdquo;
              </div>
              <div className="feature-who">— Long-time client</div>
            </div>
          </div>

          <div className="sec-head reveal" style={{ marginBottom: 48 }}>
            <div className="ey">More reviews</div>
            <h2>From the salon book</h2>
            <div className="rule" style={{ marginTop: 18 }}>
              <span></span>
              <svg><use href="#crown" /></svg>
              <span></span>
            </div>
          </div>

          <div className="tst-grid">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="tst reveal"
                style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              >
                <div className="stars">★★★★★</div>
                <p>&ldquo;{r.q}&rdquo;</p>
                <div className="who">— {r.who}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="wrap">
          <h3>
            Become the <em>next kind word.</em>
          </h3>
          <p>Book in, and we&rsquo;ll do the rest.</p>
          <Link href="/book" className="btn btn-gold">
            Book an appointment
          </Link>
        </div>
      </section>
    </>
  );
}
