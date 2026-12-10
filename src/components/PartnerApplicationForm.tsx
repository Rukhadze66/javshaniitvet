import { useState, type FormEvent } from "react";
import { useLanguage } from "../context/LanguageContext";
import { supabase } from "../services/supabase";
import { Arrow } from "./Icons";

type FormStatus = "" | "success" | "config" | "error";

const categoryValues = [
  "რესტორანი და კაფე",
  "ბოულინგი",
  "კარტინგი, ბილიარდი და სხვა აქტივობა",
];

export default function PartnerApplicationForm() {
  const { lang, t } = useLanguage();
  const [status, setStatus] = useState<FormStatus>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase) {
      setStatus("config");
      return;
    }

    // Keep the form reference before awaiting the network request.
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus("");

    try {
      const { error } = await supabase
        .from("partner_applications")
        .insert({
          business_name: formData.get("business_name"),
          category: formData.get("category"),
          city: formData.get("city"),
          phone: formData.get("phone"),
          email: formData.get("email"),
        });

      if (error) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form id="partner" className="form" onSubmit={handleSubmit}>
      <h2>{t.form}</h2>
      <p>{t.formsub}</p>

      <input required name="business_name" placeholder={t.fields[0]} />

      <select required name="category" defaultValue="">
        <option value="" disabled>
          {t.fields[1]}
        </option>
        {t.categoriesList.map((label, index) => (
          <option key={label} value={categoryValues[index]}>
            {label}
          </option>
        ))}
      </select>

      <input
        key={lang}
        required
        name="city"
        defaultValue={lang === "ka" ? "თბილისი" : "Tbilisi"}
        placeholder={t.fields[2]}
      />
      <input required name="phone" type="tel" placeholder={t.fields[3]} />
      <input required name="email" type="email" placeholder={t.fields[4]} />

      <button className="button" disabled={isSubmitting}>
        {isSubmitting ? "…" : t.send}
        <Arrow />
      </button>

      {status && (
        <div className="status" role="status">
          {t[status]}
          {status === "success" && (
            <button type="button" onClick={() => setStatus("")}>
              ×
            </button>
          )}
        </div>
      )}
    </form>
  );
}
