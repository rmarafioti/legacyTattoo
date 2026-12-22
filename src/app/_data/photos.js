// The site's own images: the logo and the storefront photo, in the legacy_tattoo folder of the
// dzpne110u Cloudinary account. The Instagram and Facebook icons are react-icons glyphs (page.js),
// not images.

export const logoPhoto = {
  src: "https://res.cloudinary.com/dzpne110u/image/upload/v1737672344/legacy_tattoo/image2_eoz1lg.jpg",
  alt: "Legacy Tattoo Logo",
  width: 1981,
  height: 1886,
  // The same logo with its black background made transparent by Cloudinary (a PNG), for the
  // site's share card, so it sits on the card's black → aubergine gradient without a box.
  transparentSrc:
    "https://res.cloudinary.com/dzpne110u/image/upload/e_make_transparent:12,co_black/v1737672344/legacy_tattoo/image2_eoz1lg.png",
};

// The shop's painted front on Milwaukee Ave., beside the home page's intro. Its camera and location
// metadata were stripped before upload.
export const storefrontPhoto = {
  src: "https://res.cloudinary.com/dzpne110u/image/upload/v1797868312/legacy_tattoo/legacy-storefront_duikox.jpg",
  alt: "Legacy Tattoo's painted storefront at 2828 N. Milwaukee Ave., Chicago",
  width: 2569,
  height: 2971,
};
