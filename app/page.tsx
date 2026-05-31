import Image from "next/image";
import Link from "next/link";
import { img } from "./lib/images";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="wrap hero-grid">
          <div className="reveal in">
            <div className="hero-eyebrow">New Islington · Manchester</div>
            <h1>
              Where beauty<br />is <em>crowned.</em>
            </h1>
            <p className="tag">
              &ldquo;Don&rsquo;t hesitate to call or text me — your beauty is worth my time.&rdquo;
            </p>
            <p className="sub">
              A boutique hair &amp; beauty salon by Nesrin. Cutting, colour, brows,
              makeup &amp; more — refined craft in a calm, luxurious setting.
            </p>
            <div className="btn-row">
              <Link href="/book" className="btn btn-gold">
                Book an appointment
              </Link>
              <Link href="/services" className="btn btn-ghost">
                View services
              </Link>
            </div>
          </div>
          <div className="reveal in" style={{ transitionDelay: ".15s" }}>
            <div className="hero-image-card">
              <div className="hic-clip">
                <Image
                  src={img.heroSalon}
                  alt="Tiara Shades — luxurious boutique salon interior"
                  fill
                  priority
                  sizes="(max-width: 900px) 90vw, 45vw"
                />
              </div>
              <div className="hi-cap">
                <div className="hi-name">TIARA SHADES</div>
                <div className="hi-sub">by Nesrin · New Islington</div>
              </div>
              <div className="float-badge">
                By appointment · <b>WhatsApp 07402 998946</b>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SERVICES PREVIEW */}
      <section className="services" id="services">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="ey">What we offer</div>
            <h2>Our Services</h2>
            <div className="rule" style={{ marginTop: 18 }}>
              <span></span>
              <svg><use href="#crown" /></svg>
              <span></span>
            </div>
            <p>
              Every treatment, delivered with precision and care — so you leave
              feeling like royalty.
            </p>
          </div>
          <div className="svc-grid">
            {[
              { n: "01", t: "Cutting", d: "Precision cuts and restyles tailored to your face, hair type and lifestyle." },
              { n: "02", t: "Colouring", d: "Full colour, balayage and bespoke tones that catch the light beautifully." },
              { n: "03", t: "Threading", d: "Clean, defined shaping with the traditional threading technique." },
              { n: "04", t: "Eyebrows & Tint", d: "Sculpted, balanced brows with optional tint for lasting definition." },
              { n: "05", t: "Waxing", d: "Smooth, gentle hair removal using premium products for sensitive skin." },
              { n: "06", t: "Makeup", d: "Soft glam to full occasion looks for weddings, events and photoshoots." },
              { n: "07", t: "Facials", d: "Cleansing and rejuvenating facials to leave skin glowing and refreshed." },
              { n: "08", t: "Nails", d: "Manicures and finishes that complete the look, top to fingertips." },
            ].map((s, i) => (
              <div key={s.n} className="svc reveal" style={i ? { transitionDelay: `${(i % 3) * 0.05}s` } : undefined}>
                <div className="num">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
            <div
              className="svc reveal"
              style={{
                transitionDelay: ".1s",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                background: "linear-gradient(160deg,var(--gold-pale),var(--cream))",
              }}
            >
              <div className="num" style={{ color: "var(--gold)" }}>✦</div>
              <h3 style={{ color: "var(--ink)" }}>See full menu</h3>
              <p style={{ marginBottom: 18 }}>
                Pricing, timings and the full service list — all on the services page.
              </p>
              <Link href="/services" className="btn btn-gold" style={{ padding: "12px 22px" }}>
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section id="about">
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
            <div className="ey">The salon</div>
            <h2>A calm, luxurious space in New Islington</h2>
            <p>
              Tiara Shades is a boutique hair and beauty salon led by Nesrin,
              tucked in the heart of New Islington, Manchester. A place built
              around one simple belief — that your time and your beauty are
              worth doing properly.
            </p>
            <div className="quote">&ldquo;Your beauty is worth my time.&rdquo;</div>
            <p>
              From a fresh cut or colour to brows, facials and makeup, every
              appointment is unhurried, personal and finished with genuine care.
            </p>
            <div className="stats">
              <div className="stat"><div className="n">9+</div><div className="l">Signature<br />services</div></div>
              <div className="stat"><div className="n">1:1</div><div className="l">Personal<br />attention</div></div>
              <div className="stat"><div className="n">★★★★★</div><div className="l">Client<br />rated</div></div>
            </div>
            <div className="btn-row" style={{ marginTop: 30 }}>
              <Link href="/about" className="btn btn-ghost">Read our story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="gallery" id="gallery">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="ey" style={{ color: "var(--gold-soft)" }}>The work</div>
            <h2>Transformations</h2>
            <p>A glimpse of the looks created at Tiara Shades.</p>
          </div>
          <div className="gal-grid reveal">
            <div className="gal tall">
              <Image src={img.colouring} alt="Colour transformation" fill sizes="25vw" />
              <span>Colour</span>
            </div>
            <div className="gal">
              <Image src={img.cutting} alt="Cut & style" fill sizes="25vw" />
              <span>Cut &amp; style</span>
            </div>
            <div className="gal">
              <Image src={img.brows} alt="Brows" fill sizes="25vw" />
              <span>Brows</span>
            </div>
            <div className="gal wide">
              <Image src={img.bridal} alt="Bridal makeup" fill sizes="50vw" />
              <span>Bridal makeup</span>
            </div>
            <div className="gal">
              <Image src={img.balayage} alt="Balayage" fill sizes="25vw" />
              <span>Balayage</span>
            </div>
            <div className="gal">
              <Image src={img.blowDry} alt="Blow dry" fill sizes="25vw" />
              <span>Blow dry</span>
            </div>
            <div className="gal wide">
              <Image src={img.beforeAfter} alt="Before & after" fill sizes="50vw" />
              <span>Before &amp; after</span>
            </div>
          </div>
          <p className="gal-note" style={{ marginTop: 36 }}>
            <Link href="/gallery" style={{ color: "var(--gold-soft)" }}>
              View the full gallery →
            </Link>
          </p>
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section id="reviews">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="ey">Kind words</div>
            <h2>Loved by clients</h2>
            <div className="rule" style={{ marginTop: 18 }}>
              <span></span>
              <svg><use href="#crown" /></svg>
              <span></span>
            </div>
          </div>
          <div className="tst-grid">
            <div className="tst reveal">
              <div className="stars">★★★★★</div>
              <p>&ldquo;Great haircut and a fabulous blow dry. Lovely, relaxed atmosphere too.&rdquo;</p>
              <div className="who">— Verified client</div>
            </div>
            <div className="tst reveal" style={{ transitionDelay: ".08s" }}>
              <div className="stars">★★★★★</div>
              <p>&ldquo;Nesrin takes her time and really listens. I left feeling completely pampered.&rdquo;</p>
              <div className="who">— Salon guest</div>
            </div>
            <div className="tst reveal" style={{ transitionDelay: ".16s" }}>
              <div className="stars">★★★★★</div>
              <p>&ldquo;Beautiful little salon, luxurious and calm. My brows have never looked better.&rdquo;</p>
              <div className="who">— Regular client</div>
            </div>
          </div>
          <p className="gal-note" style={{ marginTop: 36, color: "var(--gold)" }}>
            <Link href="/reviews" style={{ color: "var(--gold)" }}>
              Read more reviews →
            </Link>
          </p>
        </div>
      </section>

      {/* BOOKING PREVIEW */}
      <section className="booking" id="book">
        <div className="wrap reveal">
          <div
            className="ey"
            style={{
              fontSize: ".7rem",
              letterSpacing: ".42em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: 18,
            }}
          >
            Appointments
          </div>
          <h2>Ready to feel <em>crowned?</em></h2>
          <p className="tag">Your beauty is worth my time.</p>
          <p className="sub">
            By appointment only. Message Nesrin on WhatsApp to find a time that suits you.
          </p>
          <div className="contact-row">
            <div className="ccard">
              <svg className="ic" viewBox="0 0 24 24">
                <path d="M21 15.5a2 2 0 0 1-2 2 18 18 0 0 1-16-16 2 2 0 0 1 2-2h3l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2z" />
              </svg>
              <div className="lab">WhatsApp only</div>
              <div className="val">07402 998946</div>
            </div>
            <div className="ccard">
              <svg className="ic" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
              <div className="lab">Follow on Instagram</div>
              <div className="val">@tiara_shades</div>
            </div>
            <div className="ccard">
              <svg className="ic" viewBox="0 0 24 24">
                <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <div className="lab">Find us</div>
              <div className="val">New Islington</div>
            </div>
          </div>
          <a href="https://wa.me/447402998946" className="btn btn-wa">
            Message Nesrin on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
