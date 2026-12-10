import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { copy, type Language } from "../i18n/translations";

interface LanguageContextValue {
  lang: Language;
  setLang: (language: Language) => void;
  t: (typeof copy)[Language];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ka",
  setLang: () => {},
  t: copy.ka,
});

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [lang, setLang] = useState<Language>("ka");

  // Keep the document language in sync for browsers and assistive technology.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: copy[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
