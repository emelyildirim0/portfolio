import type { Locale } from "../lib/i18n.ts";

export type ProjectTag = "web" | "mobile" | "ai";

export type Project = {
  slug: string;
  title: string;
  tags: ProjectTag[];
  /** One or two sentences, also used on cards and as the page description. */
  solution: string;
  problem: string;
  features: string[];
  highlight: string;
  /** Design and engineering choices, where they are documented. */
  decisions?: { title: string; text: string }[];
  /** Main steps in order, only where the project follows one process. */
  flow?: string[];
  role: string;
  /** Listed only where the technology of this project is confirmed. */
  tech?: string[];
};

export const tagLabels: Record<Locale, Record<ProjectTag, string>> = {
  tr: { web: "Web", mobile: "Mobil", ai: "Yapay zekâ" },
  en: { web: "Web", mobile: "Mobile", ai: "AI" },
};

const projectsTr: Project[] = [
  {
    slug: "uretim-takibi-ve-izlenebilirlik",
    title: "Üretim takibi ve izlenebilirlik",
    tags: ["web"],
    solution: "Çiğ sütün kabulünden dolumdaki son ürüne kadar üretimin her aşamasını tek yerde toplayan web uygulaması. Bir partinin nereden geldiği ve nereye gittiği tek aramayla görülür.",
    problem: "Kayıtlar kâğıt formlarda ve dağınık tablolarda tutuluyordu. Hızlı doldurulan, hatayı baştan yakalayan ve geriye dönük izlenebilen bir sistem gerekiyordu.",
    features: [
      "Her ürün kendi üretim adımlarıyla açılır, operatör yalnızca o anki aşamayı görür.",
      "Laboratuvar sonuçları ürün sınırlarıyla karşılaştırılır; kabul, şartlı kabul ve ret kararı aynı akışta verilir.",
      "Parti numarası girilirken kontrol edilir, hatalıysa doğrusu önerilir.",
      "Süren üretimler, bekleyen işler ve uyarılar tek panelde izlenir.",
      "Eksik ve hatalı kayıtlar her sabah ilgili ekibe e-postayla raporlanır.",
    ],
    highlight: "Parti izleme. Bir partinin üretim ve laboratuvar kayıtları birbirine bağlanır; çiğ sütten son ürüne kadar geçmişi görülür.",
    decisions: [
      {
        title: "Fabrikaya göre tasarım",
        text: "Kullanıcılar ekrana ayakta, eldivenle ve kısa süre bakıyor. Bu yüzden düğmeler büyük, ekranda tek iş açık.",
      },
      {
        title: "Hata girişte yakalanır",
        text: "Olması gereken aralık alanın altında yazar, olanaksız değerler kaydedilmeden uyarılır.",
      },
      {
        title: "Renk yalnızca durum için",
        text: "Yeşil tamam, sarı bekliyor, kırmızı müdahale gerekiyor demektir. Diğer her şey nötr kalır.",
      },
      {
        title: "Operatörün dilinde metin",
        text: "Düğmeler ne yaptığını söyler: \"Kaydet\" yerine \"Transferi başlat\".",
      },
    ],
    flow: ["Çiğ süt kabulü", "Ön proses", "Üretim", "Dolum"],
    role: "Ürün ve arayüz tasarımını, geliştirmeyi ve canlıya almayı üstlendim. Uygulamayı kullanıcı geri bildirimleriyle geliştirmeyi sürdürüyorum.",
    tech: ["Python (FastAPI, Flask)", "Oracle", "HTML, CSS, JavaScript"],
  },
  {
    slug: "musteri-iliskileri-ve-yapay-zeka",
    title: "Müşteri ilişkileri ve yapay zekâ asistanı",
    tags: ["web", "ai"],
    solution: "Telefon, e-posta ve web üzerinden gelen müşteri bildirimlerini kayıttan çözüme kadar tek yerden yöneten web uygulaması ve onunla çalışan yapay zekâ asistanları.",
    problem: "Farklı kanallardan gelen bildirimlerin tek akışta toplanması, ekibin de müşterinin geçmişini görerek hızlı ve tutarlı yanıt vermesi gerekiyordu.",
    features: [
      "Şikâyet, talep, öneri, memnuniyet ve bilgi alma kayıtları ilgili birime atanır ve adım adım izlenir.",
      "Müşterinin bütün bildirimleri, notları ve geçmişi tek ekranda görülür.",
      "Alımı duran müşteriler için arama, sebep ve not kayıtları tutulur.",
      "Bekleyen kayıtlar için otomatik hatırlatma gider, yöneticilere her hafta karşılaştırmalı PDF rapor ulaşır.",
      "Sohbet asistanı kayıtları günlük dille sorgular ve özetler, kullanıcının yetkisi dışına çıkmaz.",
      "Türkçe sesli asistan ve telefon santrali yazılımı geliştirme aşamasında.",
    ],
    highlight: "Yapay zekâ işi tek başına kapatmaz. Sesli asistanın hazırladığı kaydı bir çalışan kontrol edip onaylar.",
    decisions: [
      {
        title: "Tek ekranda bağlam",
        text: "Bildirimi açan kişi müşteri geçmişini, süreç adımlarını ve notları sayfa değiştirmeden görür.",
      },
      {
        title: "Süreci görünür kılmak",
        text: "Bir kaydın nerede beklediği zaman çizelgesinden ve durum etiketinden hemen anlaşılır.",
      },
      {
        title: "Az tıklama, hızlı kayıt",
        text: "Görüşme sırasında doldurulan form kısa tutuldu, tanımlar listeden seçilir.",
      },
    ],
    flow: ["Kayıt", "Atama", "İnceleme", "Çözüm", "Kapanış"],
    role: "Süreçleri ekiple çıkardım, ekranları ve veri modelini tasarladım. Eski PL/SQL sistemini Python ile yeniden yazıp canlıya aldım ve destekliyorum. Sesli asistanı ve santral yazılımını geliştiriyorum.",
    tech: ["Python", "REST API", "Oracle", "LLM ve araç entegrasyonu", "Gerçek zamanlı ses"],
  },
  {
    slug: "ic-denetim",
    title: "İç denetim",
    tags: ["web", "ai"],
    solution: "Saha bölgelerinin iç denetimini planlamadan rapora kadar tek yerde yöneten web uygulaması. Denetim asistanı, sonuçlarla ilgili soruları günlük dille yanıtlar.",
    problem: "Eski intranet uygulamasının yerine, denetimin bütün adımlarını izlenebilir ve yetki kontrollü tutan modern bir uygulama gerekiyordu.",
    features: [
      "Yıllık ve dönemlik denetim takvimi hazırlanır. Yapay zekânın plan önerisi tek adımda uygulanır ya da geri alınır.",
      "Denetçi kriterleri puanlar, not yazar, dosya ve fotoğrafla kanıt ekler. Bölüm puanları ağırlıklı hesaplanır.",
      "Referans veriler raporlardan bölge bazında çekilir.",
      "Bölge, bulgulara açıklama ve termin tarihiyle yanıt verir.",
      "Onaylanan denetim kilitlenir, Word raporu tek tıkla hazırlanır.",
      "Bölge karşılaştırma ve plan gerçekleşme raporları alınır.",
    ],
    highlight: "Denetim asistanı yalnızca kullanıcının yetkili olduğu bölgelerin verisini okur, kayıtları değiştiremez. Yanıtını PDF rapor ya da sesli olarak da verebilir.",
    decisions: [
      {
        title: "Tek ekranda iş",
        text: "Kriter, puan, not ve kanıt aynı satırda durur; denetçi sayfa değiştirmeden ilerler.",
      },
      {
        title: "Alışkanlığı koruyan geçiş",
        text: "Eski iş akışı korundu ve iki sürüm yan yana kullanılabildi. Böylece geçiş kademeli oldu.",
      },
      {
        title: "Role göre arayüz",
        text: "Denetçi, bölge ve yönetici yalnızca kendi adımını görür. Kaydın durumu her ekranda renk ve metinle birlikte yazar.",
      },
    ],
    flow: ["Plan", "Denetim", "Bölge yanıtı", "Onay", "Kilit ve rapor"],
    role: "Uygulamanın tek geliştiricisiyim. Eski PL/SQL sürümünü Python'a taşıdım; mimariyi, veri katmanını, arayüzü ve asistanı tasarlayıp geliştirdim, canlıya aldım.",
    tech: ["Python", "FastAPI", "Oracle", "JavaScript", "LLM ve MCP", "Docker"],
  },
  {
    slug: "musteri-portali",
    title: "Müşteri portalı",
    tags: ["web", "mobile"],
    solution: "Bayi ve market müşterilerinin sipariş verdiği, hesabını izlediği, ödeme yaptığı ve sadakat puanlarını takip ettiği web portalı ile Android ve iOS uygulaması.",
    problem: "Müşterilerin sipariş ve hesap işlemlerini telefonla aramadan, bilgisayardan ya da telefondan yapabilmesi gerekiyordu.",
    features: [
      "Sipariş, teslimat günlerine göre haftalık takvimde hazırlanır, onaylanır ya da iptal edilir.",
      "Güncel bakiye, hesap hareketleri ve faturalar görülür.",
      "Kartla ödeme yapılır, reddedilen ödemenin nedeni anlaşılır Türkçeyle gösterilir.",
      "Sipariş ve ödemelerden kazanılan sadakat puanları izlenir.",
      "Soğutucu dolap ve tamir talepleri uygulamadan açılır.",
      "Mobil uygulama, kritik düzeltmelerde kullanıcıyı güncellemeye yönlendirir.",
    ],
    highlight: "İki kanal, tek kural. Web portalı ve mobil uygulama aynı sunucu servislerini kullanır; sipariş kuralları iki tarafta da aynı çalışır.",
    decisions: [
      {
        title: "Kural sunucuda",
        text: "Bir sipariş kuralı, uygulama güncellenmeden düzeltilebilir ve iki kanalda birlikte değişir.",
      },
      {
        title: "Tek elle, hızlı kullanım",
        text: "Büyük dokunma alanları, kolay adet seçimi ve kısa akışlar.",
      },
      {
        title: "Durum her zaman görünür",
        text: "Kaydedilmedi, gönderiliyor, onaylandı ya da reddedildi: kullanıcı işleminin nerede olduğunu bilir.",
      },
    ],
    flow: ["Sipariş", "Onay", "Ödeme", "Puan"],
    role: "Web sayfalarını, mobil uygulamayı, sunucu servislerini ve ödeme entegrasyonunu geliştirdim. App Store ve Google Play yayınlarını, sürüm yönetimini ve canlı desteği yürütüyorum.",
    tech: ["Flutter", "Dart", "Oracle PL/SQL", "HTML, CSS, JavaScript"],
  },
  {
    slug: "kalite-yonetimi",
    title: "Kalite yönetimi",
    tags: ["web", "ai"],
    solution: "Uygunsuz ürünleri, düzeltici ve önleyici faaliyetleri ve kalite belgelerini tek yerden yöneten web uygulaması.",
    problem: "Kalite süreçleri kâğıt formlarla ve e-postalarla yürüyordu. Her kaydın izlenebilir olması ve denetimde kanıt olarak hazır bulunması gerekiyordu.",
    features: [
      "Uygunsuz ürün kaydedilir ve stoğu bloke edilir. Yetkili kişi şartlı kabul, yeniden işleme, imha ya da iade kararı verir.",
      "Kök neden analizi, aksiyon planı ve sorumlular düzeltici ve önleyici faaliyet (DÖF) kaydında toplanır, kapanışta etkinliği kontrol edilir.",
      "Prosedür, talimat ve formların güncel revizyonu takip edilir.",
      "Herkes kendi bekleyen işlerini görür, geciken işler öne çıkar.",
      "Yapay zekâ asistanı, kayıtları ve kalite dokümanlarını günlük dille sorgulamaya yardım eder.",
    ],
    highlight: "Denetime hazır kayıt. Her kayıt, doğru doküman kodu, revizyon ve onay alanıyla tek tıkla PDF forma dönüşür.",
    decisions: [
      {
        title: "Süreç önce gelir",
        text: "Ekranları kalite prosedüründeki adımların sırasıyla kurdum. Kullanıcı hangi adımda olduğunu her an görür.",
      },
      {
        title: "Bir kez yaz, her yerde kullan",
        text: "Üretim ve stok bilgisi diğer sistemlerden gelir, form ve raporlar aynı kayıttan üretilir.",
      },
      {
        title: "Öğrenmesi kolay",
        text: "Ekran içi tanıtım videoları ve görüş bildirme düğmesi, yeni kullanıcının alışmasını hızlandırır.",
      },
    ],
    flow: ["Tespit", "Blokaj", "Değerlendirme", "Karar", "DÖF", "Kapanış"],
    role: "Süreç analizini, arayüz tasarımını, geliştirmeyi ve canlıya almayı üstlendim. Uygulamayı kullanıcı geri bildirimleriyle geliştirmeyi sürdürüyorum.",
    tech: ["Python", "FastAPI", "REST API", "Oracle", "JavaScript", "LLM"],
  },
  {
    slug: "bakim-yonetimi",
    title: "Bakım yönetimi",
    tags: ["web"],
    solution: "Üretim tesisinin arıza, planlı bakım ve saha kontrollerini tek yerde toplayan web uygulaması. Operatör arızayı sahadan bildirir, yönetici fabrikanın durumunu tek ekrandan görür.",
    problem: "Bakım ekiplerinin yıllardır kullandığı PL/SQL tabanlı sistemin, alışkanlıkları bozmadan ve işi durdurmadan yenilenmesi gerekiyordu.",
    features: [
      "Arıza sahadan bildirilir, ekibe atanır ve kapanana kadar izlenir. Kısa duruşlar da kaydedilir.",
      "Planlı bakım ve periyodik kontroller takvim, form ve onayla yürür.",
      "Ekipmanlar fabrika haritasında konumlarıyla görünür, dokümanları haritadan açılır.",
      "Acil stop ve emniyet noktalarının düzenli kontrolü takip edilir.",
      "İyileştirme projeleri, vardiya raporları, uyarı e-postaları ve otomatik raporlar aynı uygulamadadır.",
    ],
    highlight: "Ekran ekran geçiş. Eski ve yeni sistem bir süre yan yana çalıştı; eski bağlantılar yeni ekranlara yönlendiği için kullanıcılar adres değiştirmedi.",
    decisions: [
      {
        title: "Önce tasarım, sonra kod",
        text: "Her ekranda önce mevcut kullanımı inceledim ve tasarımı kullanıcılarla konuştum. Kodu onaydan sonra yazdım.",
      },
      {
        title: "Alışkanlıklara saygı",
        text: "Akışlar ve terimler eski sistemle uyumlu kaldı, yeniden öğrenme yükü azaldı.",
      },
      {
        title: "Sonucu karşılaştırarak geçiş",
        text: "Otomatik raporları Python'a taşırken çıktıları eskisiyle birebir karşılaştırdım.",
      },
      {
        title: "Sahaya uygun arayüz",
        text: "Büyük dokunma alanları, renkle anlatılan durumlar ve role göre sadeleşen menüler.",
      },
    ],
    flow: ["Bildirim", "Atama", "Müdahale", "Kapanış"],
    role: "Uygulamanın tek geliştiricisiyim. Mimariyi, veri katmanını, iş kurallarını, arayüzü ve canlıya alma sürecini üstlendim.",
    tech: ["Python", "FastAPI", "Oracle", "PL/SQL", "Docker"],
  },
  {
    slug: "ise-alim",
    title: "İşe alım",
    tags: ["web"],
    solution: "Pozisyonun açılmasından adayın işe başlamasına kadar bütün işe alım sürecini yöneten web uygulaması. İnsan kaynakları ve yöneticiler aynı süreç üzerinde birlikte çalışır.",
    problem: "E-posta ve tablolarla yürüyen dağınık takibin yerine, her adımı kayıt altına alan ve kimin neyi görebileceğini belirleyen tek bir akış gerekiyordu.",
    features: [
      "Pozisyon, ilan ve aday bilgileri ile mülakatlar tek yerde tutulur.",
      "Mülakat planlandığında görüşmeyi yapacak yöneticiye otomatik e-posta gider.",
      "Yol gösteren sorular, yöneticinin açıklayıcı bir değerlendirme yazmasına yardım eder.",
      "Referans kontrolü ve İK onayı tamamlanınca işe giriş adımı açılır, ilgili birimlerde süreç otomatik başlar.",
      "Ofis ve saha işe alımları için iki ayrı akış vardır.",
    ],
    highlight: "Kural arayüzün içinde. Bir adım tamamlanmadan sonraki açılmaz, ekran da nedenini söyler.",
    decisions: [
      {
        title: "Sıradaki adım her zaman görünür",
        text: "Her kullanıcı kendisini bekleyen işi işaretli görür.",
      },
      {
        title: "Yetkiye göre ekran",
        text: "Aynı sayfa İK uzmanına, yöneticiye ve bölge kullanıcısına farklı alanlar gösterir.",
      },
      {
        title: "Alışkanlığı bozmadan geçiş",
        text: "Eski sürümün akışını ve terimlerini koruyarak uygulamayı yeni mimariye taşıdım.",
      },
    ],
    flow: ["İlan", "Aday", "Mülakat", "Referans", "İK onayı", "İşe giriş"],
    role: "Uygulamanın tek geliştiricisiyim. Süreci İK ekibiyle adım adım çıkardım, ekranları tasarladım, ilk intranet sürümünü Python'a taşıdım ve canlıya aldım.",
    tech: ["Python", "FastAPI", "REST API", "Oracle", "JavaScript", "Docker"],
  },
  {
    slug: "yardim-masasi-ve-envanter",
    title: "Yardım masası ve envanter",
    tags: ["web", "mobile"],
    solution:
      "Çalışanların teknik taleplerini, cihaz envanterini ve yazılım lisanslarını yöneten web uygulaması ile zimmet işlemlerini yerinde tamamlayan mobil uygulama.",
    problem:
      "Teknik taleplerin telefon ve mesajlar arasında kaybolmaması, ekibin iş yükünü ve hangi cihazın kimde olduğunu görebilmesi gerekiyordu.",
    features: [
      "Talep açma, atama, soru-cevap, dosya ekleme, kapatma ve raporlama.",
      "Cihaz envanteri ve yazılım lisansı takibi.",
      "Telefon kamerasıyla barkod okutarak cihaz teslimi ve iadesi.",
    ],
    highlight:
      "Çalışana, destek ekibine ve yöneticiye göre değişen ekranlar. Envanter süreci web'de başlar, sahada mobil uygulamayla tamamlanır.",
    flow: ["Talep", "Atama", "Soru-cevap", "Kapatma"],
    role: "Web uygulamasını sıfırdan tasarlayıp geliştirdim. Mobil uygulamanın 2026'da yenilenen sürümünü hazırladım.",
  },
  {
    slug: "depo-uygulamasi",
    title: "Depo uygulaması",
    tags: ["mobile"],
    solution: "Depo ekibinin sayım, yükleme ve iade kayıtlarını telefona taşıyan barkodlu mobil uygulama.",
    problem: "Depo ekibinin kayıtlarını kâğıda yazmadan, işin başında tutabilmesi gerekiyordu.",
    features: [
      "Stok sayımı barkod okutularak yapılır.",
      "Araç yükleme, iade ve kamyon boşaltma işlemleri kaydedilir.",
      "Palet ve fire kayıtları tutulur.",
    ],
    highlight: "Uygulama deponun içinde kullanılır, kayıtlar cihazda da saklanabilir.",
    role: "Uygulamanın geliştirmesini 2026'dan beri yürütüyorum.",
    tech: ["Flutter", "Dart"],
  },
];

// Slugs are shared, so links work in both languages.
const translationsEn: Record<string, Omit<Project, "slug" | "tags">> = {
  "uretim-takibi-ve-izlenebilirlik": {
    title: "Production tracking and traceability",
    solution: "A web application that brings every stage of production together, from raw milk intake to the filled product. One search shows where a batch came from and where it went.",
    problem: "Records were kept on paper forms and in scattered spreadsheets. The team needed a system that is quick to fill in, catches errors early, and can be traced back.",
    features: [
      "Each product opens with its own production steps, and the operator sees only the current stage.",
      "Laboratory results are compared with product limits, and the decision to accept, conditionally accept, or reject is made in the same flow.",
      "The batch number is checked on entry, and the correct one is suggested if it is wrong.",
      "Ongoing production, waiting work, and warnings are followed on one dashboard.",
      "Missing and incorrect records are reported to the responsible team by email every morning.",
    ],
    highlight: "Batch tracing. A batch's production and laboratory records are linked, so its history can be followed from raw milk to the final product.",
    decisions: [
      {
        title: "Designed for the factory floor",
        text: "Users look at the screen briefly, standing up and wearing gloves. Buttons are large and only one task is open at a time.",
      },
      {
        title: "Errors are caught at entry",
        text: "The expected range is shown below the field, and impossible values trigger a warning before saving.",
      },
      {
        title: "Color only for status",
        text: "Green means done, yellow means waiting, and red means action is needed. Everything else stays neutral.",
      },
      {
        title: "Wording operators use",
        text: "Buttons say what they do: \"Start transfer\" instead of \"Save\".",
      },
    ],
    flow: ["Raw milk intake", "Pre-processing", "Production", "Filling"],
    role: "I handled product and interface design, development, and release. I keep improving the application with user feedback.",
    tech: ["Python (FastAPI, Flask)", "Oracle", "HTML, CSS, JavaScript"],
  },
  "musteri-iliskileri-ve-yapay-zeka": {
    title: "Customer relations and AI assistant",
    solution: "A web application that manages customer cases from phone, email, and web in one place, from first record to resolution, with AI assistants working alongside it.",
    problem: "Cases from different channels had to come together in one flow, and the team needed to see a customer's history to answer quickly and consistently.",
    features: [
      "Complaints, requests, suggestions, satisfaction records, and inquiries are assigned to the right department and followed step by step.",
      "All of a customer's cases, notes, and history are shown on one screen.",
      "For customers who have stopped buying, the team records calls, reasons, and notes.",
      "Automatic reminders are sent for waiting cases, and managers receive a comparative PDF report every week.",
      "The chat assistant queries and summarizes records in everyday language, within the user's permissions.",
      "A Turkish voice assistant and phone system software are in development.",
    ],
    highlight: "AI does not close the work on its own. An employee checks and approves the record the voice assistant prepares.",
    decisions: [
      {
        title: "Context on one screen",
        text: "Whoever opens a case sees the customer's history, the process steps, and the notes without changing pages.",
      },
      {
        title: "Making the process visible",
        text: "A timeline and status labels show at once where a case is waiting.",
      },
      {
        title: "Fewer clicks, faster records",
        text: "The form used during a call was kept short, and definitions are picked from lists.",
      },
    ],
    flow: ["Record", "Assignment", "Review", "Resolution", "Closing"],
    role: "I mapped the processes with the team and designed the screens and data model. I rewrote the old PL/SQL system in Python, released it, and support it. I am developing the voice assistant and the phone system software.",
    tech: ["Python", "REST API", "Oracle", "LLM with tool integration", "Real-time voice"],
  },
  "ic-denetim": {
    title: "Internal audit",
    solution: "A web application that manages internal audits of field regions in one place, from planning to report. An audit assistant answers questions about the results in everyday language.",
    problem: "The old intranet application had to be replaced with a modern one that keeps every audit step traceable and under access control.",
    features: [
      "Yearly and periodic audit calendars are prepared. The plan suggested by AI can be applied or undone in one step.",
      "Auditors score criteria, write notes, and attach files and photos as evidence. Section scores are weighted.",
      "Reference data is pulled from reports by region.",
      "Regions respond to findings with an explanation and a due date.",
      "Approved audits are locked, and the Word report is prepared with one click.",
      "Reports compare regions and show how much of the plan was completed.",
    ],
    highlight: "The audit assistant reads only the regions the user is allowed to see and cannot change records. It can also answer with a PDF report or by voice.",
    decisions: [
      {
        title: "The whole task on one screen",
        text: "Criterion, score, note, and evidence sit on the same row, so the auditor moves on without changing pages.",
      },
      {
        title: "A transition that respects habits",
        text: "The old workflow was kept and both versions could be used side by side, which made the move gradual.",
      },
      {
        title: "An interface for each role",
        text: "Auditors, regions, and managers see only their own step. The status of a record is shown in color and text on every screen.",
      },
    ],
    flow: ["Plan", "Audit", "Region's response", "Approval", "Lock and report"],
    role: "I am the only developer of the application. I moved the old PL/SQL version to Python; designed and built the architecture, data layer, interface, and assistant; and released it.",
    tech: ["Python", "FastAPI", "Oracle", "JavaScript", "LLM and MCP", "Docker"],
  },
  "bakim-yonetimi": {
    title: "Maintenance management",
    solution: "A web application that brings a production plant's faults, planned maintenance, and field checks together. Operators report faults on site, and managers see the state of the plant on one screen.",
    problem: "The PL/SQL system maintenance teams had used for years had to be renewed without breaking habits or stopping work.",
    features: [
      "Faults are reported on site, assigned to a team, and followed until closed. Short stops are recorded too.",
      "Planned maintenance and periodic checks run on calendars, forms, and approvals.",
      "Equipment is shown in its place on the plant map, with its documents.",
      "Regular checks of emergency stops and safety points are tracked.",
      "Improvement projects, shift reports, email alerts, and automatic reports are in the same application.",
    ],
    highlight: "A screen-by-screen transition. The old and new systems ran side by side for a while, and old links led to the new screens, so users did not have to change addresses.",
    decisions: [
      {
        title: "Design first, then code",
        text: "For every screen, I studied how it was used and discussed the design with users. I wrote the code after their approval.",
      },
      {
        title: "Respect for habits",
        text: "Flows and terms stayed in line with the old system, so there was less to relearn.",
      },
      {
        title: "Comparing results before switching",
        text: "When moving automatic reports to Python, I compared their output one to one with the old reports.",
      },
      {
        title: "An interface for the field",
        text: "Large touch areas, statuses shown in color, and menus that get simpler with the user's role.",
      },
    ],
    flow: ["Report", "Assignment", "Repair", "Closing"],
    role: "I am the only developer of the application. I was responsible for the architecture, data layer, business rules, interface, and release.",
    tech: ["Python", "FastAPI", "Oracle", "PL/SQL", "Docker"],
  },
  "musteri-portali": {
    title: "Customer portal",
    solution: "A web portal and an Android and iOS app where dealers and grocery stores place orders, follow their accounts, make payments, and track loyalty points.",
    problem: "Customers needed to handle orders and account transactions without calling, from a computer or a phone.",
    features: [
      "Orders are prepared, approved, or canceled on a weekly calendar based on delivery days.",
      "Current balance, account activity, and invoices are shown.",
      "Payments are made by card, and the reason for a declined payment is explained in plain language.",
      "Loyalty points earned from orders and payments are tracked.",
      "Cooler cabinet and repair requests are opened from the app.",
      "For critical fixes, the mobile app directs users to update.",
    ],
    highlight: "Two channels, one set of rules. The web portal and the mobile app use the same server services, so order rules work the same on both.",
    decisions: [
      {
        title: "Rules live on the server",
        text: "An order rule can be corrected without an app update and changes on both channels together.",
      },
      {
        title: "Quick, one-handed use",
        text: "Large touch areas, easy quantity selection, and short flows.",
      },
      {
        title: "Status is always visible",
        text: "Not saved, sending, approved, or declined: users know where their transaction stands.",
      },
    ],
    flow: ["Order", "Approval", "Payment", "Points"],
    role: "I developed the web pages, mobile app, server services, and payment integration. I manage App Store and Google Play releases, versions, and live support.",
    tech: ["Flutter", "Dart", "Oracle PL/SQL", "HTML, CSS, JavaScript"],
  },
  "kalite-yonetimi": {
    title: "Quality management",
    solution: "A web application that manages nonconforming products, corrective and preventive actions, and quality documents in one place.",
    problem: "Quality processes ran on paper forms and emails. Every record had to be traceable and ready as evidence in an audit.",
    features: [
      "A nonconforming product is recorded and its stock is blocked. An authorized person decides on conditional acceptance, rework, disposal, or return.",
      "Root cause analysis, action plans, and responsible people are kept in a corrective and preventive action (CAPA) record, and its effectiveness is checked at closing.",
      "The current revisions of procedures, instructions, and forms are tracked.",
      "Everyone sees their own open tasks, and overdue ones stand out.",
      "An AI assistant helps users query records and quality documents in everyday language.",
    ],
    highlight: "Audit-ready records. Each record becomes a PDF form in one click, with the right document code, revision, and approval section.",
    decisions: [
      {
        title: "Process comes first",
        text: "I built the screens in the order of the steps in the quality procedure. Users always see which step they are on.",
      },
      {
        title: "Write once, use everywhere",
        text: "Production and stock information comes from other systems, and forms and reports are produced from the same record.",
      },
      {
        title: "Easy to learn",
        text: "In-screen introduction videos and a feedback button help new users settle in faster.",
      },
    ],
    flow: ["Detection", "Blocking", "Evaluation", "Decision", "CAPA", "Closing"],
    role: "I handled process analysis, interface design, development, and release. I keep improving the application with user feedback.",
    tech: ["Python", "FastAPI", "REST API", "Oracle", "JavaScript", "LLM"],
  },
  "ise-alim": {
    title: "Recruitment",
    solution: "A web application that manages the whole recruitment process, from opening a position to the candidate's first day. Human resources and managers work together on the same process.",
    problem: "Scattered tracking by email and spreadsheets had to be replaced with a single flow that records every step and defines who can see what.",
    features: [
      "Positions, postings, candidates, and interviews are kept in one place.",
      "When an interview is planned, the manager who will hold it gets an automatic email.",
      "Guiding questions help managers write a meaningful evaluation.",
      "Once the reference check and HR approval are complete, the hiring step opens and the process starts automatically in the related departments.",
      "Office and field hiring have two separate flows.",
    ],
    highlight: "The rules are built into the interface. A step does not open until the previous one is complete, and the screen explains why.",
    decisions: [
      {
        title: "The next step is always visible",
        text: "Each user sees the work waiting for them marked.",
      },
      {
        title: "Screens based on permissions",
        text: "The same page shows different fields to HR specialists, managers, and regional users.",
      },
      {
        title: "A transition that respects habits",
        text: "I moved the application to a new architecture while keeping the flow and terms of the old version.",
      },
    ],
    flow: ["Posting", "Candidate", "Interview", "Reference", "HR approval", "Hiring"],
    role: "I am the only developer of the application. I mapped the process step by step with the HR team, designed the screens, moved the first intranet version to Python, and released it.",
    tech: ["Python", "FastAPI", "REST API", "Oracle", "JavaScript", "Docker"],
  },
  "depo-uygulamasi": {
    title: "Warehouse app",
    solution: "A barcode-based mobile app that brings the warehouse team's counting, loading, and return records to the phone.",
    problem: "The warehouse team needed to keep records on the spot instead of on paper.",
    features: [
      "Stock is counted by scanning barcodes.",
      "Vehicle loading, returns, and truck unloading are recorded.",
      "Pallet and waste records are kept.",
    ],
    highlight: "The app is used inside the warehouse, and records can also be stored on the device.",
    role: "I have been responsible for developing the app since 2026.",
    tech: ["Flutter", "Dart"],
  },
  "yardim-masasi-ve-envanter": {
    title: "Helpdesk and inventory",
    solution:
      "A web application that manages employees' technical requests, device inventory, and software licenses, with a mobile app that completes device handovers on site.",
    problem:
      "Technical requests must not get lost between calls and messages, and the team needed to see its workload and who has which device.",
    features: [
      "Opening, assigning, discussing, and closing requests, with file attachments and reporting.",
      "Device inventory and software license tracking.",
      "Device handover and return by scanning a barcode with the phone camera.",
    ],
    highlight:
      "Screens that change for employees, the support team, and managers. The inventory process starts on the web and is completed on site with the mobile app.",
    flow: ["Request", "Assignment", "Discussion", "Closing"],
    role: "I designed and developed the web application from scratch. I prepared the version of the mobile app renewed in 2026.",
  },
};

const projectsEn: Project[] = projectsTr.map((project) => ({ ...project, ...translationsEn[project.slug] }));

/** Work shown as short rows, without a page of its own. */
const otherWork: Record<Locale, { title: string; text: string }[]> = {
  tr: [
    { title: "Tedarikçi kalitesi", text: "Tedarikçi kalite süreçleri ve kontrol listeleri." },
    { title: "İş güvenliği ve sürekli iyileştirme", text: "İş izinleri, riskler ve iyileştirme çalışmaları; harita üzerinde görünüm." },
    { title: "Operasyonel destek", text: "Araç kontrolü, sadakat programı yönetimi, alacak ve yasal takip." },
    { title: "Yönetim panoları", text: "Kalite, şikâyet ve iş güvenliği göstergeleri." },
  ],
  en: [
    { title: "Supplier quality", text: "Supplier quality processes and checklists." },
    { title: "Occupational safety and continuous improvement", text: "Work permits, risks, and improvement work, with a map view." },
    { title: "Operational support", text: "Vehicle checks, loyalty program management, receivables, and legal follow-up." },
    { title: "Management dashboards", text: "Quality, complaint, and occupational safety indicators." },
  ],
};

export function getProjects(locale: Locale): Project[] {
  return locale === "tr" ? projectsTr : projectsEn;
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getOtherWork(locale: Locale) {
  return otherWork[locale];
}
