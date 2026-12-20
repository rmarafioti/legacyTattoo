// The site's own images: the logo, in the legacy_tattoo folder of the dzpne110u Cloudinary
// account, and the social icons, in public/icons/.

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

export const instagramIcon = {
  src: "/icons/instagram.png",
  alt: "Instagram",
  width: 375,
  height: 375,
};

export const facebookIcon = {
  src: "/icons/facebook.svg",
  alt: "Facebook",
  width: 375,
  height: 375,
};
