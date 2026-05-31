import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "../components/PageHero";
import { img } from "../lib/images";

export const metadata: Metadata = {
  title: "Book · Tiara Shades — Hair & Beauty Salon by Nesrin",
  description:
    "By appointment only. Message Nesrin on WhatsApp to book your appointment at Tiara Shades, New Islington, Manchester.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title={
          <>
            Ready to feel <em>crowned?</em>
          </>
        }
        tag="Your beauty is worth my time."
        image={img.salonInterior2}
        imageAlt="Tiara Shades salon waiting area"
      />

      <section className="booking">
        <div className="wrap">
          <div className="book-grid">
            <div className="book-media reveal">
              <Image
                src={img.heroSalon}
                alt="Tiara Shades salon interior"
                fill
                sizes="(max-width: 900px) 90vw, 45vw"
              />
            </div>

            <div className="book-body reveal" style={{ transitionDelay: ".1s" }}>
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
                Get in touch
              </div>
              <h2>
                Message Nesrin <em>directly.</em>
              </h2>
              <p className="tag">By appointment only.</p>
              <p className="sub">
                Send a WhatsApp with the look you&rsquo;re after — Nesrin will reply
                with availability and a time that suits you.
              </p>

              <div className="contact-stack">
                <div className="ccard">
                  <svg className="ic" viewBox="0 0 24 24">
                    <path d="M21 15.5a2 2 0 0 1-2 2 18 18 0 0 1-16-16 2 2 0 0 1 2-2h3l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2z" />
                  </svg>
                  <div>
                    <div className="lab">WhatsApp only</div>
                    <div className="val">07402 998946</div>
                  </div>
                </div>

                <div className="ccard">
                  <svg className="ic" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" />
                  </svg>
                  <div>
                    <div className="lab">Instagram</div>
                    <div className="val">@tiara_shades_hair_beauty_salon</div>
                  </div>
                </div>

                <div className="ccard">
                  <svg className="ic" viewBox="0 0 24 24">
                    <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <div>
                    <div className="lab">Find us</div>
                    <div className="val">New Islington, Manchester</div>
                  </div>
                </div>

                <div className="ccard">
                  <svg className="ic" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <div>
                    <div className="lab">Hours</div>
                    <div className="val">Tue–Sat · By appointment</div>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/447402998946"
                className="btn btn-wa"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message Nesrin on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
