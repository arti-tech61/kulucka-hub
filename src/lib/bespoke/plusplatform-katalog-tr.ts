import type { SiteIcerik } from "../siteler";
import type { UrunKatalogOgesi } from "../urun-katalogu";

const aciklamalar: Readonly<Record<string, string>> = {
    "makasli-platform-8m-kiralama": "Mağaza, atölye veya depoda kısa süreli bakım yapıyorsanız 8 m akülü makaslı sınıfı inceleyin. Kapının net açıklığını ve makinenin kapalı yüksekliğini karşılaştırın.",
    "makasli-platform-10m-kiralama": "Depo raflarına, aydınlatmaya veya fabrika tavanına doğrudan alttan ulaşmak için 10 m akülü sınıfı değerlendirin. Son dönüşü raflar doluyken ölçün.",
    "makasli-platform-12m-kiralama": "Çelik yapı ve depo rafında ekiple birlikte alet veya malzeme taşıyacaksanız 12 m sınıfında tabla ölçüsüyle kapasiteyi birlikte kontrol edin. Güç seçeneğini çalışma ortamına göre belirleyin.",
    "makasli-platform-14m-arazi-tipi-kiralama": "Dış cephe veya çatı işi için sahaya engebeli bir yoldan girilecekse 14 m dizel 4×4 sınıfını inceleyin. Sürüş güzergâhını ve makinenin yükseleceği zemini ayrı kontrol edin.",
    "makasli-platform-18m-arazi-tipi-kiralama": "Yüksek depo veya fabrika hangarında 18 m sınıfını değerlendirirken sepetteki kişi, alet ve malzemeyi birlikte tartın. Katalogda kapasite 680 kg’a kadar listelenir. Kesin değer modele bağlıdır.",
    "eklemli-platform-16m-kiralama": "Dar bir sahada engelin gerisindeki cepheye erişmek için 16 m eklemli bomu inceleyin. Makinenin dönüş alanını ve hedefe kadar gereken yatay mesafeyi ölçün.",
    "eklemli-platform-20m-kiralama": "Çatının ya da cephenin önünde boru hattı varsa 20 m eklemli bomun erişim diyagramına bakın. Boru yüksekliğini ve işin borunun ne kadar gerisinde kaldığını ölçün.",
    "eklemli-platform-26m-kiralama": "Yüksek cephe veya sanayi bacası işinde 26 m sınıfı için makinenin durabileceği alanı baştan belirleyin. Erişim diyagramını planlanan sepet yüküyle birlikte okuyun.",
    "eklemli-platform-34m-kiralama": "Silo çevresi ve büyük çelik yapı bakımında 34 m eklemli sınıfı değerlendirilebilir. Krokiye tesisteki engelleri, kuruluma ayrılan alanı ve hedef yüksekliği ekleyin.",
    "eklemli-platform-43m-kiralama": "Hem yüksekliğe hem geniş bir engelin ötesine erişmeniz gerekiyorsa 43 m eklemli sınıfa bakın. Sepetin hedefe planlanan yükle ulaşabildiğini çalışma diyagramında doğrulayın.",
    "teleskopik-platform-16m-kiralama": "Açık şantiye veya depolama sahasında iş noktasına düz bir hat üzerinden erişilecekse 16 m teleskopik sınıfı inceleyin. Makinenin duracağı noktadan hedefe uzaklığı ölçün.",
    "teleskopik-platform-22m-kiralama": "Açık bir depolama sahasında bir kurulumdan birkaç noktaya ulaşmak istiyorsanız 22 m teleskopik bomu değerlendirin. En uzak noktayı erişim diyagramında işaretleyin.",
    "teleskopik-platform-28m-kiralama": "Yüksek bir hangarda veya ağır sanayi tesisinde makine işin uzağında duracaksa 28 m teleskopik sınıfa bakın. Çalışma yüksekliğini ve yatay mesafeyi birlikte bildirin.",
    "teleskopik-platform-43m-kiralama": "Yüksek silo, rafineri yapısı veya vinç rayı bakımında 43 m teleskopik sınıfı değerlendirilebilir. Modelin çalışma aralığını ve operatör koşullarını yazılı teklifte netleştirin.",
    "teleskopik-platform-58m-kiralama": "Çok yüksek bir endüstriyel yapıda 58 m sınıfı için iş noktasını ve makinenin duracağı yeri krokide gösterin. Bu konumda kullanılabilecek sepet yükünü ilgili modelin diyagramından doğrulayın.",
    "elektrikli-forklift-1-3-ton-kiralama": "Kapalı depo veya üretim salonunda palet taşımak için 1,5–3 ton elektrikli forklift sınıfını inceleyin. En ağır paleti, yük merkezini ve en üst rafı belirtin.",
    "dizel-forklift-3-5-ton-kiralama": "Açık sahada veya rampalı bir yükleme alanında 3–5 ton dizel forklift sınıfını değerlendirin. Rampanın eğimini, yük ağırlığını ve en yüksek kaldırma noktasını paylaşın.",
    "agir-hizmet-forklift-5-10-ton-kiralama": "Makine parçası, çelik eleman veya büyük palet taşınacaksa 5–10 ton sınıfında yükün boyutunu da hesaba katın. Ataşman ve yük merkezi seçilen modelin kapasitesini etkiler.",
    "orumcek-platform-13m-kiralama": "Dar kapıdan veya kısıtlı bir iç güzergâhtan geçmek için 13 m paletli örümcek platformu inceleyin. En dar geçidi ve ayakların kurulacağı yeri ayrı ölçün.",
    "orumcek-platform-18m-kiralama": "Atrium, cam tavan veya iç avlu bakımına erişmek için 18 m örümcek sınıfını değerlendirin. Tesis sorumlusuna ayakların zemine uygulayacağı yükü doğrulatın.",
    "orumcek-platform-23m-kiralama": "Teras, bahçe ve cephe işlerinde 23 m örümcek platformun ayaklarını açabileceğiniz yeri belirleyin. Yüzeyin durumu ile geçiş ve kurulum ölçülerini teklife ekleyin.",
    "orumcek-platform-30m-kiralama": "Yüksek atrium, kubbe veya restorasyon işlerinde 30 m örümcek sınıfı değerlendirilebilir. Tarihi yapının geçiş açıklığını ve ayak yüklerine uygun kurulum alanını kontrol edin.",
    "telehandler-7m-kiralama": "Dar bir şantiyede palet veya malzeme taşımak için 7 m teleskopik yükleyici sınıfına bakın. Yükü bırakacağınız yüksekliği, ileri mesafeyi ve dönüş alanını ölçün.",
    "telehandler-14m-kiralama": "14 m teleskopik yükleyici için çatal, kova veya başka bir uyumlu ataşmana ihtiyacınız olup olmadığını yazın. Yükü bırakacağınız noktadaki kapasiteyi o ataşmana ait tabloda kontrol edin.",
    "telehandler-18m-kiralama": "Çatıya malzeme beslemek ya da ağır bir yükü yüksek konuma bırakmak için 18 m sınıfını değerlendirin. Yük merkezi, hedef yükseklik ve ileri erişimi aynı çalışma noktasında doğrulayın.",
};

export function katalogAciklamasi(site: SiteIcerik, urun: UrunKatalogOgesi): string {
    const ozelMetin = site.host === "plusplatform.com.tr" ? aciklamalar[urun.slug] : undefined;
    return ozelMetin ?? urun.aciklamaSablonu(site);
}
