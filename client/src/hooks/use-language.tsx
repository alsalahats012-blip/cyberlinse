import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.attacks": { en: "Attack Library", ar: "مكتبة الهجمات" },
  "nav.statistics": { en: "Visual Data", ar: "البيانات المرئية" },
  "nav.scanner": { en: "Link Scanner", ar: "فاحص الروابط" },
  
  "home.title": { en: "Cyber Lens", ar: "عدسة سايبر" },
  "home.subtitle": { en: "Understanding Cybercrime Threats", ar: "فهم تهديدات الجرائم السيبرانية" },
  "home.description": { en: "Educating the public about cybersecurity awareness and safe digital practices.", ar: "تثقيف الجمهور حول الوعي بأمان المعلومات والممارسات الرقمية الآمنة." },
  
  "attacks.title": { en: "Cyber Attack Library", ar: "مكتبة الهجمات السيبرانية" },
  "attacks.subtitle": { en: "Learn about common cyberattacks and how to protect yourself", ar: "تعلم عن الهجمات السيبرانية الشائعة وكيفية حماية نفسك" },
  
  "statistics.title": { en: "Cybersecurity Statistics", ar: "إحصائيات الأمن السيبراني" },
  "statistics.global": { en: "Global Trends", ar: "الاتجاهات العالمية" },
  "statistics.regional": { en: "Regional Focus", ar: "التركيز الإقليمي" },
  
  "scanner.title": { en: "Link & Threat Checker", ar: "فاحص الروابط والتهديدات" },
  "scanner.subtitle": { en: "Scan suspicious links for potential threats (Educational purposes only)", ar: "فحص الروابط المريبة للتهديدات المحتملة (لأغراض تعليمية فقط)" },
  "scanner.input": { en: "Enter URL to scan", ar: "أدخل الرابط للفحص" },
  "scanner.button": { en: "Scan", ar: "فحص" },
  "scanner.safe": { en: "Appears Safe", ar: "يبدو آمن" },
  "scanner.suspicious": { en: "Suspicious", ar: "مريب" },
  "scanner.risk": { en: "Risk Score", ar: "درجة الخطر" },
  "scanner.tips": { en: "Safety Tips", ar: "نصائح الأمان" },
  
  "footer.copyright": { en: "© 2024 Cyber Lens. Educational platform for cybersecurity awareness.", ar: "© 2024 عدسة سايبر. منصة تعليمية للوعي بالأمن السيبراني." },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageFn] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const setLanguage = (lang: Language) => {
    setLanguageFn(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
