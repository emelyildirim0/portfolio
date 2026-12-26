import type { Locale } from "../lib/i18n.ts";

// The PDFs in public/cv carry the same text. Update both together.
type Resume = {
  summary: string;
  experience: {
    company: string;
    title: string;
    location: string;
    period: string;
    tech?: { label: string; text: string };
    bullets: { label: string; text: string }[];
  }[];
  education: { school: string; detail: string; period: string }[];
  languages: { name: string; level: string }[];
  skills: { label: string; text: string }[];
};

const resumeTr: Resume = {
  summary: "5 yılı aşkın kurumsal yazılım geliştirme deneyimine sahip bir yazılım mühendisiyim. Python, FastAPI, Oracle PL/SQL, JavaScript ve Flutter ile web ve mobil uygulamalar geliştiriyorum. İhtiyaç analizinden canlıya almaya kadar yazılım yaşam döngüsünün (SDLC) tamamında sorumluluk üstleniyorum. Yapay zekâ entegrasyonu, iş süreçlerinin dijitalleştirilmesi ve kurumsal sistemlerin modernizasyonu üzerine çalışıyorum.",
  experience: [
    {
      company: "Eker Süt Ürünleri Gıda San. ve Ticaret A.Ş.",
      title: "Yazılım Mühendisi",
      location: "Bursa",
      period: "Ağustos 2021 – Günümüz",
      tech: {
        label: "Ağırlıklı teknolojiler",
        text: "Python, FastAPI, Oracle Database, PL/SQL, JavaScript, HTML/CSS"
      },
      bullets: [
        {
          label: "Kurumsal uygulamalar",
          text: "Üretim, kalite, bakım, müşteri ilişkileri, iç denetim, işe alım, iş güvenliği ve bilgi işlem süreçleri için ihtiyaç analizinden canlı kullanıma kadar web uygulamaları geliştirdim."
        },
        {
          label: "Üretim takibi ve izlenebilirlik",
          text: "Üretim ve kalite verilerini birleştiren, çiğ sütten son ürüne kadar parti izlenebilirliği sağlayan uygulamayı geliştirdim."
        },
        {
          label: "Müşteri ilişkileri",
          text: "Şikâyet ve talepleri kayıttan çözüme kadar yöneten sistemin tamamını geliştirdim; telefon santrali yazılımını geliştiriyorum."
        },
        {
          label: "Kalite yönetimi",
          text: "Uygunsuz ürün ile düzeltici ve önleyici faaliyet (DÖF) süreçlerini yöneten, denetime hazır form üreten uygulamayı geliştirdim."
        },
        {
          label: "Yapay zekâ",
          text: "Kullanıcı yetkisine göre kurum verisini sorgulayan LLM tabanlı sohbet asistanları geliştirdim; Türkçe konuşan sesli müşteri asistanı üzerinde çalışıyorum."
        },
        {
          label: "İç denetim ve yardım masası",
          text: "Kriter, puanlama ve bölge bazlı referans verilerini yöneten denetim sistemini geliştirdim; destek talebi, envanter ve lisans takibi yapan yardım masasını sıfırdan tasarlayıp geliştirdim."
        },
        {
          label: "Müşteri portalı ve mobil uygulamalar",
          text: "Sipariş, fatura ve ödeme işlemleri için web portalını ve Flutter ile Android/iOS uygulamasını geliştirdim; App Store ve Google Play yayınlarını yönetiyorum. Barkodlu depo ve zimmet uygulamaları üzerinde çalışıyorum."
        },
        {
          label: "Modernizasyon ve raporlama",
          text: "Müşteri ilişkileri, iç denetim, bakım ve işe alım uygulamalarını Oracle PL/SQL'den Python tabanlı web uygulamalarına taşıdım; dashboard, rapor ve harita tabanlı modüller geliştirdim."
        }
      ]
    },
    {
      company: "Kütahya Dumlupınar Üniversitesi",
      title: "Yazılım Stajyeri",
      location: "Kütahya",
      period: "Şubat 2021 – Mayıs 2021",
      bullets: [
        {
          label: "",
          text: "Sanal ayna sistemlerini araştırdım; C ile bağlı liste, yığın ve kuyruk veri yapıları geliştirdim."
        }
      ]
    }
  ],
  education: [
    {
      school: "Kütahya Dumlupınar Üniversitesi",
      detail: "Bilgisayar Mühendisliği, Lisans",
      period: "2016 – 2021"
    }
  ],
  languages: [
    {
      name: "İngilizce",
      level: "B2"
    },
    {
      name: "Fransızca",
      level: "A1"
    }
  ],
  skills: [
    {
      label: "Backend",
      text: "Python, FastAPI, REST API, Node.js, Express"
    },
    {
      label: "Frontend",
      text: "JavaScript, HTML, CSS; temel düzeyde React ve Next.js"
    },
    {
      label: "Veritabanı",
      text: "Oracle Database, PL/SQL, SQL, Microsoft SQL Server (MSSQL), MySQL, veri modelleme"
    },
    {
      label: "Mobil",
      text: "Flutter, Dart, Android ve iOS yayın ve sürüm yönetimi"
    },
    {
      label: "Yapay zekâ",
      text: "Büyük dil modeli (LLM) entegrasyonu, MCP (Model Context Protocol), gerçek zamanlı ses"
    },
    {
      label: "Diğer programlama dilleri",
      text: "Java, C#, Delphi"
    },
    {
      label: "Araçlar",
      text: "Git, GitHub, Docker, Toad, Cursor, Claude Code"
    }
  ]
};

const resumeEn: Resume = {
  summary: "Software engineer with more than 5 years of experience in enterprise software development. Skilled in building web and mobile applications with Python, FastAPI, Oracle PL/SQL, JavaScript, and Flutter. Responsible for the full software development life cycle (SDLC), from requirements analysis to deployment. Focused on AI integration, business process digitalization, and enterprise system modernization.",
  experience: [
    {
      company: "Eker Süt Ürünleri Gıda San. ve Ticaret A.Ş. (Eker Dairy)",
      title: "Software Engineer",
      location: "Bursa, Türkiye",
      period: "August 2021 – Present",
      tech: {
        label: "Main technologies",
        text: "Python, FastAPI, Oracle Database, PL/SQL, JavaScript, HTML/CSS"
      },
      bullets: [
        {
          label: "Enterprise applications",
          text: "Developed web applications for production, quality, maintenance, customer relations, internal audit, recruitment, occupational safety, and IT processes, from requirements analysis to live use."
        },
        {
          label: "Production tracking and traceability",
          text: "Developed an application that connects production and quality data and provides batch traceability from raw milk to the final product."
        },
        {
          label: "Customer relations",
          text: "Developed the entire system that manages complaints and requests from intake to resolution; developing phone system (PBX) software."
        },
        {
          label: "Quality management",
          text: "Developed an application that manages nonconforming products and corrective and preventive actions (CAPA) and produces audit-ready forms."
        },
        {
          label: "Artificial intelligence",
          text: "Developed LLM-based chat assistants that query company data within user permissions; working on a Turkish-speaking voice assistant for customers."
        },
        {
          label: "Internal audit and helpdesk",
          text: "Developed an audit system for criteria, scoring, and regional reference data; designed and built from scratch a helpdesk for support tickets, inventory, and licenses."
        },
        {
          label: "Customer portal and mobile applications",
          text: "Developed a web portal and a Flutter app for Android and iOS covering orders, invoices, and payments; manage App Store and Google Play releases. Working on barcode-based warehouse and device handover apps."
        },
        {
          label: "Modernization and reporting",
          text: "Migrated the customer relations, internal audit, maintenance, and recruitment applications from Oracle PL/SQL to Python-based web applications; developed dashboards, reports, and map-based modules."
        }
      ]
    },
    {
      company: "Kütahya Dumlupınar University",
      title: "Software Engineering Intern",
      location: "Kütahya, Türkiye",
      period: "February 2021 – May 2021",
      bullets: [
        {
          label: "",
          text: "Researched virtual mirror systems; implemented linked list, stack, and queue data structures in C."
        }
      ]
    }
  ],
  education: [
    {
      school: "Kütahya Dumlupınar University",
      detail: "Bachelor's Degree in Computer Engineering",
      period: "2016 – 2021"
    }
  ],
  languages: [
    {
      name: "English",
      level: "B2"
    },
    {
      name: "French",
      level: "A1"
    }
  ],
  skills: [
    {
      label: "Backend",
      text: "Python, FastAPI, REST APIs, Node.js, Express"
    },
    {
      label: "Frontend",
      text: "JavaScript, HTML, CSS; basic React and Next.js"
    },
    {
      label: "Databases",
      text: "Oracle Database, PL/SQL, SQL, Microsoft SQL Server (MSSQL), MySQL, data modeling"
    },
    {
      label: "Mobile",
      text: "Flutter, Dart, Android and iOS release management"
    },
    {
      label: "AI",
      text: "Large language model (LLM) integration, MCP (Model Context Protocol), real-time voice"
    },
    {
      label: "Other programming languages",
      text: "Java, C#, Delphi"
    },
    {
      label: "Tools",
      text: "Git, GitHub, Docker, Toad, Cursor, Claude Code"
    }
  ]
};

export function getResume(locale: Locale): Resume {
  return locale === "tr" ? resumeTr : resumeEn;
}
