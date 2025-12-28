import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  // Navigation
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.attacks": { en: "Attack Library", ar: "مكتبة الهجمات" },
  "nav.statistics": { en: "Visual Data", ar: "البيانات المرئية" },
  "nav.scanner": { en: "Link Scanner", ar: "فاحص الروابط" },
  
  // Home Page
  "home.title": { en: "Cyber Lens", ar: "عدسة سايبر" },
  "home.subtitle": { en: "Understanding Cybercrime Threats", ar: "فهم تهديدات الجرائم السيبرانية" },
  "home.description": { en: "Educating the public about cybersecurity awareness and safe digital practices.", ar: "تثقيف الجمهور حول الوعي بأمان المعلومات والممارسات الرقمية الآمنة." },
  "home.badge": { en: "Cyber Awareness Platform", ar: "منصة الوعي السيبراني" },
  "home.hero.title": { en: "See the unseen", ar: "اكتشف المخفي" },
  "home.hero.highlight": { en: "Cyber Threats", ar: "التهديدات السيبرانية" },
  "home.hero.description": { en: "Understand the mechanics of cybercrime, visualize real-time threats, and learn how to protect your digital identity. Knowledge is your best firewall.", ar: "افهم آليات الجرائم السيبرانية، تصور التهديدات في الوقت الفعلي، وتعلم كيفية حماية هويتك الرقمية. المعرفة هي أفضل درع لك." },
  "home.explore": { en: "Explore Attacks", ar: "استكشف الهجمات" },
  "home.scan": { en: "Scan a Link", ar: "فحص رابط" },
  "home.feature1.title": { en: "Attack Library", ar: "مكتبة الهجمات" },
  "home.feature1.desc": { en: "Comprehensive database of cyber threats including Phishing, DDoS, and Malware. Learn how they work.", ar: "قاعدة بيانات شاملة للتهديدات السيبرانية تشمل التصيد الاحتيالي، هجمات الحجب والبرامج الضارة. تعلم كيفية عملها." },
  "home.feature2.title": { en: "Visual Analytics", ar: "التحليلات البصرية" },
  "home.feature2.desc": { en: "Interactive charts showing global and regional cybercrime trends. Understand the scale of the threat.", ar: "رسوم بيانية تفاعلية تعرض اتجاهات الجرائم السيبرانية العالمية والإقليمية. افهم حجم التهديد." },
  "home.feature3.title": { en: "Threat Scanner", ar: "ماسح التهديدات" },
  "home.feature3.desc": { en: "Analyze suspicious links instantly. Get AI-powered safety tips and risk assessments.", ar: "حلل الروابط المريبة فوراً. احصل على نصائح أمان وتقييمات مخاطر مدعومة بالذكاء الاصطناعي." },
  "home.why.title": { en: "Why Cyber Awareness Matters?", ar: "لماذا يهم الوعي السيبراني؟" },
  "home.why.global": { en: "Global Impact", ar: "التأثير العالمي" },
  "home.why.global.desc": { en: "Cybercrime cost the global economy over $6 trillion in 2021. It's not just an IT problem, it's a societal one.", ar: "كلفت الجرائم السيبرانية الاقتصاد العالمي أكثر من 6 تريليونات دولار في عام 2021. لم تعد مشكلة تقنية فقط، بل مشكلة اجتماعية." },
  "home.why.security": { en: "Personal Security", ar: "الأمان الشخصي" },
  "home.why.security.desc": { en: "Identity theft and financial fraud can devastate individuals. 95% of cybersecurity breaches are caused by human error.", ar: "يمكن لسرقة الهوية والاحتيال المالي أن تدمر الأفراد. 95% من انتهاكات الأمن السيبراني تحدث بسبب الخطأ البشري." },
  
  // Attacks Page
  "attacks.title": { en: "Cyber Attack Library", ar: "مكتبة الهجمات السيبرانية" },
  "attacks.subtitle": { en: "Explore the most common cyber threats. Understand how they work, recognize the signs, and learn how to defend yourself.", ar: "استكشف أكثر التهديدات السيبرانية شيوعاً. افهم كيفية عملها، تعرف على العلامات، وتعلم كيفية الدفاع عن نفسك." },
  "attacks.search": { en: "Search attacks (e.g. Phishing, Malware)...", ar: "ابحث عن الهجمات (مثل التصيد الاحتيالي، البرامج الضارة)..." },
  "attacks.threat": { en: "THREAT", ar: "تهديد" },
  "attacks.read": { en: "Read detailed analysis", ar: "اقرأ التحليل المفصل" },
  
  // Statistics Page
  "statistics.title": { en: "Cybersecurity Statistics", ar: "إحصائيات الأمن السيبراني" },
  "statistics.subtitle": { en: "Global and regional cybercrime trends", ar: "اتجاهات الجرائم السيبرانية العالمية والإقليمية" },
  "statistics.global": { en: "Global Trends", ar: "الاتجاهات العالمية" },
  "statistics.regional": { en: "Regional Focus", ar: "التركيز الإقليمي" },
  
  // Scanner Page
  "scanner.title": { en: "Link & Threat Checker", ar: "فاحص الروابط والتهديدات" },
  "scanner.subtitle": { en: "Scan suspicious links for potential threats (Educational purposes only)", ar: "فحص الروابط المريبة للتهديدات المحتملة (لأغراض تعليمية فقط)" },
  "scanner.input": { en: "Enter URL to scan", ar: "أدخل الرابط للفحص" },
  "scanner.button": { en: "Scan", ar: "فحص" },
  "scanner.safe": { en: "Appears Safe", ar: "يبدو آمن" },
  "scanner.suspicious": { en: "Suspicious", ar: "مريب" },
  "scanner.risk": { en: "Risk Score", ar: "درجة الخطر" },
  "scanner.tips": { en: "Safety Tips", ar: "نصائح الأمان" },
  
  // Attack Detail Page
  "attack.mechanism": { en: "Mechanism: How it Works", ar: "آلية العمل: كيفية عملها" },
  "attack.signs": { en: "Warning Signs", ar: "العلامات التحذيرية" },
  "attack.prevention": { en: "Prevention & Defense", ar: "الوقاية والدفاع" },
  "attack.mechanism.title": { en: "Mechanism: How it Works", ar: "آلية العمل: كيفية عملها" },
  "attack.signs.title": { en: "Warning Signs", ar: "العلامات التحذيرية" },
  "attack.prevention.title": { en: "Prevention & Defense", ar: "الوقاية والدفاع" },
  "attack.emergency.title": { en: "Emergency Contact", ar: "جهات الاتصال الطارئة" },
  "attack.emergency.desc": { en: "If you suspect you are a victim of this attack, contact authorities immediately.", ar: "إذا اشتبهت أنك ضحية لهذا الهجوم، اتصل بالسلطات فوراً." },
  "attack.authority": { en: "Authority", ar: "السلطة" },
  "attack.hotline": { en: "Hotline", ar: "الخط الساخن" },
  "attack.check.title": { en: "Check a Suspicious Link?", ar: "التحقق من رابط مريب؟" },
  
  // Footer
  "footer.copyright": { en: "© 2024 Cyber Lens. Educational platform for cybersecurity awareness.", ar: "© 2024 عدسة سايبر. منصة تعليمية للوعي بالأمن السيبراني." },
  
  // Attack Types & Descriptions
  "phishing.title": { en: "Phishing", ar: "التصيد الاحتيالي" },
  "phishing.short": { en: "Fraudulent attempts to obtain sensitive information by masquerading as trustworthy entities.", ar: "محاولات احتيالية للحصول على معلومات حساسة بالتظاهر بكونك جهة موثوقة." },
  "phishing.full": { en: "Phishing attacks are cyber scams where attackers send fake emails, messages, or create fraudulent websites to trick users into revealing sensitive information like passwords, credit card numbers, or personal data. These attacks often mimic legitimate companies or trusted contacts to build credibility.", ar: "هجمات التصيد الاحتيالي هي عمليات احتيال سيبرانية يرسل فيها المهاجمون رسائل بريد إلكترونية مزيفة أو رسائل أو ينشئون مواقع ويب احتيالية لخداع المستخدمين للكشف عن معلومات حساسة مثل كلمات المرور أو أرقام بطاقات الائتمان أو البيانات الشخصية." },
  
  "ddos.title": { en: "DDoS Attack", ar: "هجوم الحجب" },
  "ddos.short": { en: "Overwhelming a server with traffic to make services unavailable.", ar: "إغراق الخادم بحركة المرور لجعل الخدمات غير متاحة." },
  "ddos.full": { en: "Distributed Denial of Service (DDoS) attacks flood a target server with massive amounts of traffic from multiple sources, overwhelming its capacity and causing it to crash or become unavailable to legitimate users. These attacks can target websites, networks, or online services.", ar: "هجمات الحجب الموزعة (DDoS) تغمر خادم الهدف بكميات ضخمة من حركة المرور من مصادر متعددة، مما يرهق قدرتها ويتسبب في تعطلها أو عدم توفرها للمستخدمين الشرعيين." },
  
  "malware.title": { en: "Malware", ar: "البرامج الضارة" },
  "malware.short": { en: "Malicious software designed to harm or exploit your computer.", ar: "برامج ضارة مصممة للإضرار باستخدام جهازك." },
  "malware.full": { en: "Malware is malicious software that infiltrates computers and networks to steal data, corrupt systems, or give attackers unauthorized access. Types include viruses, worms, trojans, ransomware, spyware, and adware, each with different methods of propagation and damage.", ar: "البرامج الضارة هي برامج خبيثة تتسلل إلى أجهزة الكمبيوتر والشبكات لسرقة البيانات أو إفساد الأنظمة أو منح المهاجمين وصول غير مصرح به." },
  
  "mitm.title": { en: "Man-in-the-Middle", ar: "هجوم الرجل في المنتصف" },
  "mitm.short": { en: "An attacker intercepts communication between two parties.", ar: "يعترض المهاجم الاتصالات بين طرفين." },
  "mitm.full": { en: "A Man-in-the-Middle (MITM) attack occurs when an attacker secretly intercepts and potentially alters communications between two parties who believe they are communicating directly with each other. This can happen on public WiFi networks, compromised networks, or through DNS spoofing.", ar: "يحدث هجوم الرجل في المنتصف عندما يعترض المهاجم في الخفاء الاتصالات بين طرفين ويقد يغيرها بينما يعتقد الطرفان أنهما يتواصلان مباشرة." },
  
  "ransomware.title": { en: "Ransomware", ar: "برامج الفدية" },
  "ransomware.short": { en: "Malicious software that locks or encrypts your files and demands payment.", ar: "برامج ضارة تقفل أو تشفر ملفاتك وتطالب بدفع فدية." },
  "ransomware.full": { en: "Ransomware is malicious software that encrypts a victim's files or locks their system, making data inaccessible. Attackers then demand payment (ransom) in exchange for restoring access. It spreads through phishing emails, malicious downloads, or system vulnerabilities.", ar: "برامج الفدية هي برامج ضارة تقوم بتشفير ملفات الضحية أو قفل نظامه، مما يجعل البيانات غير قابلة للوصول. يطالب المهاجمون بعد ذلك بدفع فدية مقابل استعادة الوصول." },
  
  "sql.title": { en: "SQL Injection", ar: "حقن SQL" },
  "sql.short": { en: "Injecting malicious code into database queries to gain unauthorized access.", ar: "إدراج رمز ضار في استعلامات قاعدة البيانات للحصول على وصول غير مصرح به." },
  "sql.full": { en: "SQL Injection is a technique where attackers insert malicious SQL code into input fields of vulnerable web applications. This allows them to bypass authentication, access unauthorized data, modify or delete databases, or take control of the server. It exploits poor input validation.", ar: "حقن SQL هي تقنية يدرج فيها المهاجمون كود SQL ضار في حقول الإدخال في تطبيقات الويب الضعيفة. يتيح لهم تجاوز المصادقة والوصول إلى بيانات غير مصرح بها أو تعديل أو حذف قواعد البيانات." },
  
  "social.title": { en: "Social Engineering", ar: "الهندسة الاجتماعية" },
  "social.short": { en: "Manipulating people into divulging confidential information.", ar: "التلاعب بالأشخاص للكشف عن معلومات سرية." },
  "social.full": { en: "Social engineering exploits human psychology rather than technical vulnerabilities to manipulate people into revealing sensitive information or performing actions that compromise security. Methods include pretexting, baiting, tailgating, and manipulation.", ar: "الهندسة الاجتماعية تستغل علم النفس البشري بدلاً من الثغرات التقنية للتلاعب بالأشخاص للكشف عن معلومات حساسة أو تنفيذ إجراءات تضر الأمان." },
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
