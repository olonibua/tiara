import Image from "next/image";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  tag?: string;
  image: string;
  imageAlt: string;
};

export default function PageHero({ eyebrow, title, tag, image, imageAlt }: Props) {
  return (
    <header className="page-hero">
      <div className="page-hero-media">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
        <div className="page-hero-overlay" />
      </div>
      <div className="wrap page-hero-inner reveal in">
        <div className="hero-eyebrow" style={{ color: "var(--gold-soft)" }}>
          {eyebrow}
        </div>
        <h1>{title}</h1>
        {tag ? <p className="tag">{tag}</p> : null}
      </div>
    </header>
  );
}
