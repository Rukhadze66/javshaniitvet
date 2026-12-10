import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Check } from "../components/Icons";
import CustomerSections from "../components/CustomerSections";
import PartnerApplicationForm from "../components/PartnerApplicationForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

const partnerPhotos = [
  "photo-1517248135467-4c7edcad34c4",
  "photo-1650313525306-b3698a4f3ccd",
  "photo-1560990817-2a0037ed1246",
];

const bookingTabs = ["Upcoming", "Completed", "Canceled"] as const;
type BookingTab = (typeof bookingTabs)[number];

function PartnerCategories() {
  const { lang, t } = useLanguage();
  const categories = [
    {
      title: lang === "ka" ? "რესტორნები და კაფეები" : "Restaurants & cafes",
      subtitle:
        lang === "ka"
          ? "სავსე მაგიდები, კმაყოფილი სტუმრები."
          : "Full tables, happy guests.",
      photo: partnerPhotos[0],
    },
    {
      title: lang === "ka" ? "ბოულინგი" : "Bowling",
      subtitle:
        lang === "ka" ? "მეტი თამაში, მეტი გართობა." : "More games, more fun.",
      photo: partnerPhotos[1],
    },
    {
      title: lang === "ka" ? "კარტინგი და აქტივობები" : "Karting & activities",
      subtitle:
        lang === "ka"
          ? "ახალი სტუმრები შენი სივრცისთვის."
          : "New guests for your venue.",
      photo: partnerPhotos[2],
    },
  ];

  return (
    <section id="partner-categories" className="section">
      <h2>{t.categories}</h2>
      <div className="categories">
        {categories.map((category) => (
          <article
            className="category"
            key={category.title}
            style={{
              backgroundImage: `linear-gradient(0deg,#101720d9,transparent 70%),url(https://images.unsplash.com/${category.photo}?auto=format&fit=crop&w=900&q=85)`,
            }}
          >
            <b>{category.title}</b>
            <span>{category.subtitle}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function BenefitsSection() {
  const { t } = useLanguage();
  const icons = ["↗", "▦", "♧"];

  return (
    <section id="benefits" className="section why">
      <h2>{t.why}</h2>
      <p>{t.whySub}</p>
      <div className="features">
        {t.features.map((feature, index) => (
          <article key={feature}>
            <div className="feature-icon">{icons[index]}</div>
            <h3>{feature}</h3>
            <p>{t.featureDesc[index]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AnalyticsSection() {
  const { t } = useLanguage();
  const [range, setRange] = useState("30");
  const bookingTotals: Record<string, string> = {
    "7": "128",
    "30": "482",
    "90": "1,248",
  };

  return (
    <section id="how" className="split">
      <div>
        <span className="eyebrow">{t.business}</span>
        <h2>{t.analytics}</h2>
        <p>{t.analyticsSub}</p>
        <ul>
          {t.analyticsBullets.map((benefit) => (
            <li key={benefit}>
              <Check /> {benefit}
            </li>
          ))}
        </ul>
      </div>

      <div className="dashboard">
        <strong>
          🟠 ჯავშანი <small>{t.growth}</small>
        </strong>
        <select
          value={range}
          onChange={(event) => setRange(event.target.value)}
        >
          <option value="7">{t.rangeOptions[0]}</option>
          <option value="30">{t.rangeOptions[1]}</option>
          <option value="90">{t.rangeOptions[2]}</option>
        </select>
        <div className="chart">
          {Array.from({ length: 10 }, (_, index) => (
            <i
              key={index}
              style={{ height: `${22 + ((index * 17 + Number(range)) % 60)}%` }}
            />
          ))}
        </div>
        <div className="stats">
          <span>
            {t.stats[0]} <b>{bookingTotals[range]}</b>
          </span>
          <span>
            {t.stats[1]} <b>1,320</b>
          </span>
        </div>
        <small>{t.demo}</small>
      </div>
    </section>
  );
}

function WorkspaceSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<BookingTab>("Upcoming");
  const activeTabIndex = bookingTabs.indexOf(activeTab);

  return (
    <section className="split workspace">
      <div className="dashboard">
        <strong>
          🟠 ჯავშანი <small>{t.bookings}</small>
        </strong>
        <div className="tabs">
          {bookingTabs.map((tab, index) => (
            <button
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
              key={tab}
            >
              {t.tabs[index]}
            </button>
          ))}
        </div>
        {t.bookingRows[activeTabIndex].map((booking) => (
          <div className="booking" key={booking}>
            ◉　{booking}
            <b>{t.bookingStatus[activeTabIndex]}</b>
          </div>
        ))}
      </div>

      <div>
        <h2>{t.workspace}</h2>
        <p>{t.workspaceSub}</p>
        <ul>
          {t.workspaceBullets.map((benefit) => (
            <li key={benefit}>
              <Check /> {benefit}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function BusinessLandingPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SiteHeader />
      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1>
              {t.hero}
              <br />
              <em>{t.hero2}</em>
            </h1>
            <p>{t.sub}</p>
            <div className="pills">
              <span>↗ {t.features[0]}</span>
              <span>♧ {t.features[2]}</span>
              <span>
                ★ {lang === "ka" ? "ძლიერი ბრენდი" : "A stronger brand"}
              </span>
            </div>
          </div>
          <PartnerApplicationForm />
        </section>

        <CustomerSections />
        <PartnerCategories />
        <BenefitsSection />
        <AnalyticsSection />
        <WorkspaceSection />
      </main>
      <SiteFooter />
    </>
  );
}
