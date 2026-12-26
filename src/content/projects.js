function slugify(s) {
  return s
    .toLowerCase()
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const projectsTr = [
  {
    title: "Mühendislik Operasyon Yönetim Sistemi",
    category: "Internal Tools",
    role: "Analiz, veri modeli, PL/SQL, arayüz kurgusu",
    tech: ["Oracle 19c", "PL/SQL", "SQL", "HTML/CSS/JS"],
    problem:
      "Operasyon takibi manuel ve dağınıktı. Görev atama, görünürlük ve raporlama zayıftı.",
    solution:
      "Yetki bazlı işlem yönetimi, atama/izleme akışları ve raporlama ekranları içeren web tabanlı modül.",
    decisions: [
      "İş kurallarını paket seviyesinde merkezileştirme",
      "Audit ve izlenebilirlik için standart log yaklaşımı",
      "Kullanıcı ekranlarını süreç adımlarına göre sadeleştirme",
    ],
    outcome:
      "Takip edilebilirlik arttı, süreç görünürlüğü iyileşti, operasyon hızı yükseldi.",
    learnings:
      "Kurumsal kullanıcıların ihtiyacını anlamadan teknik olarak doğru çözüm üretmek yeterli olmuyor.",
  },
  {
    title: "CRM / Helpdesk Süreç Modülü",
    category: "Process",
    role: "Süreç tasarımı, iş kuralları, raporlama",
    tech: ["CRM", "Helpdesk", "SQL", "Dashboard"],
    problem:
      "Talepler farklı kanallardan geliyor, SLA takibi zor, eskalasyonlar gecikiyordu.",
    solution:
      "Kategori/öncelik bazlı akışlar, SLA & eskalasyon kuralları ve operasyonel raporlar.",
    decisions: [
      "Durum akışlarını rol/sorumluluk modeliyle netleştirme",
      "SLA ihlallerini görünür kılan rapor/KPI seti",
    ],
    outcome:
      "SLA görünürlüğü arttı, eskalasyonlar erken yakalandı, kullanıcı memnuniyeti yükseldi.",
    learnings:
      "Süreç tasarımı (status flow) en az kod kadar kritik; raporlama baştan düşünülmeli.",
  },
  {
    title: "Dashboard & Operasyonel Raporlama",
    category: "Dashboard / Reporting",
    role: "KPI analizi, rapor tasarımı, SQL optimizasyonu",
    tech: ["SQL", "Oracle", "KPI", "UI"],
    problem:
      "Karar vericiler için tek ekranda görünürlük yok; raporlar dağınık ve geç geliyordu.",
    solution:
      "KPI’ları öne çıkaran, drill-down destekli dashboard ve rapor setleri.",
    decisions: [
      "Sorgu maliyetini azaltan indeks/plan odaklı iyileştirme",
      "KPI tanımlarını iş birimiyle birlikte netleştirme",
    ],
    outcome:
      "Raporlama süresi kısaldı, karar verme hızlandı, süreçler daha ölçülebilir hale geldi.",
    learnings:
      "KPI’lar net değilse dashboard sadece ‘güzel ekran’ olur; tanım ve sahiplik şart.",
  },
].map((p) => ({ ...p, slug: slugify(p.title) }));

// Same order as projectsTr. Slugs are shared, so links work in both languages.
const translationsEn = [
  {
    title: "Engineering Operations Management System",
    role: "Analysis, data model, PL/SQL, UI structure",
    problem:
      "Operations were tracked manually and in scattered places. Task assignment, visibility, and reporting were weak.",
    solution:
      "A web-based module with role-based operations, assignment/tracking flows, and reporting screens.",
    decisions: [
      "Centralizing business rules at the package level",
      "A standard logging approach for audit and traceability",
      "Simplifying user screens around the process steps",
    ],
    outcome:
      "Work became easier to trace, the process more visible, and operations faster.",
    learnings:
      "A technically correct solution is not enough without understanding what enterprise users need.",
  },
  {
    title: "CRM / Helpdesk Process Module",
    role: "Process design, business rules, reporting",
    problem:
      "Requests came from different channels, SLAs were hard to track, and escalations were delayed.",
    solution:
      "Category/priority-based flows, SLA and escalation rules, and operational reports.",
    decisions: [
      "Clarifying status flows with a role/responsibility model",
      "A report/KPI set that makes SLA breaches visible",
    ],
    outcome:
      "SLA visibility improved, escalations were caught early, and user satisfaction increased.",
    learnings:
      "Process design (status flow) matters as much as code; reporting should be considered from the start.",
  },
  {
    title: "Dashboard & Operational Reporting",
    role: "KPI analysis, report design, SQL optimization",
    problem:
      "Decision makers had no single view; reports were scattered and arrived late.",
    solution: "Dashboards and report sets that highlight KPIs and support drill-down.",
    decisions: [
      "Index/plan-focused improvements that reduce query cost",
      "Clarifying KPI definitions together with the business unit",
    ],
    outcome:
      "Reporting took less time, decisions were made faster, and processes became more measurable.",
    learnings:
      "Without clear KPIs, a dashboard is just a ‘nice screen’; definitions and ownership are essential.",
  },
];

const projectsEn = projectsTr.map((p, i) => ({ ...p, ...translationsEn[i] }));

export function getProjects(lang) {
  return lang === "tr" ? projectsTr : projectsEn;
}

export function getProjectBySlug(lang, slug) {
  const list = getProjects(lang);
  return list.find((p) => p.slug === slug) || null;
}

// Only categories that have at least one project
export function getProjectCategories(projects) {
  return ["All", ...new Set(projects.map((p) => p.category))];
}

