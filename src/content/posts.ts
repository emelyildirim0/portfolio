import type { Locale } from "../lib/i18n.ts";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  body: Block[];
};

// Both lists must keep the same order: a post and its translation share an index.
const postsTr: Post[] = [
  {
    slug: "oracle-plsql-kurumsal-paket-tasarimi",
    title: "Oracle PL/SQL: Kurumsal Paket Tasarımı (19c)",
    summary:
      "Bakımı kolay, test edilebilir ve iş kurallarını doğru taşıyan paket mimarisi için pratik bir yaklaşım.",
    date: "2026-03-31",
    tags: ["Oracle", "PL/SQL", "Mimari", "Kurumsal"],
    body: [
      {
        type: "p",
        text: "Kurumsal sistemlerde PL/SQL sadece “stored procedure” yazmak değil; veri bütünlüğü, performans ve sürdürülebilirlik demektir. Bu yazıda Oracle 19c üzerinde paket tasarımına pratik bir çerçeve çiziyorum.",
      },
      {
        type: "h2",
        text: "Hedefler",
      },
      {
        type: "ul",
        items: [
          "Paket sorumluluklarını küçük ve net tutmak",
          "İş kurallarını tek yerde toplamak",
          "Hata yönetimini standartlaştırmak",
          "Performansı göz ardı etmeden okunabilirliği korumak",
        ],
      },
      {
        type: "p",
        text: "Devamında örnek bir katmanlama (api / svc / repo yaklaşımı) ve loglama stratejisi ile ilerleyeceğim.",
      },
    ],
  },
  {
    slug: "crm-helpdesk-surec-tasarimi",
    title: "CRM / Helpdesk Süreç Tasarımı: Sahadan Notlar",
    summary:
      "Talep yönetimi, SLA, durum akışları ve raporlama ihtiyaçlarını uçtan uca ele alan bir çerçeve.",
    date: "2026-03-31",
    tags: ["CRM", "Helpdesk", "Süreç", "Analiz"],
    body: [
      {
        type: "p",
        text: "CRM ve Helpdesk modüllerinde kritik konu; sadece ekran yapmak değil, süreci doğru modellemek. Durum akışları, sorumluluklar, bildirimler ve raporlama birlikte düşünülmeli.",
      },
      { type: "h2", text: "Minimum Süreç Bileşenleri" },
      {
        type: "ul",
        items: [
          "Kayıt / sınıflandırma (kategori, öncelik, etki)",
          "SLA ve eskalasyon kuralları",
          "Atama ve sahiplik modeli",
          "Audit trail ve görünürlük",
        ],
      },
    ],
  },
  {
    slug: "performansli-sql-icin-kontrol-listesi",
    title: "Performanslı SQL için Kontrol Listesi",
    summary:
      "Gerçek hayatta en sık karşılaştığım performans sebepleri ve hızlı kazanımlar.",
    date: "2026-03-31",
    tags: ["SQL", "Performans", "Oracle", "Veri Tabanı"],
    body: [
      {
        type: "p",
        text: "Performans problemleri çoğu zaman “tek büyük sorun” değil; küçük hataların birikimidir. Aşağıdaki liste, en hızlı etkileri görmeye yardımcı olur.",
      },
      {
        type: "ul",
        items: [
          "Filtreleme: gereksiz kolon seçme, gereksiz JOIN",
          "Index stratejisi: doğru kolon, doğru sıra",
          "N+1 ve tekrar sorgu desenleri",
          "İstatistikler ve plan okuma alışkanlığı",
        ],
      },
    ],
  },
];

const postsEn: Post[] = [
  {
    slug: "oracle-plsql-enterprise-package-design",
    title: "Oracle PL/SQL: Enterprise Package Design (19c)",
    summary:
      "A practical approach to package architecture that keeps business rules maintainable and performance-aware.",
    date: "2026-03-31",
    tags: ["Oracle", "PL/SQL", "Architecture"],
    body: [
      {
        type: "p",
        text: "In enterprise systems, PL/SQL is not just stored procedures — it’s integrity, performance, and long-term maintainability. Here’s a pragmatic design frame for Oracle 19c packages.",
      },
      { type: "h2", text: "Goals" },
      {
        type: "ul",
        items: [
          "Keep package responsibilities small and clear",
          "Keep business rules in one place",
          "Standardize error handling",
          "Preserve readability without ignoring performance",
        ],
      },
      {
        type: "p",
        text: "Next, I’ll continue with a sample layering (api / svc / repo approach) and a logging strategy.",
      },
    ],
  },
  {
    slug: "crm-helpdesk-process-design",
    title: "CRM / Helpdesk Process Design: Notes from the Field",
    summary:
      "An end-to-end frame for request management, SLAs, status flows, and reporting needs.",
    date: "2026-03-31",
    tags: ["CRM", "Helpdesk", "Process", "Analysis"],
    body: [
      {
        type: "p",
        text: "In CRM and Helpdesk modules, the critical part is not just building screens but modeling the process correctly. Status flows, responsibilities, notifications, and reporting should be considered together.",
      },
      { type: "h2", text: "Minimum Process Components" },
      {
        type: "ul",
        items: [
          "Intake / classification (category, priority, impact)",
          "SLA and escalation rules",
          "Assignment and ownership model",
          "Audit trail and visibility",
        ],
      },
    ],
  },
  {
    slug: "sql-performance-checklist",
    title: "A Checklist for Performant SQL",
    summary:
      "The performance causes I run into most often in practice, and some quick wins.",
    date: "2026-03-31",
    tags: ["SQL", "Performance", "Oracle", "Database"],
    body: [
      {
        type: "p",
        text: "Performance problems are often not “one big issue” but an accumulation of small mistakes. The list below helps you spot the quickest wins.",
      },
      {
        type: "ul",
        items: [
          "Filtering: selecting unnecessary columns, unnecessary JOINs",
          "Index strategy: the right column, in the right order",
          "N+1 and repeated query patterns",
          "Statistics and the habit of reading execution plans",
        ],
      },
    ],
  },
];

export function getPosts(locale: Locale): Post[] {
  return locale === "tr" ? postsTr : postsEn;
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  return getPosts(locale).find((post) => post.slug === slug);
}

/** Slug of the same post in the other language. */
export function getTranslatedSlug(locale: Locale, slug: string): string {
  const index = getPosts(locale).findIndex((post) => post.slug === slug);
  return getPosts(locale === "tr" ? "en" : "tr")[index].slug;
}

export function getReadingMinutes(post: Post): number {
  const text = post.body
    .map((block) => (block.type === "ul" ? block.items.join(" ") : block.text))
    .join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
}
