// The releases page: every published installer, newest first, with a direct download link.
import { lang, locale, t } from "./i18n.js";
import { loadReleases, releasesPage } from "./release.js";

// What changed, in a few words, in each language. A release not listed here shows its notes
// from GitHub.
const NOTES_TR = {
  "0.9.10": ["Yeni uygulama simgesi.", "Tepsideki simge de yenilendi."],
  "0.9.9": [
    "Hayvanlar çok daha uzun süre uyanık: muz yiyor, kavga ediyor, ağaçta sallanıyor; uykuları kısa.",
    "Catail Convert ile birlikte: alan seçince araç çubuğunda Dönüştür, kuyruk panelinin en üstünde Dönüştür.",
    "Catail Convert'te dönüştürülenler tek tıkla kuyruğa girer; iki uygulama aynı kediyi ve dili kullanır.",
    "Ayarlarda hayvan seçimi artık ızgara: hayvanlar yana kaymadan alt alta diziliyor.",
    "Maymun ağacında ve ekranın köşesinde elinde fazladan dal olmadan sallanıyor.",
  ],
  "0.9.7": [
    "Yeni hayvanlar: kurbağa ve kapibara. Her hayvan kendi yerine saklanıyor: kurbağa nilüfer yaprağına, kapibara sıcak küvetine, maymun çalılığa.",
    "Hayvanlar gerçek gibi hareket ediyor: göz kırpıyor, nefes alıyor, yürürken adım atıyor.",
    "Birden fazla monitörde tek seçim çerçevesi: seçimi yandaki ekrana uzatıp tek görüntü olarak alabilirsin.",
    "Ayarlar kendiliğinden kaydediliyor; Genel sekmesi en üstte.",
    "Uygulama içinden güncelleme: onay sorup ilerleme çubuğuyla indiriyor ve yeniden açılıyor.",
    "Rozet büyütülünce tıklanamama sorunu ve görev çubuğundaki kedinin pencerelerin arkasında kalması düzeltildi.",
  ],
  "0.9.6": [
    "Yeni hayvan: maymun. Ağacından muz koparıp yiyor, dalında sallanıyor, yaprakların arasına saklanıyor.",
    "Ara sıra ekranın üst köşesine zıplayıp asılıyor; başka bir maymunla muz savaşına girişiyor.",
    "Ekran görüntüsünü uzun koluyla tutup kuyruğa çekiyor; imleçler maymun eli.",
  ],
  "0.9.5": [
    "Kedi patisini yalıyor, yıkanıyor, hamur yoğuruyor, esniyor; sevince mırlıyor.",
    "Görev çubuğunda fare ve lazer kovalıyor, başka kedilerle kavga ediyor ya da dost oluyor.",
  ],
  "0.9.4": [
    "Panel için liste düzeni ve ayarlardan rozet boyutu.",
    "Kedi uyurken burnundan baloncuk çıkıyor, kaydederken kutuyu bantlıyor.",
    "Kaplumbağa yenilendi: suya dalıyor, bekleyince üzülüyor, yumurtadan çıkıyor.",
  ],
  "0.9.3": [
    "Yeni hayvan: deniz kaplumbağası.",
    "Kendi kedini oluştur: tüy, karın ve göz rengini sen seç.",
    "Eklediğin metni taşıyabilir, rengini ve boyutunu değiştirebilirsin.",
  ],
  "0.9.2": ["Normal temada kendi rengini seçebilirsin.", "Geri al düğmesinin de artık kapatma (✕) düğmesi var."],
  "0.9.1": [
    "Rozetin yanında bir kedi oturuyor: kuyruk büyüdükçe tombullaşır, bir süre sonra uyur, imleci başıyla izler.",
    "Kuyruğa ekle düğmesinin kuyruğu kediden çıkıyor.",
    "Geri al'da kedi kutuya atlar, süre bitince kutuyu parçalar. Silinen kartı kedi iter.",
  ],
  "0.9.0": [
    "Kuyruğa dosya eklenebiliyor: PDF, Word ve diğerleri.",
    "Gezgin'de sağ tık → Kuyruğa ekle, ya da dosyayı rozete sürükleyip bırak.",
    "Kuyruktaki PDF'ler uygulamanın içinde önizlenebiliyor.",
    "Beş kedi teması ve kedisiz Normal tema, yenilenmiş ayar sayfaları.",
  ],
  "0.8.0": [
    "Kuyruktaki görselleri ve metinleri büyütüp düzenleyebilirsin.",
    "Win+Shift+S artık arada bir basışı kaçırmıyor.",
    "Kuyruğa eklerken kedi kuyruğu animasyonu, üst menüde bıyık ve kulaklar.",
  ],
  "0.7.1": ["16 dil.", "Çeviride hedef dili seçebilirsin.", "Kuyruk rozetinin yerini seçebilirsin.", "QR okumada düzeltmeler."],
  "0.6.0": ["Ekrandaki QR kodları okunuyor, alan adı kalın gösteriliyor."],
};

const NOTES_EN = {
  "0.9.10": ["A new app icon.", "The tray icon is new too."],
  "0.9.9": [
    "The animals stay awake much longer, eating bananas, fighting, swinging on the tree; their naps are short.",
    "Together with Catail Convert: Convert on the toolbar after you select an area, and at the top of the queue panel.",
    "Files converted in Catail Convert join the queue in one click; both apps wear the same cat and speak the same language.",
    "The animal picker in Settings is a grid now: animals line up in rows instead of scrolling sideways.",
    "The monkey swings on its tree and from the corner of the screen without an extra branch in its hands.",
  ],
  "0.9.7": [
    "New animals: the frog and the capybara. Each one hides in a place of its own: the frog on a lily pad, the capybara in its hot tub, the monkey in a bush.",
    "The animals move like the real thing: they blink, breathe and take steps as they walk.",
    "One selection across several monitors: stretch it onto the screen beside and take it as a single picture.",
    "Settings save themselves; the General tab is now at the top.",
    "Updating from inside the app: it asks first, downloads with a progress bar and opens again.",
    "Fixed: the badge couldn't be clicked when made bigger, and the taskbar cat played behind windows.",
  ],
  "0.9.6": [
    "A new animal: the monkey. It picks bananas off its tree, swings from a branch and hides in the leaves.",
    "Now and then it leaps up to the top corner of the screen and hangs there, or has a banana fight with another monkey.",
    "It grabs your screenshot with its long arm; the cursors are monkey hands.",
  ],
  "0.9.5": [
    "The cat licks its paw, washes, kneads and yawns, and purrs when you stroke it.",
    "Down on the taskbar it chases a mouse and a laser dot, and fights or makes friends with other cats.",
  ],
  "0.9.4": [
    "A list layout for the panel, and a badge size setting.",
    "A bubble grows from the sleeping cat's nose; it tapes the box shut when you save.",
    "The turtle is redrawn: it dives, gets sad when left alone, and hatches from an egg.",
  ],
  "0.9.3": [
    "A new animal: the sea turtle.",
    "Make your own cat: pick its fur, belly and eye colors.",
    "Text you add to a capture can be moved, recolored and resized.",
  ],
  "0.9.2": ["Pick your own color for the Plain theme.", "The Undo button has a close (✕) button now too."],
  "0.9.1": [
    "A cat sits beside the badge: it gets chubbier as the queue grows, dozes off after a while and follows the pointer with its head.",
    "The Add to queue button's tail comes out of the cat.",
    "On Undo the cat jumps into a box, and tears the box apart when time runs out. A cat pushes deleted cards away.",
  ],
  "0.9.0": [
    "Files can join the queue: PDF, Word and the rest.",
    "Right-click in Explorer → Add to queue, or drag the file onto the badge.",
    "PDFs in the queue can be previewed inside the app.",
    "Five cat themes and a cat-free Plain theme, redesigned settings pages.",
  ],
  "0.8.0": [
    "Images and text in the queue can be enlarged and edited.",
    "Win+Shift+S no longer misses a press now and then.",
    "A cat-tail animation when adding to the queue, whiskers and ears on the top bar.",
  ],
  "0.7.1": ["16 languages.", "Pick the target language for translation.", "Pick where the queue badge sits.", "QR reading fixes."],
  "0.6.0": ["QR codes on screen are read, with the domain shown in bold."],
};
// Catail Convert's notes, in the same way.
const CONVERT_NOTES_TR = {
  "0.1.2": ["Yeni uygulama simgesi.", "Kurulum dosyası artık imzalı; Catail Launcher kurmadan önce imzasını doğrular."],
  "0.1.1": [
    "Kuyruk uygulamasının adı her yerde Catail-SS.",
    "Catail-SS 0.9.8 ile birlikte: ekran görüntüsünü Dönüştür ile kedi kutusuna gönder, kuyruk panelinin üstünden tümünü Convert'e aktar.",
  ],
  "0.1.0": [
    "İlk sürüm (demo). Görsel, belge, veri ve arşiv dosyalarını buluta yüklemeden, bilgisayarında dönüştürür.",
    "PNG, JPG, WEBP, AVIF, ICO, SVG, BMP, TIFF; görselleri tek PDF'te birleştirme, PDF birleştirme ve bölme.",
    "JSON, CSV, YAML, TOML ve XML birbirine; Markdown'dan HTML ve PDF; ZIP ve TAR.GZ.",
    "Kedi kutusu (Alt+C), stüdyo penceresi ve panodan Ctrl+V. Ses ve video için FFmpeg yalnızca onaylarsan iner.",
    "Catail-SS ile birlikte: ekran görüntüsünü tek tıkla dönüştür, sonuçları kuyruğa ekle, kuyruğu buraya al.",
  ],
};
const CONVERT_NOTES_EN = {
  "0.1.2": ["A new app icon.", "The installer is signed now; Catail Launcher checks the signature before installing."],
  "0.1.1": [
    "The queue app is called Catail-SS everywhere.",
    "Together with Catail-SS 0.9.8: send a screenshot to the cat box with Convert, and the whole queue to Convert from the top of its panel.",
  ],
  "0.1.0": [
    "First release (demo). Converts images, documents, data and archives on your computer, without uploading them.",
    "PNG, JPG, WEBP, AVIF, ICO, SVG, BMP, TIFF; images into one PDF, merging and splitting PDFs.",
    "JSON, CSV, YAML, TOML and XML into each other; Markdown to HTML and PDF; ZIP and TAR.GZ.",
    "The cat box (Alt+C), the studio window and Ctrl+V from the clipboard. FFmpeg for audio and video downloads only if you agree.",
    "Together with Catail-SS: convert a screenshot in one click, add results to the queue, bring the queue in.",
  ],
};

// Catail PDF's notes.
const PDF_NOTES_TR = {
  "0.3.0": [
    "Sekmeler: her PDF kendi sekmesinde, kendi geri al geçmişiyle açılır. Ctrl+Tab ile geç, × ile kapat. Bir sekmeyi dışarı sürükle, kendi penceresinde açılsın; başka bir pencerenin üstüne bırakırsan oraya geçer.",
    "Yeni \"Şekiller\" aracı: dikdörtgen, kare, yuvarlak köşeli dikdörtgen, elips, daire, üçgen, yıldız, çizgi ve ok. Çizgi rengi, dolgu ve kalınlık seçilir; Shift oranı korur. PDF'e gerçek vektör olarak kaydedilir.",
    "Klasik menü çubuğu (Dosya, Düzen, Görünüm, Araçlar, Yardım), kısayollarıyla birlikte.",
    "Sayfalarda arama (Ctrl+F), sayfaya git (Ctrl+G), yazdırma (Ctrl+P), son açılan dosyalar, Farklı kaydet ve hazır yakınlaştırma oranları.",
  ],
  "0.2.0": [
    "PDF'in kendi yazısı artık seçilip kopyalanabiliyor.",
    "Yeni \"Yazıyı düzenle\" aracı: sayfadaki bir yazıya tıklayıp yerinde değiştir, seçtiğin yazıyı Delete ile sil. Boyutu ve rengi korunur.",
    "Değiştirilen ve silinen yazı kaydedilen PDF'ten de çıkarılır; çıkarılamadığı yerlerde (taranmış sayfa, bazı yazı tipleri) yalnızca üstü kapatılır ve kaydederken söylenir.",
  ],
  "0.1.1": ["Yeni uygulama simgesi."],
  "0.1.0": [
    "İlk sürüm. PDF'leri bilgisayarında düzenler; internete hiç bağlanmaz.",
    "Sayfaları sürükleyerek sırala, döndür, çoğalt, sil; boş sayfa ekle; PDF'leri ve görselleri birleştir, seçtiğin sayfaları ayrı kaydet.",
    "Sayfanın üstüne yazı, kalem, vurgulama, kutu, beyaz kutu, imza ve görsel.",
    "Asıl dosyaya dokunmaz: sonuç yeni bir PDF olarak kaydedilir. Catail-SS kuyruğuna tek tıkla eklenir.",
  ],
};
const PDF_NOTES_EN = {
  "0.3.0": [
    "Tabs: every PDF opens in its own tab with its own undo history. Switch with Ctrl+Tab, close with ×. Drag a tab out to give it a window of its own, or drop it on another window to move it there.",
    "New \"Shapes\" tool: rectangle, square, rounded rectangle, ellipse, circle, triangle, star, line and arrow, with a line colour, a fill and a width. Shift keeps the proportions. Saved into the PDF as real vectors.",
    "A classic menu bar (File, Edit, View, Tools, Help) with the keyboard shortcuts.",
    "Search the pages (Ctrl+F), go to a page (Ctrl+G), print (Ctrl+P), recent files, Save as and zoom presets.",
  ],
  "0.2.0": [
    "The PDF's own text can now be selected and copied.",
    "New \"Edit text\" tool: click text on the page to change it in place, or select some and press Delete. Its size and colour are kept.",
    "Changed and deleted text is also taken out of the saved PDF; where it can't be (scanned pages, some fonts) it is only covered, and saving tells you so.",
  ],
  "0.1.1": ["A new app icon."],
  "0.1.0": [
    "First release. Edits PDFs on your computer; it never goes online.",
    "Drag pages into order, rotate, duplicate and delete them; add blank pages; merge PDFs and pictures, save chosen pages apart.",
    "Text, pen, highlighter, boxes, white-out, signatures and pictures on the page.",
    "Your original stays untouched: the result is saved as a new PDF. One click adds it to Catail-SS's queue.",
  ],
};

/** Which product this page lists: <ol data-list data-product="convert">, Catail-SS otherwise. */
const PRODUCTS = {
  catail: { name: "Catail-SS", notes: { tr: NOTES_TR, en: NOTES_EN } },
  convert: { name: "Catail Convert", notes: { tr: CONVERT_NOTES_TR, en: CONVERT_NOTES_EN } },
  pdf: { name: "Catail PDF", notes: { tr: PDF_NOTES_TR, en: PDF_NOTES_EN } },
};
const PRODUCT = document.querySelector("[data-list]")?.dataset.product in PRODUCTS ? document.querySelector("[data-list]").dataset.product : "catail";
const PRODUCT_NAME = PRODUCTS[PRODUCT].name;
const NOTES = PRODUCTS[PRODUCT].notes[lang === "en" ? "en" : "tr"];

const numberFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" });

// Release notes written on GitHub are Markdown. Only lines and "- " lists are kept, as plain text,
// so nothing from the notes can turn into markup on this page.
function notesFrom(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^#+\s*|^[-*]\s+/, "").replace(/[`*_]/g, ""));
  return lines.length > 0 ? lines : null;
}

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

function card(release, newest) {
  const item = element("li", `relcard${newest ? " relcard--new" : ""}`);

  const head = element("div", "relcard__head");
  const title = element("h2", "relcard__title", `${PRODUCT_NAME} ${release.version}`);
  head.append(title);
  if (newest) head.append(element("span", "relcard__tag", t.newest));
  item.append(head);

  const facts = [];
  if (release.publishedAt) facts.push(dateFormat.format(new Date(release.publishedAt)));
  if (release.size) facts.push(`${numberFormat.format(release.size / 1024 / 1024)} MB`);
  facts.push(t.platform);
  item.append(element("p", "relcard__facts", facts.join(" · ")));

  const notes = NOTES[release.version] ?? notesFrom(release.notes);
  if (notes) {
    const list = element("ul", "relcard__notes");
    for (const note of notes) list.append(element("li", "", note));
    item.append(list);
  }

  const link = element("a", `ui-button ${newest ? "ui-button--primary" : "ui-button--secondary"} relcard__get`);
  link.href = release.url;
  link.append(element("span", "", newest ? t.download : t.downloadVersion(release.version)));
  item.append(link);
  return item;
}

async function main() {
  const status = document.querySelector("[data-status]");
  const list = document.querySelector("[data-list]");
  const { releases } = await loadReleases({ product: PRODUCT });
  if (releases.length === 0) {
    const [before, linkText, after] = t.releasesFailed;
    status.replaceChildren(
      before,
      Object.assign(element("a", "", linkText), { href: releasesPage(PRODUCT) }),
      after,
    );
    return;
  }
  status.textContent = t.releaseCount(releases.length);
  list.replaceChildren(...releases.map((release, index) => card(release, index === 0)));
}

void main();
