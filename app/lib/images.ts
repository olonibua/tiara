// All IDs HEAD-checked + visually inspected against the brief:
// long flowing gold/brown hair, brunette models, women's salon scenes.
// Matches the Tiara Shades logo (crowned woman, warm gold-brown waves).
const u = (id: string, w = 1400, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const img = {
  // hero / portraits / interiors
  heroSalon: u("1633681926022-84c23e8cb2d6", 1600),       // warm modern salon interior
  stylistPortrait: u("1494790108377-be9c29b29330", 1200), // brunette laughing — Nesrin proxy
  salonInterior1: u("1560066984-138dadb4c035", 1400),     // salon scene
  salonInterior2: u("1521590832167-7bcbfaa6381f", 1400),  // salon chairs + mirror

  // services (women's hair & beauty)
  cutting: u("1559599101-f09722fb4948", 1200),     // stylists holding scissors
  colouring: u("1502323777036-f29e3972d82f", 1200), // warm brown waves profile
  balayage: u("1500917293891-ef795e70e1f6", 1200),  // long honey-brown wavy hair
  threading: u("1521146764736-56c929d59c83", 1200), // brunette face / brows
  brows: u("1488426862026-3ee34a7d66df", 1200),     // brunette portrait, defined brows
  waxing: u("1570172619644-dfd03ed5d881", 1200),    // calm treatment scene
  makeup: u("1487412947147-5cebf100ffc2", 1200),    // makeup close-up
  bridal: u("1571513800374-df1bbe650e56", 1200),    // elegant ponytail, cream styling
  facial: u("1616394584738-fc6e612e71b9", 1200),    // facial mask
  nails: u("1604654894610-df63bc536371", 1200),     // dark / tortoise nails

  // additional looks for gallery
  blowDry: u("1562322140-8baeececf3df", 1200),       // stylist + hairdryer
  styled: u("1488508872907-592763824245", 1200),     // brunette long flowing brown hair
  beforeAfter: u("1580489944761-15a19d654956", 1200), // brunette confident portrait
  hairFlowing: u("1531746020798-e6953c6e8e04", 1200), // brunette bun close
  lipstick: u("1438761681033-6461ffad8d80", 1200),   // warm auburn portrait
  goldDetail: u("1532074205216-d0e1f4b87368", 1200), // brown-hair profile, moody warm light
  hairTools: u("1580618672591-eb180b1a973f", 1200),  // back of head, brown blow-dry
  womanSmile: u("1580618672591-eb180b1a973f", 1200), // (same — happy salon moment)
};

export type ImageKey = keyof typeof img;
