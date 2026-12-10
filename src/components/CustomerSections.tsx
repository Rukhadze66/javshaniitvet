import { useState, type FormEvent, type MouseEvent } from "react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";

type CategoryId =
  | "bowling"
  | "billiards"
  | "games"
  | "dining"
  | "events"
  | "karting";
type FilterId = CategoryId | "all";

const categoryIds: CategoryId[] = [
  "bowling",
  "billiards",
  "games",
  "dining",
  "events",
  "karting",
];

const categoryPhotos: Record<CategoryId, string> = {
  bowling: "photo-1650313525306-b3698a4f3ccd",
  billiards: "photo-1750271328021-d847af57c03c",
  games: "photo-1511882150382-421056c89033",
  dining: "photo-1517248135467-4c7edcad34c4",
  events: "photo-1492684223066-81342ee5ff30",
  karting: "photo-1560990817-2a0037ed1246",
};

const places = [
  {
    id: "bowling" as CategoryId,
    name: ["Neon Bowl", "ნეონ ბოული"],
    rating: "4.8",
    reviewCount: 320,
  },
  {
    id: "billiards" as CategoryId,
    name: ["Cue Club", "ქიუ კლუბი"],
    rating: "4.7",
    reviewCount: 190,
  },
  {
    id: "games" as CategoryId,
    name: ["Game Zone", "გეიმ ზონა"],
    rating: "4.8",
    reviewCount: 275,
  },
  {
    id: "dining" as CategoryId,
    name: ["Terrace 21", "ტერასა 21"],
    rating: "4.9",
    reviewCount: 410,
  },
  {
    id: "events" as CategoryId,
    name: ["The Yard", "ეზო"],
    rating: "4.6",
    reviewCount: 146,
  },
  {
    id: "karting" as CategoryId,
    name: ["Karting Arena", "კარტინგ არენა"],
    rating: "4.9",
    reviewCount: 238,
  },
];

const reviewPhotos = [
  "photo-1500648767791-00dcc994a43e",
  "photo-1534528741775-53994a69daeb",
  "photo-1506794778202-cad84cf45f1d",
];
const categoryIcons = ["🎳", "🎱", "🕹", "🍽", "✨", "🏎"];
const stepIcons = ["⌕", "▦", "✓"];

const ka = {
  featured: "რჩეული ადგილები",
  sampleNote: "სივრცეები, შეფასებები და ფოტოები ამჟამად დემო მონაცემებია.",
  featuredSub: "აღმოაჩინე ქალაქის ყველაზე პოპულარული სივრცეები.",
  popularPlaces: "პოპულარული ადგილები",
  viewAll: "ყველა ადგილის ნახვა",
  all: "ყველა",
  places: [
    "ბოულინგი",
    "ბილიარდი",
    "თამაშები",
    "რესტორანი და კაფე",
    "ღონისძიებები",
    "კარტინგი",
  ],
  favorite: "რჩეულებში დამატება",
  unfavorite: "რჩეულებიდან წაშლა",
  details: "აღმოაჩინე სივრცე",
  reviewCount: "შეფასება",
  reviewsTitle: "რას ამბობენ სტუმრები",
  reviewsSub: "ნამდვილი შთაბეჭდილებები, ნამდვილი სტუმრები.",
  reviews: [
    "შესანიშნავი ადგილია! დაჯავშნა მარტივი იყო, ატმოსფერო კი — მშვენიერი.",
    "საუკეთესო სათამაშო სივრცეა. აუცილებლად დავბრუნდები!",
    "მარტივი, სწრაფი და საიმედო. გირჩევთ!",
  ],
  names: ["გიორგი კ.", "ანა თ.", "დავით მ."],
  categoriesTitle: "აირჩიე კატეგორია",
  categoriesSub: "იპოვე აქტივობა შენი განწყობისთვის.",
  explore: "კატეგორიები",
  threeSteps: "სამი მარტივი ნაბიჯი",
  how: "როგორ მუშაობს",
  howSub: "დაჯავშნე რამდენიმე მარტივი ნაბიჯით.",
  steps: ["აღმოაჩინე", "დაჯავშნე", "ისიამოვნე"],
  stepInfo: [
    "დაათვალიერე სივრცეები და ხელმისაწვდომობა.",
    "აირჩიე დრო და გააკეთე ჯავშანი.",
    "ეწვიე სივრცეს და გაატარე დრო.",
  ],
  faq: "ხშირად დასმული კითხვები",
  questions: [
    "როგორ გავაკეთო ჯავშანი?",
    "შემიძლია ჯავშნის გაუქმება?",
    "გთავაზობთ ჯგუფურ ფასდაკლებებს?",
    "გადახდის რა მეთოდებს იღებთ?",
    "არის თუ არა პარკინგი?",
  ],
  answers: [
    "აირჩიე სივრცე, მიუთითე დრო და სტუმრების რაოდენობა, შემდეგ კი დაადასტურე ჯავშანი.",
    "გაუქმების პირობები კონკრეტულ სივრცეზეა დამოკიდებული. ჯავშნის დეტალებში იხილე პირობები.",
    "ჯგუფური შეთავაზებები ზოგიერთ სივრცეში ხელმისაწვდომია. დეტალები იხილე სივრცის გვერდზე.",
    "გადახდის ხელმისაწვდომ მეთოდებს ჯავშნის დადასტურებისას იხილავ.",
    "პარკინგის შესახებ ინფორმაცია სივრცის დეტალებშია მითითებული.",
  ],
  faqIntro: "პასუხები ხშირად დასმულ კითხვებზე.",
  newsletterLabel: "სიახლეები",
  newsletter: "იყავი სიახლეების საქმის კურსში",
  newsletterSub: "მიიღე სიახლეები, ღონისძიებები და სპეციალური შეთავაზებები.",
  email: "შეიყვანე ელ. ფოსტა",
  subscribe: "გამოწერა",
  newsletterDemo: "ეს დემო ფორმაა — ელფოსტა არსად გაგზავნილა.",
  empty: "ამ კატეგორიაში ჯერ ადგილები არ არის.",
};

const en = {
  featured: "Featured destinations",
  sampleNote: "Venues, ratings, and reviews shown here are sample data.",
  featuredSub: "Discover some of the city’s most popular places.",
  popularPlaces: "Popular places",
  viewAll: "View all places",
  all: "All",
  places: [
    "Bowling",
    "Billiards",
    "Game zone",
    "Restaurant & cafe",
    "Events",
    "Karting",
  ],
  favorite: "Add to favorites",
  unfavorite: "Remove from favorites",
  details: "Explore venue",
  reviewCount: "reviews",
  reviewsTitle: "What our customers say",
  reviewsSub: "Real people. Real experiences.",
  reviews: [
    "Amazing place! Booking was easy and the atmosphere was great.",
    "Best game zone in town. Definitely coming back!",
    "Simple, fast, and reliable. Highly recommend!",
  ],
  names: ["Giorgi K.", "Ana T.", "David M."],
  categoriesTitle: "Browse categories",
  categoriesSub: "Choose what you’re in the mood for.",
  explore: "Explore",
  threeSteps: "Three easy steps",
  how: "How it works",
  howSub: "Book in just a few simple steps.",
  steps: ["Explore", "Book", "Enjoy"],
  stepInfo: [
    "Browse venues and check availability.",
    "Choose your time and make a reservation.",
    "Visit the venue and have fun!",
  ],
  faq: "Frequently asked questions",
  questions: [
    "How can I make a booking?",
    "Can I cancel my booking?",
    "Do you offer group discounts?",
    "What payment methods do you accept?",
    "Is parking available?",
  ],
  answers: [
    "Choose a venue, select a time and party size, then confirm your booking.",
    "Cancellation terms depend on the venue. Check the terms in your booking details.",
    "Some venues offer group deals. Check each venue page for current offers.",
    "Available payment methods are shown when you confirm your booking.",
    "Parking details are listed on each venue’s page.",
  ],
  faqIntro: "Find answers to common questions.",
  newsletterLabel: "Newsletter",
  newsletter: "Stay updated",
  newsletterSub: "Get the latest news, events, and special offers.",
  email: "Enter your email address",
  subscribe: "Subscribe",
  newsletterDemo: "This is a demo form. No email was sent.",
  empty: "No places in this category yet.",
};

const imageUrl = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function PlaceCard({
  place,
  languageIndex,
  translations,
  isFavorite,
  onToggleFavorite,
}: {
  place: (typeof places)[number];
  languageIndex: 0 | 1;
  translations: typeof ka | typeof en;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const categoryIndex = categoryIds.indexOf(place.id);
  const venueName = place.name[languageIndex];

  return (
    <article className="place-card">
      <Link
        className="place-image"
        to={`/venues/${place.id}`}
        style={{
          backgroundImage: `linear-gradient(0deg,#101720dc,transparent 75%),url(${imageUrl(categoryPhotos[place.id])})`,
        }}
        aria-label={`${translations.details}: ${venueName}`}
      >
        <span className="place-name">{venueName}</span>
        <span className="place-kind">{translations.places[categoryIndex]}</span>
      </Link>

      <button
        className={`favorite ${isFavorite ? "is-favorite" : ""}`}
        onClick={onToggleFavorite}
        aria-label={
          isFavorite ? translations.unfavorite : translations.favorite
        }
        aria-pressed={isFavorite}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <div className="place-meta">
        <span>
          ★ {place.rating}{" "}
          <small>
            ({place.reviewCount} {translations.reviewCount})
          </small>
        </span>
        <Link to={`/venues/${place.id}`} aria-label={translations.details}>
          ↗
        </Link>
      </div>
    </article>
  );
}

function FeaturedPlaces({
  lang,
  translations,
  selectedCategory,
  onCategoryChange,
}: {
  lang: "ka" | "en";
  translations: typeof ka | typeof en;
  selectedCategory: FilterId;
  onCategoryChange: (category: FilterId) => void;
}) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const languageIndex = lang === "ka" ? 1 : 0;
  const visiblePlaces =
    selectedCategory === "all"
      ? places
      : places.filter((place) => place.id === selectedCategory);

  function toggleFavorite(placeId: string) {
    setFavoriteIds((currentFavorites) =>
      currentFavorites.includes(placeId)
        ? currentFavorites.filter((id) => id !== placeId)
        : [...currentFavorites, placeId],
    );
  }

  return (
    <section className="customer-section featured-section" id="popular-places">
      <div className="customer-heading">
        <div>
          <span className="eyebrow">{translations.popularPlaces}</span>
          <h2>{translations.featured}</h2>
          <p>{translations.featuredSub}</p>
        </div>
        <a className="text-link" href="#venue-categories">
          {translations.viewAll} <span>→</span>
        </a>
      </div>

      <small className="sample-note">{translations.sampleNote}</small>

      <div className="filter-row">
        <button
          className={selectedCategory === "all" ? "selected" : ""}
          onClick={() => onCategoryChange("all")}
        >
          {translations.all}
        </button>
        {categoryIds.map((categoryId, index) => (
          <button
            className={selectedCategory === categoryId ? "selected" : ""}
            key={categoryId}
            onClick={() => onCategoryChange(categoryId)}
          >
            {translations.places[index]}
          </button>
        ))}
      </div>

      <div className="place-grid">
        {visiblePlaces.length > 0 ? (
          visiblePlaces.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              languageIndex={languageIndex}
              translations={translations}
              isFavorite={favoriteIds.includes(place.id)}
              onToggleFavorite={() => toggleFavorite(place.id)}
            />
          ))
        ) : (
          <p>{translations.empty}</p>
        )}
      </div>
    </section>
  );
}

function ReviewsSection({
  translations,
}: {
  translations: typeof ka | typeof en;
}) {
  return (
    <section className="customer-section review-section">
      <div className="center-heading">
        <span className="eyebrow">Testimonials / Reviews</span>
        <h2>{translations.reviewsTitle}</h2>
        <p>{translations.reviewsSub}</p>
      </div>
      <div className="review-grid">
        {translations.reviews.map((review, index) => (
          <article className="review-card" key={review}>
            <span className="quote-mark">“</span>
            <p>“{review}”</p>
            <div className="review-person">
              <img
                src={imageUrl(reviewPhotos[index], 120)}
                alt=""
                loading="lazy"
              />
              <div>
                <b>{translations.names[index]}</b>
                <span aria-label="5 stars">★★★★★</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function VenueCategories({
  translations,
  onCategoryChange,
}: {
  translations: typeof ka | typeof en;
  onCategoryChange: (category: CategoryId) => void;
}) {
  function filterByCategory(category: CategoryId) {
    onCategoryChange(category);
    document
      .getElementById("popular-places")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      className="customer-section category-section"
      id="venue-categories"
    >
      <div className="center-heading">
        <span className="eyebrow">{translations.explore}</span>
        <h2>{translations.categoriesTitle}</h2>
        <p>{translations.categoriesSub}</p>
      </div>
      <div className="customer-category-grid">
        {categoryIds.map((categoryId, index) => (
          <button
            className="customer-category"
            key={categoryId}
            onClick={() => filterByCategory(categoryId)}
            style={{
              backgroundImage: `linear-gradient(0deg,#101720d9,transparent 78%),url(${imageUrl(categoryPhotos[categoryId])})`,
            }}
          >
            <span className="category-symbol">{categoryIcons[index]}</span>
            <span>{translations.places[index]}</span>
            <i>↗</i>
          </button>
        ))}
      </div>
    </section>
  );
}

function HowItWorks({ translations }: { translations: typeof ka | typeof en }) {
  return (
    <section className="customer-section how-section" id="how-it-works">
      <div className="center-heading">
        <span className="eyebrow">{translations.threeSteps}</span>
        <h2>{translations.how}</h2>
        <p>{translations.howSub}</p>
      </div>
      <div className="steps-grid">
        {translations.steps.map((step, index) => (
          <article key={step}>
            <div className="step-icon">
              {stepIcons[index]}
              <small>{index + 1}</small>
            </div>
            <h3>{step}</h3>
            <p>{translations.stepInfo[index]}</p>
            {index < 2 && <span className="step-arrow">→</span>}
          </article>
        ))}
      </div>
    </section>
  );
}

function CustomerFaq({
  translations,
}: {
  translations: typeof ka | typeof en;
}) {
  const [openQuestion, setOpenQuestion] = useState(-1);

  function toggleQuestion(event: MouseEvent<HTMLElement>, index: number) {
    event.preventDefault();
    setOpenQuestion((current) => (current === index ? -1 : index));
  }

  return (
    <section className="customer-section customer-faq" id="faq">
      <div className="center-heading">
        <span className="eyebrow">FAQ</span>
        <h2>{translations.faq}</h2>
        <p>{translations.faqIntro}</p>
      </div>
      <div className="faq-layout">
        <div>
          {translations.questions.map((question, index) => (
            <details key={question} open={openQuestion === index}>
              <summary onClick={(event) => toggleQuestion(event, index)}>
                {question}
                <b>{openQuestion === index ? "−" : "+"}</b>
              </summary>
              {openQuestion === index && <p>{translations.answers[index]}</p>}
            </details>
          ))}
        </div>
        <div className="faq-art" aria-hidden="true">
          ?
        </div>
      </div>
    </section>
  );
}

function Newsletter({ translations }: { translations: typeof ka | typeof en }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(translations.newsletterDemo);
    setEmail("");
  }

  return (
    <section className="customer-section newsletter">
      <div>
        <span className="eyebrow">{translations.newsletterLabel}</span>
        <h2>{translations.newsletter}</h2>
        <p>{translations.newsletterSub}</p>
        <form onSubmit={handleSubscribe}>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={translations.email}
            aria-label={translations.email}
          />
          <button className="button">
            {translations.subscribe} <span>→</span>
          </button>
        </form>
        {message && <small role="status">{message}</small>}
      </div>
      <div className="newsletter-art" aria-hidden="true">
        ✉
      </div>
    </section>
  );
}

export default function CustomerSections() {
  const { lang } = useLanguage();
  const translations = lang === "ka" ? ka : en;
  const [selectedCategory, setSelectedCategory] = useState<FilterId>("all");

  return (
    <>
      <FeaturedPlaces
        lang={lang}
        translations={translations}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <ReviewsSection translations={translations} />
      <VenueCategories
        translations={translations}
        onCategoryChange={setSelectedCategory}
      />
      <HowItWorks translations={translations} />
      <CustomerFaq translations={translations} />
      <Newsletter translations={translations} />
    </>
  );
}
