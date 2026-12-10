import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import BrandLogo from "./BrandLogo";
import { Arrow } from "./Icons";

const navigationHrefs = [
  "/#home",
  "/#partner",
  "/#how-it-works",
  "/#benefits",
  "/#faq",
];

export default function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleLanguage() {
    setLang(lang === "ka" ? "en" : "ka");
  }

  return (
    <header className="nav">
      <BrandLogo />

      <nav className={isMenuOpen ? "open" : ""}>
        {t.nav.map((label, index) => (
          <a
            href={navigationHrefs[index]}
            key={label}
            onClick={() => setIsMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <button className="lang" onClick={toggleLanguage}>
        {lang === "ka" ? "EN" : "ქარ"}
      </button>

      <a className="button nav-cta" href="/#partner">
        {t.partner}
        <Arrow />
      </a>

      <button
        className="hamb"
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-label={t.menu}
        aria-expanded={isMenuOpen}
      >
        ☰
      </button>
    </header>
  );
}
