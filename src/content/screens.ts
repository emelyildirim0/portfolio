import type { Locale } from "../lib/i18n.ts";

type Screen = { file: string; width: number; height: number; tr: string; en: string };

/** Illustrative screens with sample data, in display order. The first one opens the page. */
const screens: Record<string, Screen[]> = {
  "uretim-takibi-ve-izlenebilirlik": [
    { file: "uretim-panel", width: 2408, height: 916, tr: "Günün üretimleri, bekleyen numuneler ve saatlik dolum tek panelde.", en: "The day's production, waiting samples, and hourly filling on one dashboard." },
    { file: "uretim-form", width: 2408, height: 1450, tr: "Üretim formunda yalnızca o anki aşama açıktır.", en: "The production form opens only the current stage." },
  ],
  "musteri-iliskileri-ve-yapay-zeka": [
    { file: "musteri-genel", width: 2394, height: 767, tr: "Bildirimlerin türü ve durumu genel bakışta görünür.", en: "The overview shows the type and status of each case." },
    { file: "musteri-gecmis", width: 1159, height: 1226, tr: "Müşterinin geçmişi tek kartta toplanır.", en: "A customer's history is gathered on one card." },
  ],
  "ic-denetim": [
    { file: "denetim-form", width: 2394, height: 1375, tr: "Denetim formunda kriter, puan ve kanıt aynı satırdadır.", en: "Criterion, score, and evidence share a row on the audit form." },
    { file: "denetim-takvim", width: 1159, height: 1128, tr: "Yapay zekânın plan önerisi takvimde ayrı renkte durur.", en: "Plans suggested by AI have their own color on the calendar." },
    { file: "denetim-asistan", width: 1159, height: 1170, tr: "Asistan, dönemler arasındaki puan değişimini açıklar.", en: "The assistant explains score changes between periods." },
  ],
  "bakim-yonetimi": [
    { file: "bakim-pano", width: 2394, height: 1154, tr: "Açık arızalar, duruşlar ve haftalık bakım fabrika panosunda.", en: "Open faults, downtime, and weekly maintenance on the plant dashboard." },
    { file: "bakim-harita", width: 1378, height: 1666, tr: "Ekipmanların durumu fabrika haritasında görünür.", en: "The plant map shows the status of equipment." },
    { file: "bakim-bildirim", width: 851, height: 1650, tr: "Operatör arızayı sahada kısa bir formla bildirir.", en: "Operators report faults on site with a short form." },
  ],
  "ise-alim": [
    { file: "ise-alim-adaylar", width: 2394, height: 1277, tr: "Aday listesinde sıradaki adım ve sorumlusu görünür.", en: "The candidate list shows the next step and who is responsible." },
    { file: "ise-alim-mulakat", width: 2394, height: 1190, tr: "Mülakat formunda yol gösteren sorular yanda durur.", en: "Guiding questions stay beside the interview form." },
  ],
  "kalite-yonetimi": [
    { file: "kalite-kayit", width: 2394, height: 1232, tr: "Kayıt ekranında süreç adımı ve karar alanı bir arada.", en: "The record screen shows the process step and the decision area together." },
    { file: "kalite-pano", width: 2394, height: 2094, tr: "Açık kayıtlar, stok durumu ve kararlar panoda toplanır.", en: "The dashboard gathers open records, stock status, and decisions." },
    { file: "kalite-dof", width: 1336, height: 1565, tr: "Düzeltici ve önleyici faaliyette kök neden, aksiyonlar ve etkinlik kontrolü.", en: "Root cause, actions, and effectiveness check in a corrective and preventive action." },
    { file: "kalite-form", width: 972, height: 1742, tr: "Aynı kayıttan üretilen PDF form.", en: "The PDF form produced from the same record." },
  ],
  "musteri-portali": [
    { file: "portal-web", width: 2338, height: 1277, tr: "Web portalında haftalık sipariş, teslimat günlerine göre hazırlanır.", en: "On the web portal, weekly orders are prepared by delivery day." },
    { file: "portal-mobil", width: 2374, height: 1439, tr: "Mobil uygulamada sipariş, ödeme ve sadakat puanları.", en: "Orders, payments, and loyalty points in the mobile app." },
  ],
};

export function getScreens(locale: Locale, slug: string) {
  return (screens[slug] ?? []).map(({ file, width, height, [locale]: caption }) => ({
    src: `/projects/${file}.png`,
    width,
    height,
    caption,
  }));
}
