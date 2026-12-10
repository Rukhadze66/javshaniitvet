import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import BrandLogo from "./BrandLogo";

type LegalPage = "privacy" | "terms" | null;

export default function SiteFooter() {
  const { lang, t } = useLanguage();
  const [openLegalPage, setOpenLegalPage] = useState<LegalPage>(null);
  const isGeorgian = lang === "ka";
  const categories = isGeorgian
    ? ["ბოულინგი", "ბილიარდი", "თამაშები", "რესტორნები და კაფეები", "ღონისძიებები", "კარტინგი"]
    : ["Bowling", "Billiards", "Game zones", "Restaurants & cafes", "Events", "Karting"];

  return (
    <>
      <footer className="site-footer">
        <div className="footer-columns">
          <div className="footer-brand">
            <BrandLogo dark />
            <p>
              {isGeorgian
                ? "შენი საყვარელი გართობის ადგილები ერთ სივრცეში."
                : "Your favorite entertainment places, all in one place."}
            </p>
            <div className="social-links">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="social-dot" cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path className="social-fill" d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.4C17.3 1.2 16.3 1 15 1c-3.5 0-5.5 2.1-5.5 5.8V9H6v4h3.5v8H14Z" />
                </svg>
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path className="social-fill" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3>{isGeorgian ? "სწრაფი ბმულები" : "Quick links"}</h3>
            <a href="#home">{isGeorgian ? "მთავარი" : "Home"}</a>
            <a href="#popular-places">
              {isGeorgian ? "პოპულარული ადგილები" : "Popular places"}
            </a>
            <a href="#how-it-works">
              {isGeorgian ? "როგორ მუშაობს" : "How it works"}
            </a>
            <a href="#partner">
              {isGeorgian ? "პარტნიორობა" : "For businesses"}
            </a>
          </div>

          <div>
            <h3>{isGeorgian ? "კატეგორიები" : "Categories"}</h3>
            {categories.map((category) => (
              <a key={category} href="#venue-categories">
                {category}
              </a>
            ))}
          </div>

          <div>
            <h3>{isGeorgian ? "კონტაქტი" : "Contact us"}</h3>
            <p>📍 {t.location}</p>
            <a href="#partner">
              {isGeorgian ? "დაგვიკავშირდი" : "Get in touch"} →
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <small>© 2026 Javshani. {t.all}.</small>
          <div>
            <button onClick={() => setOpenLegalPage("privacy")}>
              {isGeorgian ? "კონფიდენციალურობა" : "Privacy Policy"}
            </button>
            <span>·</span>
            <button onClick={() => setOpenLegalPage("terms")}>
              {isGeorgian ? "მომსახურების პირობები" : "Terms of Service"}
            </button>
          </div>
        </div>
      </footer>

      {openLegalPage && (
        <div
          className="customer-modal-backdrop"
          onClick={() => setOpenLegalPage(null)}
        >
          <section
            className="legal-modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setOpenLegalPage(null)}
              aria-label={isGeorgian ? "დახურვა" : "Close"}
            >
              ×
            </button>
            <h2>
              {openLegalPage === "privacy"
                ? isGeorgian
                  ? "კონფიდენციალურობა"
                  : "Privacy Policy"
                : isGeorgian
                  ? "მომსახურების პირობები"
                  : "Terms of Service"}
            </h2>
            <p>
              {isGeorgian
                ? "ეს დემო ვებსაიტია. ჯავშნები და გამოწერები ამჟამად არ მუშავდება. პარტნიორობის ფორმის მონაცემები იგზავნება მხოლოდ მაშინ, თუ Supabase კონფიგურირებულია."
                : "This is a demo website. Bookings and newsletter subscriptions are not processed. Partner application data is submitted only when Supabase is configured."}
            </p>
          </section>
        </div>
      )}
    </>
  );
}
