import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Link href="/" className="footer-logo" aria-label="Tiara Shades — home">
          <Image
            src="/tiara-shades-icon.png"
            alt="Tiara Shades — Hair & Beauty Salon by Nesrin"
            width={390}
            height={533}
            sizes="120px"
          />
        </Link>
        <div className="fsvc">
          <Link href="/services">Cutting</Link> · <Link href="/services">Colouring</Link> ·{" "}
          <Link href="/services">Threading</Link> · <Link href="/services">Eyebrows</Link> ·{" "}
          <Link href="/services">Eyebrow Tint</Link> · <Link href="/services">Waxing</Link> ·{" "}
          <Link href="/services">Makeup</Link> · <Link href="/services">Facial</Link> ·{" "}
          <Link href="/services">Nails</Link>
        </div>
        <div className="fline"></div>
        <div className="fsmall">
          New Islington, Manchester · WhatsApp 07402 998946 · @tiara_shades_hair_beauty_salon
        </div>
        <div className="fsmall" style={{ marginTop: 14, opacity: 0.6 }}>
           ·{" "}
          <a href="https://www.studiomvp.co.uk/" target="_blank" rel="noopener noreferrer">
            Built by StudioMVP
          </a>
        </div>
      </div>
    </footer>
  );
}
