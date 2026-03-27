import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "el" | "ru";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = localStorage.getItem("onetech-language");
    if (stored && (stored === "en" || stored === "el" || stored === "ru")) {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("onetech-language", lang);
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }
    
    return typeof value === "string" ? value : key;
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

const translations: Record<Language, any> = {
  en: {
    common: {
      bookAudit: "Book Free Automation Audit",
      learnMore: "Learn More",
      getStarted: "Get Started",
      viewAll: "View All Solutions",
      seeHow: "See How It Works",
      requestAudit: "Request Free Automation Audit",
      bookCall: "Book a Call",
      contactUs: "Contact Us",
    },
    nav: {
      home: "Home",
      solutions: "Solutions",
      pricing: "Pricing",
      caseStudies: "Case Studies",
      about: "About",
      contact: "Contact",
    },
    hero: {
      title: "Automation that scales your business—without adding headcount.",
      subtitle: "O.N.E.Tech builds lead-generation and cost-cutting automations that create efficiency through leverage.",
      trust: "Fast setup • Secure • ROI-focused",
    },
    one: {
      title: "The O.N.E. Framework",
      subtitle: "Three pillars of business automation that drive measurable results",
      optimized: {
        title: "Optimized Lead Generation",
        desc: "Capture, qualify, and nurture leads automatically across all channels.",
        features: ["Multi-channel lead capture (web, social, email, ads)", "AI-powered chat qualification", "Automated follow-up sequences", "CRM pipeline automation", "Lead scoring and routing"],
      },
      new: {
        title: "New Cost-Cutting Solutions",
        desc: "Eliminate manual work and reduce operational overhead.",
        features: ["Automated invoicing and billing", "Expense tracking and reporting", "Internal workflow automation", "Document generation and management", "Tool consolidation and integration"],
      },
      efficiency: {
        title: "Efficiency Through Leverage",
        desc: "Build systems that work 24/7 without human intervention.",
        features: ["SOPs converted to automated workflows", "Self-service customer portals", "Automated reporting dashboards", "Smart routing and escalation", "Integration ecosystem management"],
      },
    },
    footer: {
      company: "Company",
      solutions: "Solutions",
      resources: "Resources",
      tagline: "Automation that scales your business",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },
  el: {
    common: {
      bookAudit: "Κλείστε Δωρεάν Έλεγχο Αυτοματισμού",
      learnMore: "Μάθετε Περισσότερα",
      getStarted: "Ξεκινήστε",
      viewAll: "Δείτε Όλες τις Λύσεις",
      seeHow: "Δείτε Πώς Λειτουργεί",
      requestAudit: "Ζητήστε Δωρεάν Έλεγχο Αυτοματισμού",
      bookCall: "Κλείστε Ραντεβού",
      contactUs: "Επικοινωνήστε Μαζί Μας",
    },
    nav: {
      home: "Αρχική",
      solutions: "Λύσεις",
      pricing: "Τιμολόγηση",
      caseStudies: "Μελέτες Περιπτώσεων",
      about: "Σχετικά",
      contact: "Επικοινωνία",
    },
    hero: {
      title: "Αυτοματισμός που επεκτείνει την επιχείρησή σας—χωρίς προσλήψεις.",
      subtitle: "Η O.N.E.Tech δημιουργεί αυτοματισμούς δημιουργίας leads και μείωσης κόστους που δημιουργούν αποδοτικότητα μέσω μόχλευσης.",
      trust: "Γρήγορη εγκατάσταση • Ασφαλές • Επικεντρωμένο στο ROI",
    },
    one: {
      title: "Το Πλαίσιο O.N.E.",
      subtitle: "Τρεις πυλώνες αυτοματισμού επιχειρήσεων που οδηγούν σε μετρήσιμα αποτελέσματα",
      optimized: {
        title: "Βελτιστοποιημένη Δημιουργία Leads",
        desc: "Συλλάβετε, αξιολογήστε και καλλιεργήστε leads αυτόματα σε όλα τα κανάλια.",
        features: ["Σύλληψη leads από πολλά κανάλια (web, social, email, διαφημίσεις)", "Αξιολόγηση chat με AI", "Αυτοματοποιημένες ακολουθίες παρακολούθησης", "Αυτοματισμός pipeline CRM", "Βαθμολόγηση και δρομολόγηση leads"],
      },
      new: {
        title: "Νέες Λύσεις Μείωσης Κόστους",
        desc: "Εξαλείψτε τη χειροκίνητη εργασία και μειώστε το λειτουργικό κόστος.",
        features: ["Αυτοματοποιημένη τιμολόγηση και χρέωση", "Παρακολούθηση εξόδων και αναφορές", "Αυτοματισμός εσωτερικών ροών εργασίας", "Δημιουργία και διαχείριση εγγράφων", "Ενοποίηση και ενσωμάτωση εργαλείων"],
      },
      efficiency: {
        title: "Αποδοτικότητα Μέσω Μόχλευσης",
        desc: "Δημιουργήστε συστήματα που λειτουργούν 24/7 χωρίς ανθρώπινη παρέμβαση.",
        features: ["Μετατροπή SOPs σε αυτοματοποιημένες ροές εργασίας", "Πύλες αυτοεξυπηρέτησης πελατών", "Αυτοματοποιημένα ταμπλό αναφορών", "Έξυπνη δρομολόγηση και κλιμάκωση", "Διαχείριση οικοσυστήματος ενσωμάτωσης"],
      },
    },
    footer: {
      company: "Εταιρεία",
      solutions: "Λύσεις",
      resources: "Πόροι",
      tagline: "Αυτοματισμός που επεκτείνει την επιχείρησή σας",
      rights: "Όλα τα δικαιώματα διατηρούνται.",
      privacy: "Πολιτική Απορρήτου",
      terms: "Όροι Χρήσης",
    },
  },
  ru: {
    common: {
      bookAudit: "Забронировать бесплатный аудит автоматизации",
      learnMore: "Узнать больше",
      getStarted: "Начать",
      viewAll: "Посмотреть все решения",
      seeHow: "Как это работает",
      requestAudit: "Запросить бесплатный аудит автоматизации",
      bookCall: "Записаться на звонок",
      contactUs: "Связаться с нами",
    },
    nav: {
      home: "Главная",
      solutions: "Решения",
      pricing: "Цены",
      caseStudies: "Кейсы",
      about: "О нас",
      contact: "Контакты",
    },
    hero: {
      title: "Автоматизация, которая масштабирует ваш бизнес—без найма персонала.",
      subtitle: "O.N.E.Tech создает автоматизации для генерации лидов и сокращения затрат, которые обеспечивают эффективность через рычаги.",
      trust: "Быстрая настройка • Безопасно • Фокус на ROI",
    },
    one: {
      title: "Фреймворк O.N.E.",
      subtitle: "Три столпа автоматизации бизнеса, обеспечивающие измеримые результаты",
      optimized: {
        title: "Оптимизированная генерация лидов",
        desc: "Захватывайте, квалифицируйте и развивайте лиды автоматически по всем каналам.",
        features: ["Многоканальный захват лидов (web, соцсети, email, реклама)", "Квалификация чата с помощью AI", "Автоматизированные последовательности follow-up", "Автоматизация воронки CRM", "Оценка и маршрутизация лидов"],
      },
      new: {
        title: "Новые решения по сокращению затрат",
        desc: "Устраните ручную работу и снизьте операционные расходы.",
        features: ["Автоматизированное выставление счетов", "Отслеживание расходов и отчетность", "Автоматизация внутренних процессов", "Генерация и управление документами", "Консолидация и интеграция инструментов"],
      },
      efficiency: {
        title: "Эффективность через рычаги",
        desc: "Создавайте системы, работающие 24/7 без вмешательства человека.",
        features: ["Преобразование SOP в автоматизированные процессы", "Порталы самообслуживания клиентов", "Автоматизированные дашборды отчетов", "Умная маршрутизация и эскалация", "Управление экосистемой интеграций"],
      },
    },
    footer: {
      company: "Компания",
      solutions: "Решения",
      resources: "Ресурсы",
      tagline: "Автоматизация, которая масштабирует ваш бизнес",
      rights: "Все права защищены.",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
    },
  },
};