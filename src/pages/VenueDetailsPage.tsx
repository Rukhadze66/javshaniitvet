import { useState, type ChangeEvent } from "react";
import { Link, useParams } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { venues, type VenueId } from "../data/venues";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Arrow } from "../components/Icons";

const bookingTimes = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];
const unavailableTimes = ["14:00", "18:00"];

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getImageUrl(photoId: string, width = 1400) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;
}

function VenueGallery({
  name,
  category,
  rating,
  reviewCount,
  description,
  photos,
  language,
}: {
  name: string;
  category: string;
  rating: string;
  reviewCount: number;
  description: string;
  photos: readonly string[];
  language: "ka" | "en";
}) {
  const [selectedPhoto, setSelectedPhoto] = useState(0);

  return (
    <section
      className="venue-hero"
      style={{
        backgroundImage: `linear-gradient(90deg,#111827da 0%,#11182782 54%,#1118273b 100%),url(${getImageUrl(photos[selectedPhoto])})`,
      }}
    >
      <div className="venue-hero-inner">
        <Link className="venue-back" to="/#popular-places">
          ←　{language === "ka" ? "უკან ადგილებზე" : "Back to places"}
        </Link>

        <div className="venue-summary">
          <span className="venue-category">{category}</span>
          <h1>{name}</h1>
          <div className="venue-rating">
            <span>★</span> {rating} ({reviewCount}{" "}
            {language === "ka" ? "შეფასება" : "reviews"})
          </div>
          <p>{description}</p>
          <div className="venue-tags">
            <span>⌖　{language === "ka" ? "თბილისი" : "Tbilisi"}</span>
            <span>◇　{category}</span>
          </div>
        </div>

        <div className="venue-thumbnails">
          {photos.slice(0, 3).map((photo, index) => (
            <button
              className={selectedPhoto === index ? "active" : ""}
              key={`${photo}-${index}`}
              onClick={() => setSelectedPhoto(index)}
              aria-label={`${language === "ka" ? "ფოტო" : "Photo"} ${index + 1}`}
            >
              <img src={getImageUrl(photo, 360)} alt={`${name} ${index + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingPanel({ language }: { language: "ka" | "en" }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [hasTriedToBook, setHasTriedToBook] = useState(false);
  const isGeorgian = language === "ka";

  function updateDate(event: ChangeEvent<HTMLInputElement>) {
    setDate(event.target.value);
    setIsConfirmed(false);
  }

  function updateTime(selectedTime: string) {
    setTime(selectedTime);
    setIsConfirmed(false);
  }

  function updateGuestCount(event: ChangeEvent<HTMLSelectElement>) {
    setGuestCount(event.target.value);
    setIsConfirmed(false);
  }

  function handleBooking() {
    setHasTriedToBook(true);

    const dateIsValid = date !== "" && date >= getToday();
    const timeIsAvailable = time !== "" && !unavailableTimes.includes(time);

    if (!dateIsValid || !timeIsAvailable || !guestCount) return;

    setIsConfirmed(true);
  }

  return (
    <section className="booking-panel">
      <div className="booking-heading">
        <span className="eyebrow">
          {isGeorgian ? "დაჯავშნე სტუმრობა" : "Plan your visit"}
        </span>
        <h2>{isGeorgian ? "დაჯავშნე სტუმრობა" : "Book your visit"}</h2>
        <p>
          {isGeorgian
            ? "აირჩიე თარიღი, დრო და სტუმრების რაოდენობა"
            : "Choose your date, time, and party size."}
        </p>
      </div>

      <div className="booking-controls">
        <label className="booking-field">
          <span>▦</span>
          <div>
            <small>{isGeorgian ? "თარიღი" : "Date"}</small>
            <input
              type="date"
              min={getToday()}
              value={date}
              onChange={updateDate}
              aria-label={isGeorgian ? "თარიღის არჩევა" : "Choose date"}
            />
          </div>
        </label>

        <fieldset className="booking-field time-field">
          <legend>{isGeorgian ? "დრო" : "Time"}</legend>
          <div className="time-options">
            {bookingTimes.map((bookingTime) => {
              const isUnavailable = unavailableTimes.includes(bookingTime);

              return (
                <button
                  key={bookingTime}
                  type="button"
                  disabled={isUnavailable}
                  className={`${time === bookingTime ? "chosen" : ""} ${isUnavailable ? "unavailable" : ""}`}
                  onClick={() => updateTime(bookingTime)}
                  aria-pressed={time === bookingTime}
                >
                  {bookingTime}
                </button>
              );
            })}
          </div>
        </fieldset>

        <label className="booking-field guest-field">
          <span>♧</span>
          <div>
            <small>{isGeorgian ? "სტუმრები" : "Guests"}</small>
            <select
              value={guestCount}
              onChange={updateGuestCount}
              aria-label={isGeorgian ? "სტუმრების რაოდენობა" : "Number of guests"}
            >
              {Array.from({ length: 10 }, (_, index) => {
                const count = index + 1;
                const guestLabel = isGeorgian
                  ? "სტუმარი"
                  : count === 1
                    ? "guest"
                    : "guests";

                return (
                  <option key={count} value={count}>
                    {count} {guestLabel}
                  </option>
                );
              })}
            </select>
          </div>
        </label>

        <button className="button booking-submit" onClick={handleBooking}>
          {isGeorgian ? "დაჯავშნა" : "Book now"} <Arrow />
        </button>
      </div>

      {hasTriedToBook && !isConfirmed && (!date || !time) && (
        <p className="booking-error" role="alert">
          {isGeorgian
            ? "აირჩიე თარიღი და ხელმისაწვდომი დრო."
            : "Please choose a date and an available time."}
        </p>
      )}

      {isConfirmed && (
        <div className="booking-confirm" role="status">
          <strong>
            {isGeorgian ? "ჯავშანი დადასტურებულია!" : "Demo booking confirmed!"}
          </strong>
          <span>
            {isGeorgian
              ? "ეს დემო ჯავშანია — მონაცემები არსად გაგზავნილა."
              : "This is a demo booking. Nothing was sent to a server."}
            {" · "}
            {date} · {time} · {guestCount}{" "}
            {isGeorgian ? "სტუმარი" : guestCount === "1" ? "guest" : "guests"}
          </span>
          <button
            onClick={() => {
              setIsConfirmed(false);
              setHasTriedToBook(false);
            }}
          >
            {isGeorgian ? "ახალი ჯავშანი" : "Book another"}
          </button>
        </div>
      )}
    </section>
  );
}

function VenueInformation({
  name,
  address,
  rating,
  photo,
  language,
}: {
  name: string;
  address: string;
  rating: string;
  photo: string;
  language: "ka" | "en";
}) {
  const isGeorgian = language === "ka";

  return (
    <section className="venue-details-row">
      <img src={getImageUrl(photo, 720)} alt={name} />
      <div className="venue-detail-item">
        <span>⌖</span>
        <div>
          <b>{isGeorgian ? "მისამართი" : "Location"}</b>
          <p>{address}</p>
        </div>
      </div>
      <div className="venue-detail-item">
        <span>◷</span>
        <div>
          <b>{isGeorgian ? "სამუშაო საათები" : "Opening hours"}</b>
          <p>10:00 – 24:00</p>
        </div>
      </div>
      <div className="venue-detail-item">
        <span>★</span>
        <div>
          <b>{isGeorgian ? "რეიტინგი" : "Rating"}</b>
          <p>{rating} / 5</p>
        </div>
      </div>
    </section>
  );
}

export default function VenueDetailsPage() {
  const { id = "bowling" } = useParams();
  const { lang } = useLanguage();
  const languageIndex = lang === "ka" ? 1 : 0;
  const venue = venues[id as VenueId] ?? venues.bowling;
  const name = venue.names[languageIndex];
  const category = venue.categories[languageIndex];
  const description = venue.descriptions[languageIndex];
  const address = venue.addresses[languageIndex];

  return (
    <>
      <SiteHeader />
      <main className="venue-page">
        <VenueGallery
          name={name}
          category={category}
          rating={venue.rating}
          reviewCount={venue.reviewCount}
          description={description}
          photos={venue.photos}
          language={lang}
        />
        <BookingPanel language={lang} />
        <VenueInformation
          name={name}
          address={address}
          rating={venue.rating}
          photo={venue.photos[0]}
          language={lang}
        />
      </main>
      <SiteFooter />
    </>
  );
}
