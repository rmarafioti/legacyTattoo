// The footer on every page (rendered by the layout): the shop's name, address and phone, the
// 3D Web Dev credit and the year.
import { ADDRESS, PHONE, PHONE_HREF, SHOP_NAME } from "@/app/_data/site";

import styles from "@/app/_styling/footer.module.css";

export default function Footer() {
  // Evaluated when the static page is built, so it rolls over at the first deploy of a new year.
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.footerName}>{SHOP_NAME}</p>
      <p className={styles.footerAddress}>{ADDRESS}</p>
      <a className={styles.footerPhone} href={PHONE_HREF}>
        {PHONE}
      </a>
      <div className={styles.footerBreak}></div>
      <p className={styles.footerCopyright}>
        Site by{" "}
        <a
          className={styles.footerCredit}
          href="https://3dwebdev.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          3D Web Dev
        </a>{" "}
        copyright {year}
      </p>
    </footer>
  );
}
