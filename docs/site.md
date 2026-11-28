# Legacy Tattoo Chicago: this site

Everything particular to this website. Once the site is onboarded to the CMS, the shared CMS docs arrive in `docs/cms/`; where they say "recorded in `docs/site.md`", the value is below.

## Site Details

| Detail              | Value                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website name        | Legacy Tattoo Chicago                                                                                                                                                                                                                                                                                                                                                                                                               |
| Production URL      | `https://www.legacytattoochicago.com`: serves with no redirect, so it is the exact URL to store in the CMS at onboarding. `https://legacytattoochicago.com` 308-redirects to it, and `https://legacy-tattoo.vercel.app` also serves (checked 2026-11-28).                                                                                                                                                                           |
| Vercel project      | `legacy-tattoo`                                                                                                                                                                                                                                                                                                                                                                                                                     |
| CMS media folder    | None yet: given by the CMS at onboarding.                                                                                                                                                                                                                                                                                                                                                                                           |
| Static image folder | `legacy_tattoo` on Cloudinary cloud `dzpne110u` (the logo), and `public/icons/` (the Instagram and Facebook icons), both listed in `_data/photos.js`.                                                                                                                                                                                                                                                                               |
| Pages               | `/`: the logo, address and phone, a Contact Us button (narrow screens only, scrolls to the form), the intro copy beside the SnapWidget Instagram feed, the hours, the Google map, the Instagram and Facebook links, the contact form, and the footer (name, address, phone, a credit linking to 3D Web Dev, and the year).                                                                                                          |
| Newsletter          | None.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Contact form        | Name, email, phone (required, a US 10-digit number, formatted `773 697 9793` as typed), artist (a dropdown: `ARTISTS` in `_data/contactOptions.js`), when they'd like to get tattooed (`PREFERRED_DAYS`, same file), and additional information. No photos. Every field is required. Sent by EmailJS from the browser (service `Patdoh-fibtuj-dykpo4`, template `template_n87aapr`), until the client agrees to move it to the CMS. |

`next/image` loads remote images only from `res.cloudinary.com/dzpne110u/image/upload/**/legacy_tattoo/**`, set in `next.config.mjs`.

## Abilities this site uses

None yet.

## Quirks

- **Embeds:** the Instagram feed is a SnapWidget iframe (`https://snapwidget.com/embed/1087637`) and the map is a Google Maps embed iframe. Both are kept as they are; neither goes through `next/image`.
- **Theme:** the site's own look is the default whatever the visitor's system preference; the accessibility menu's Dark theme is a plainer dark look, with dark form fields and modal. A visitor's menu settings are saved in their browser and apply just after the page loads (CLAUDE.md → Standard on every site).
- **Phone placeholder:** the field shows `(XXX) XXX-XXXX` but formats the number as `773 697 9793`, which is what the shop receives. This is how it worked with `cleave.js` before.
- **The footer year** is evaluated when the static page is built, so it rolls over at the first deploy of a new year.
- **The EmailJS template's variables** are the form fields' `name`s (`user_name`, `user_email`, `user_phone`, `artist_choice`, `date_choice`, `user_message`). Renaming a field breaks the email.
