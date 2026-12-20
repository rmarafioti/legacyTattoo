// The share cards: the 1200 x 630 image a link to this site shows when it is shared (iMessage,
// Facebook, Instagram, X). Both are on the pages' black → aubergine gradient. The site's card is
// the logo beside the shop's name, address and hours; an artist's card is their photo beside their name and the
// shop. Rendered by the opengraph-image and twitter-image routes, at build time and again whenever
// the cms tag is expired, so a card never needs making by hand.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { logoPhoto } from "@/app/_data/photos";
import { ADDRESS, HOURS, SHOP_NAME } from "@/app/_data/site";
import { SHARE_CARD_SIZE } from "@/app/_lib/pageMetadata";

export const SHARE_CARD_CONTENT_TYPE = "image/png";

// The palette of globals.css: ImageResponse can't read CSS variables, so the values are repeated.
const BLACK = "#000000";
const AUBERGINE = "#3b0a2f";
const PARCHMENT = "#e8dfcd";
const GOLD = "#ffd700";

// Both cards' background: the pages' black → aubergine gradient, top to bottom.
const PAGE_GRADIENT = `linear-gradient(180deg, ${BLACK} 0%, ${AUBERGINE} 100%)`;

// The logo's size on the site's card, in its own proportions.
const LOGO_WIDTH = 460;
const LOGO_HEIGHT = Math.round(
  (LOGO_WIDTH * logoPhoto.height) / logoPhoto.width,
);
// An artist's photo fills the card's height in the site's portrait (4:5) frame.
const ARTIST_PHOTO_WIDTH = (SHARE_CARD_SIZE.height * 4) / 5;

// The hours with set times, as the card shows them: "Tue–Sat 1–9 · Sun 12–6".
const HOURS_LINE = HOURS.filter((entry) => entry.short)
  .map((entry) => entry.short)
  .join(" · ");

// ImageResponse reads only ttf, otf or woff files, not the next/font the pages use. Read once,
// from the project root, so the files are traced into the deployment for regeneration.
const FONTS_DIR = join(process.cwd(), "src/app/_fonts");
const fontsLoaded = Promise.all([
  readFile(join(FONTS_DIR, "PlayfairDisplay-SemiBold.ttf")),
  readFile(join(FONTS_DIR, "SourceSans3-Regular.ttf")),
  readFile(join(FONTS_DIR, "SourceSans3-SemiBold.ttf")),
]);

// The card's text styles: the site's gold display heading, then the parchment copy below it, the
// first line set apart from the heading and the second a step smaller.
const HEADING = {
  fontFamily: "Playfair Display",
  fontWeight: 600,
  color: GOLD,
  lineHeight: 1.05,
};
const DETAILS = { fontSize: 38, marginTop: 36 };
const SECONDARY = { fontSize: 32, marginTop: 10, opacity: 0.85 };

// A long artist's name steps down in size so it still fits beside the photo.
function nameSize(name) {
  if (name.length <= 14) return 88;
  if (name.length <= 24) return 72;
  return 60;
}

// The card's columns go straight into its root, whose layout (background, padding, gap) each card
// gives: the image renderer sizes a column by its parent, so an extra wrapper or a fragment
// between them lets the text overflow or squeeze.
async function renderCard(columns, layout) {
  const [playfair, sansRegular, sansSemiBold] = await fontsLoaded;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        color: PARCHMENT,
        fontFamily: "Source Sans 3",
        ...layout,
      }}
    >
      {columns}
    </div>,
    {
      ...SHARE_CARD_SIZE,
      fonts: [
        {
          name: "Playfair Display",
          data: playfair,
          weight: 600,
          style: "normal",
        },
        {
          name: "Source Sans 3",
          data: sansRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "Source Sans 3",
          data: sansSemiBold,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}

// The site's card: the logo (its black made transparent), then the name, address and hours.
export function siteCardImage() {
  return renderCard(
    [
      // ImageResponse draws a plain <img>, not next/image. The card's alt describes it.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key="logo"
        src={logoPhoto.transparentSrc}
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
      />,
      // The rest of the card's width: narrow enough that the name wraps after "Tattoo".
      <div
        key="text"
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
      >
        <div style={{ ...HEADING, fontSize: 80 }}>{SHOP_NAME}</div>
        <div style={DETAILS}>{ADDRESS}</div>
        <div style={SECONDARY}>{HOURS_LINE}</div>
      </div>,
    ],
    {
      alignItems: "center",
      gap: 64,
      padding: "0 80px",
      background: PAGE_GRADIENT,
    },
  );
}

// An artist's card: their photo on the left, their name and the shop on the right. An artist
// without a photo shares the site's card.
export function artistCardImage(profile) {
  if (!profile?.photo) return siteCardImage();

  return renderCard(
    [
      // eslint-disable-next-line @next/next/no-img-element
      <img
        key="photo"
        src={profile.photo.src}
        alt=""
        width={ARTIST_PHOTO_WIDTH}
        height={SHARE_CARD_SIZE.height}
        style={{ objectFit: "cover" }}
      />,
      <div
        key="text"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 72px",
        }}
      >
        <div style={{ fontSize: 32, letterSpacing: "0.3em", opacity: 0.85 }}>
          ARTIST
        </div>
        <div
          style={{
            ...HEADING,
            fontSize: nameSize(profile.name),
            marginTop: 16,
          }}
        >
          {profile.name}
        </div>
        <div style={DETAILS}>{SHOP_NAME}</div>
        <div style={SECONDARY}>{ADDRESS}</div>
      </div>,
    ],
    { background: PAGE_GRADIENT },
  );
}
