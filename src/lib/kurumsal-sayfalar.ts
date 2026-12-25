// ═══════════════════════════════════════════════════════════════════════════
// ⛔ KOPYA İÇERİK YASAĞI — GEÇİLMEZ KURAL
//
// Bu dosya ~255 canlı sayfa üretir (85+ domain × sayfa/domain).
// Buraya yazacağınız TEK BİR SABİT CÜMLE, o kadar sayfada birebir tekrarlanır.
//
//   ❌ cevap: "Her iki seçenek de sunulur."          → 85 domainde aynı
//   ❌ giris: `${bolge} bölgesinde hizmet veriyoruz.` → mad-lib, hâlâ kopya
//   ✅ varyantSec(site, `tuz-${slug}`, [4-6 YAPISAL OLARAK FARKLI varyant])
//   ✅ kur(site, "tuz", [5 açılış], [5 gövde], [5 kapanış])  ← yüksek hacimde
//
// Değişiklikten sonra ZORUNLU:  npm run kontrol:icerik   (eşik: örtüşme < %20)
// Tam kurallar: CLAUDE.md · docs/SEO-ICERIK-URETIMI.md
// ═══════════════════════════════════════════════════════════════════════════
import type { SiteIcerik } from "@/lib/siteler";
import type { AltSayfa } from "@/lib/alt-sayfalar";
import { cesitle, ilkBolge, varyantSec } from "@/lib/varyant";

export interface KurumsalSayfa extends AltSayfa {
    indexlenebilir: boolean;
}

// site.h1 kasıtlı olarak uzun/betimleyici (on-page H1 için doğru); ama title/description
// etiketine olduğu gibi eklenince SERP kesme sınırını (title ~60, description ~160 karakter)
// aşıyordu (85 domainin çoğunda). Kelime sınırında kısaltıp "…" ekleyerek sınıra çekiyoruz —
// metni uydurmuyoruz, yalnız kesiyoruz.
export function kelimeSiniriKisalt(metin: string, maxUzunluk: number): string {
    if (metin.length <= maxUzunluk) return metin;
    const kesim = metin.slice(0, maxUzunluk - 1);
    const sonBosluk = kesim.lastIndexOf(" ");
    const govde = sonBosluk > maxUzunluk * 0.5 ? kesim.slice(0, sonBosluk) : kesim;
    return `${govde.trimEnd()}…`;
}

function baslikUret(onEk: string, site: SiteIcerik, maxUzunluk = 60): string {
    const budget = Math.max(10, maxUzunluk - onEk.length);
    return `${onEk}${kelimeSiniriKisalt(site.h1, budget)}`;
}

export function kurumsalSayfalar(site: SiteIcerik): KurumsalSayfa[] {
    const bilgiSitesi = site.kategori === "egitim" || site.kategori === "rehber";
    const hizmet = bilgiSitesi ? "bilgi ve yönlendirme" : "ekipman kiralama";
    return [
        {
            slug: "hakkimizda",
            baslik: baslikUret("Hakkımızda | ", site),
            aciklama: kelimeSiniriKisalt(`${site.h1} hizmet kapsamı, sorumlu işletme, çalışma bölgesi ve teklif süreci hakkında şeffaf bilgiler.`, 160),
            h1: `${site.h1} Hakkında`,
            indexlenebilir: true,
            paragraflar: [
                `${site.h1}, ${site.bolge} için ${hizmet} ihtiyacını doğru ekibe ve doğrulanmış sürece bağlayan ${site.anaSite.ad} tarafından işletilen uzmanlık sitesidir.`,
                `Sitenin odağı ${site.uzmanlik} konusudur. Buradaki bilgiler genel bir katalog oluşturmak için değil; ziyaretçinin ihtiyacını tarif etmesine, doğru seçeneği karşılaştırmasına ve yazılı yanıt almasına yardımcı olmak için hazırlanır.`,
                `Stok, kapasite, teslimat, belge ve fiyat gibi değişken bilgiler kesinmiş gibi yayımlanmaz. Talep tarihi ve saha bilgileri alındıktan sonra güncel uygunluk kontrol edilir; taahhütler yalnız yazılı teklif ve sözleşmede kesinleşir.`,
            ],
            maddeler: [
                { baslik: "İşleten", metin: `${site.anaSite.ad}; iletişim ve talep değerlendirmesinden sorumludur.` },
                { baslik: "Hizmet alanı", metin: site.bolge },
                { baslik: "Uzmanlık", metin: site.uzmanlik },
                { baslik: "Şeffaflık", metin: cesitle(site, "kurums-1", "Bu site bağımsız bir şube veya farklı bir şirket izlenimi vermez; sorumlu işletmeyi açıkça gösterir.") },
            ],
        },
        {
            slug: "iletisim",
            baslik: baslikUret("İletişim | ", site),
            aciklama: kelimeSiniriKisalt(`${site.h1} için telefon ve e-posta bilgileri; hızlı ve doğru yanıt için iletilmesi gereken proje ayrıntıları.`, 160),
            h1: "İletişim ve Talep Hazırlığı",
            indexlenebilir: true,
            paragraflar: [
                `${site.bolge} kapsamındaki talebiniz için ${site.telefonGosterim} numaralı hattı arayabilir veya ${site.eposta} adresine yazabilirsiniz.`,
                bilgiSitesi
                    ? "Sorunuzu, görev veya eğitim bağlamını ve yanıt beklediğiniz tarihi yazın. Belgelendirme konusunda nihai yetkili kurumun güncel şartları ayrıca doğrulanmalıdır."
                    : "Hızlı makine eşlemesi için çalışma yüksekliği, yatay erişim, zemin, iç/dış mekân, iş adresi, başlangıç tarihi ve tahmini süreyi birlikte iletin.",
                "İletişim bilgileri yalnız talebi yanıtlamak ve hizmet sürecini yürütmek için kullanılır. İzin verilmeden pazarlama listesine eklenmez.",
            ],
            maddeler: [
                { baslik: "Telefon", metin: site.telefonGosterim },
                { baslik: "E-posta", metin: site.eposta },
                { baslik: "Yanıt kapsamı", metin: cesitle(site, "kurums-2", "Uygunluk, gerekli ek bilgiler ve sonraki adımlar yazılı biçimde bildirilir.") },
                { baslik: "Kesinleşme", metin: cesitle(site, "kurums-3", "Fiyat, tarih ve kapsam yalnız yazılı teklif veya teyitle kesinleşir.") },
            ],
        },
        {
            slug: "teklif-hazirligi",
            baslik: baslikUret("Teklif Hazırlama | ", site),
            aciklama: kelimeSiniriKisalt(`${site.h1} için ihtiyaçları eksiksiz tarif etme, seçenekleri karşılaştırma ve yazılı kapsam kontrolü rehberi.`, 160),
            h1: bilgiSitesi ? "Doğru Bilgi Talebi Nasıl Hazırlanır?" : "Doğru Kiralama Teklifi Nasıl Hazırlanır?",
            indexlenebilir: true,
            paragraflar: site.host === "plusplatform.com.tr" ? [
                "Teklif isterken önce ne yapacağınızı ve işin nasıl bir sahada yapılacağını anlatın. İş noktasını yerden ölçün. Makine doğrudan altına giremiyorsa aradaki engeli ve yatay mesafeyi de yazın.",
                "Saha girişinden çalışma noktasına kadar en dar kapıyı ve dönüşleri ölçün. Zemin türünü ve platforma binecek kişi, alet ve malzeme yükünü ekleyin. Kroki veya fotoğraf varsa ölçüleri üzerinde işaretleyin.",
                "Teklifte modelin, teslim ve toplama tarihlerinin, nakliyenin ve varsa operatörün ayrı yazıldığını kontrol edin. Kiralamayı uzatmanız veya iptal etmeniz gerekirse hangi koşulların geçerli olacağını sorun.",
            ] : [
                `Doğru yanıtın ilk koşulu ihtiyacın ölçülebilir biçimde tarif edilmesidir. ${site.uzmanlik} kapsamındaki taleplerde yalnız hizmet adını yazmak yeterli değildir.`,
                bilgiSitesi
                    ? "Kullanıcının rolü, mevcut belge veya deneyim düzeyi, uygulama alanı ve cevaplanması istenen soru belirtilmelidir. Mevzuat ve yetkilendirme şartları tarihe göre değişebildiği için kaynak tarihi kontrol edilmelidir."
                    : "Çalışma yüksekliği ile platform yüksekliğinin farklı olduğu, yatay erişim ve zemin taşıma kapasitesinin model seçimini değiştirdiği unutulmamalıdır. Fotoğraf ve ölçüler yanlış sevkiyat riskini azaltır.",
                "Gelen yanıtta kapsam dışı kalemleri, nakliye veya operatör seçeneğini, belge sorumluluğunu, iptal şartını ve geçerlilik süresini kontrol edin. Sözlü bilgi yerine yazılı teyit isteyin.",
            ],
            maddeler: [
                { baslik: "1. İş tanımı", metin: cesitle(site, "kurums-4", "Yapılacak işi, hedef noktayı ve erişim engellerini tek paragrafta açıklayın.") },
                { baslik: "2. Yer ve zaman", metin: `Adres, saha giriş saatleri, başlangıç tarihi ve tahmini süreyi ekleyin. Bölge: ${site.bolge}.` },
                { baslik: "3. Teknik koşullar", metin: bilgiSitesi ? "Kullanım senaryosu ve yetkinlik hedefini yazın." : "Yükseklik, yatay erişim, zemin, kapı ve koridor ölçülerini ekleyin." },
                { baslik: "4. Yazılı kontrol", metin: cesitle(site, "kurums-5", "Kapsam, sorumluluk, ücret ve tarih bilgilerini tek belgede doğrulayın.") },
            ],
        },
        {
            slug: "gizlilik-politikasi",
            baslik: `Gizlilik Politikası | ${site.h1}`,
            aciklama: `${site.host} ziyaretçi ve iletişim verilerinin hangi amaçlarla işlendiğine ilişkin gizlilik açıklaması.`,
            h1: "Gizlilik Politikası",
            indexlenebilir: false,
            paragraflar: [
                `${site.host} üzerinde iletişim kurduğunuzda paylaştığınız ad, telefon, e-posta ve talep ayrıntıları; talebinizi yanıtlamak, uygunluk değerlendirmek ve hizmet sürecini yürütmek amacıyla işlenebilir.`,
                varyantSec(site, "gizlilik-cerez", [
                    `${ilkBolge(site)} sayfalarımızın ne kadar okunduğunu Google Analytics ile ölçüyoruz. Bunun için gereken çerez, siz pencerede Kabul et demeden yazılmaz. Fikriniz değişirse sayfanın en altındaki Çerez tercihleri düğmesi pencereyi yeniden açar.`,
                    `Bu sitede tek ölçüm aracı Google Analytics'tir ve izninize bağlıdır. Reddettiğinizde ${site.host} aynı biçimde çalışır, varsa eski ölçüm çerezleri silinir. Seçim kaydı yalnız kendi tarayıcınızda durur.`,
                    `Çerez penceresi neden çıkıyor? Çünkü hangi ${ilkBolge(site)} içeriğinin işe yaradığını görmek istiyoruz, bunu da ancak onayınızla yapabiliriz. Kararınızı altbilginin hemen altından istediğiniz an çevirebilirsiniz; reklam çerezi hiç kullanılmaz.`,
                    `İki seçeneğiniz var: kabul ederseniz ziyaretiniz Google Analytics istatistiklerine eklenir, reddederseniz ${site.host} adına ölçüm çerezi oluşmaz. Her iki durumda da formlar, telefon ve WhatsApp bağlantıları eksiksiz kullanılabilir.`,
                    `Reklam ve yeniden pazarlama izni kapalıdır, değiştirilemez. Açılıp kapanabilen tek izin kullanım ölçümüdür: ${ilkBolge(site)} ziyaretçileri ilk girişte sorulan bu izni daha sonra Çerez tercihleri üzerinden geri alabilir.`,
                ]),
                `Verinizle ilgili erişim, düzeltme veya silme talebinizi ${site.eposta} adresine iletebilirsiniz. Yasal saklama yükümlülükleri ve devam eden sözleşme süreçleri kapsamındaki istisnalar ayrıca değerlendirilir.`,
            ],
        },
        {
            slug: "kullanim-kosullari",
            baslik: `Kullanım Koşulları | ${site.h1}`,
            aciklama: `${site.host} içeriklerinin kapsamı, güncellik sınırı ve yazılı teklif koşulları.`,
            h1: "Site Kullanım Koşulları",
            indexlenebilir: false,
            paragraflar: [
                `Bu sitedeki içerikler ${site.uzmanlik} konusunda ön bilgi sağlar. İçerik, saha keşfi, yetkili kurum görüşü, iş güvenliği planı veya imzalı sözleşmenin yerine geçmez.`,
                "Model, kapasite, stok, teslimat, mevzuat ve fiyat bilgileri zaman içinde değişebilir. Güncel bilgi talep anında yeniden doğrulanır; bağlayıcı kapsam yalnız yazılı teklif ve sözleşmede yer alır.",
                "İçeriklerin kaynak gösterilmeden topluca kopyalanması, yanıltıcı işletme beyanında kullanılması veya güvenlik uyarıları çıkarılarak yeniden yayımlanması kabul edilmez.",
            ],
        },
    ];
}

export function kurumsalSayfaBul(site: SiteIcerik, slug: string) {
    return kurumsalSayfalar(site).find((sayfa) => sayfa.slug === slug);
}
