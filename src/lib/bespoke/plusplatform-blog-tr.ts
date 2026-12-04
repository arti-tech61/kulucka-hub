import type { BlogYazisi } from "../blog";

const yazilar: Record<string, [giris: string, kontrol: string]> = {
    "dogru-platform-sinifi-secimi": [
        "Önce makinenin durabileceği yeri işaretleyin. Çalışma noktası tam üstündeyse makaslı platforma, arada bir engel varsa eklemli boma, açık bir mesafeyi aşmanız gerekiyorsa teleskopik boma bakın.",
        "Krokiye en dar geçidi, dönüş alanını ve sepete çıkacak kişi, alet ve malzeme yükünü ekleyin.",
    ],
    "eklemli-platform-kiralama-rehberi": [
        "Boru köprüsü veya parapet makineyle iş noktası arasında kalıyorsa, aynı çalışma yüksekliğine sahip iki platform farklı sonuç verebilir. Eklemli bomun engelin ötesine ne kadar eriştiğini kontrol edin.",
        "Engelin üst kotunu, makinenin duracağı yeri ve engelin gerisindeki çalışma noktasını aynı krokide gösterin.",
    ],
    "elektrikli-mi-dizel-mi-model-secimi": [
        "Kapalı depoda havalandırma ve geçiş ölçüleri, açık sahada ise zemin ve çekiş ihtiyacı güç seçimini değiştirir. İşin nerede yapılacağını ve makinenin vardiya arasında nerede bekleyeceğini düşünün.",
        "Elektrikli model için şarj yerini ve beslemeyi, dış saha işi için üreticinin izin verdiği zemin ve ortam koşullarını doğrulayın.",
    ],
    "eskisehir-acil-platform-kiralama": [
        "Arıza nedeniyle aynı gün platform gerekiyorsa ilk aramada adresi ve makinenin en geç ne zaman sahada olması gerektiğini verin. Teslimat, uygun makineye ve nakliye aracının müsaitliğine bağlıdır.",
        "Çalışma yüksekliğini, makinenin duracağı yeri, giriş açıklığını ve teslim alacak kişinin numarasını tek mesajda gönderin.",
    ],
    "eskisehir-akulu-platform-kiralama": [
        "Akülü platform kapalı üretim veya depo işinde değerlendirilebilir. Önce makinenin kapı ve koridorlardan geçip geçemeyeceğini, sonra vardiya boyunca ne kadar hareket edeceğini kontrol edin.",
        "Şarj yerini ve kullanılabilir şarj süresini belirleyin. Açık saha işi varsa modelin dış kullanım koşullarını ayrıca inceleyin.",
    ],
    "eskisehir-cati-cephe-platform-kiralama": [
        "Cephede birkaç cam ya da tabela noktasına çıkmakla tüm yüzeyde günlerce çalışmak farklı erişim planı gerektirir. Önce iş noktalarını ve makinenin durabileceği yerleri belirleyin.",
        "Saçak veya giriş sundurması varsa konumunu ölçün. Yaya geçişini, zemin yükünü ve saha ekibinin çalışma sınırlarını planlamaya ekleyin.",
    ],
    "eskisehir-depo-raf-platform-kiralama": [
        "Raf koridorunu paletler yerindeyken ölçün. Kâğıt üzerindeki koridor genişliğini raf dışına taşan yük veya bir kolon daraltabilir.",
        "Geçişi, son dönüşü ve makinenin işin altında durabileceği alanı ölçün. Sepetin aletler ve ekip için yeterli olup olmadığını da kontrol edin.",
    ],
    "eskisehir-eklemli-platform-kiralama": [
        "Bir tesis hattı veya çatı kenarı yolunuzu kapatıyorsa önce engeli çizin. Eklemli bomun sepeti o engelin üzerinden hangi konumda geçirebildiğini çalışma diyagramından okuyun.",
        "Krokiye engel yüksekliğini ve makinenin dönüş merkezinden hedefe uzaklığı ekleyin. Planlanan yükle bu noktaya erişilebildiğini doğrulayın.",
    ],
    "eskisehir-fabrika-bakim-platform-kiralama": [
        "Fabrika bakımında platformun üretimi nasıl etkileyeceğini modelden önce konuşun. Havalandırma, aydınlatma veya çatı işi için makinenin hangi saatlerde hatta yaklaşabileceğini belirleyin.",
        "Üretim ekibiyle giriş saatini, güvenli çalışma alanını, geçiş ölçülerini ve bakım sırasında makinenin kalacağı yeri kararlaştırın.",
    ],
    "eskisehir-forklift-kiralama": [
        "Forklifti en ağır paleti bırakacağınız konuma göre seçin. Aynı yükün zeminde taşınması ve üst rafa yerleştirilmesi farklı kapasite kontrolü gerektirir.",
        "Palet boyutunu, yük merkezini, raf yüksekliğini ve zemin türünü bildirin. Kullanılacak ataşmanı da teklifin içinde belirtin.",
    ],
    "eskisehir-makasli-platform-kiralama": [
        "Makaslı platform, makineyi işin hemen altına alabiliyorsanız iyi bir başlangıçtır. Modeli seçmeden önce çalışacağınız noktayı ve tesise giriş yolunu ölçün.",
        "Çalışma yüksekliğiyle platform döşemesi yüksekliğini katalogda ayrı okuyun. Kapıyı ve dönüşleri makinenin kapalı ölçüleriyle karşılaştırın.",
    ],
    "eskisehir-operatorlu-platform-kiralama": [
        "Bir defalık bakım için operatör dahil teklif isteyebilirsiniz. Düzenli işlerde ise kendi ekibinizle çalışma ve operatörlü kiralama seçeneklerini aynı saat ve iş kapsamı üzerinden karşılaştırın.",
        "Operatörün saatlerini, bekleme bedelini, giriş eğitimini ve sahada gereken belgeleri sevkiyattan önce yazılı netleştirin.",
    ],
    "eskisehir-osb-platform-kiralama": [
        "Eskişehir OSB’de makine seçimi kadar giriş saatleri, üretim planı ve tesis belgeleri de önemlidir. Bakım ekibinin hangi hatta ve hangi vardiyada çalışacağını en başta yazın.",
        "Tesisin istediği kontrol ve operatör belgelerini, araç kapısını, boşaltma saatini ve sahada aracı karşılayacak kişiyi belirleyin.",
    ],
    "eskisehir-platform-kiralama-fiyatlari": [
        "Aynı çalışma yüksekliği için gelen iki teklif farklı makineleri veya farklı hizmetleri kapsayabilir. Önce iki satıcıya da aynı saha ölçülerini ve kiralama tarihlerini verin.",
        "Kira, gidiş dönüş nakliye ve varsa operatör bedelini ayrı görün. Süre uzarsa toplamın ne olacağını sorun.",
    ],
    "eskisehir-teleskopik-platform-kiralama": [
        "Teleskopik bom açık bir mesafeyi aşmak gerektiğinde değerlendirilir. En yüksek modeli istemeden önce zeminde makinenin işe ne kadar yaklaşabildiğini ölçün.",
        "İş yüksekliğini ve yatay mesafeyi, planlanan sepet yüküyle birlikte modelin erişim diyagramında kontrol edin.",
    ],
    "eskisehir-uzun-sureli-platform-kiralama": [
        "Makine ardışık iş aşamalarında Eskişehir’de aynı sahada kalacaksa aylık teklifi kısa kiralamaları uzatma maliyetiyle karşılaştırın.",
        "Beklenen bitişi ve olası uzatmayı ayrı belirtin. Sahada bakım, arızada değişim ve toplama tarihinin sözleşmede nasıl ele alındığını sorun.",
    ],
    "eskisehir-yuksekte-calisma-guvenligi": [
        "Yüksekte çalışma planı, makine sahaya gelmeden hazırlanır. Sahada işi yöneten ekiple görevleri, belgeleri ve acil durumda kimin ne yapacağını önceden belirleyin.",
        "Teslim edilen makineyi kontrol raporuyla eşleştirin. Çalışma alanı, zemin ve kurtarma düzenini yetkili saha ekibiyle doğrulayın.",
    ],
    "forklift-kiralama-rehberi": [
        "Forklift teklifine paletin ağırlığıyla başlayın, sonra onu nereye bırakacağınızı tarif edin. Aynı tonaj sınıfındaki makinelerin belirli bir yükseklikte taşıyabileceği yük farklı olabilir.",
        "Tedarikçiye yük merkezini, raf yüksekliğini, ataşmanı ve koridor ölçülerini verin. Modeli teklif edilen konfigürasyonla birlikte doğrulayın.",
    ],
    "forklift-platform-birlikte-kiralama": [
        "Forklift malzemeyi indirip hazırlarken platform ekibi montaj noktasına çıkar. Bu iki iş aynı sahada yapılıyorsa teslimatı yükün geliş sırasına göre planlayın.",
        "İndirme ve hazırlama alanını platformun çalışma alanından ayırın. İki makinenin nakliye, operatör ve iade koşullarını ayrı isteyin.",
    ],
    "kiralama-maliyetini-etkileyen-faktorler": [
        "Kiralama bedelini yalnızca günlük ücretle karşılaştırmak yanıltabilir. Makine sınıfı, kiralama süresi, nakliye ve sahada gereken ek hizmetler birlikte faturalandırılır.",
        "Tüm satıcılara aynı yükseklik ve erişim bilgilerini gönderin. Gidiş dönüş nakliye ile uzatma ücretinin toplamda nerede göründüğünü kontrol edin.",
    ],
    "kiralama-oncesi-zemin-erisim-kontrolu": [
        "Makine gelmeden önce indirme noktasından işin yapılacağı yere kadar yürüyün. Dar bir kapı, düşük tavan veya kısa bir rampa, geniş bir çalışma alanına ulaşmayı engelleyebilir.",
        "En dar ve en alçak geçidi ölçün. Zeminin makineyi taşıyabileceğini ve kuruluma elverişli olduğunu saha sorumlusuyla doğrulayın.",
    ],
    "kisa-sureli-uzun-sureli-kiralama-karsilastirma": [
        "Tek bir arıza veya montaj işi için kısa kiralama yeterli olabilir. Aynı sahada birden fazla aşama varsa makineyi arada iade etmenin nakliye ve zaman maliyetini hesaplayın.",
        "Makinenin kullanılacağı günleri iş takvimine işaretleyin. Boş günler, yeniden sevkiyat ve uzatma koşulları dahil iki teklif isteyin.",
    ],
    "makasli-platform-kiralama-rehberi": [
        "Makaslı platform sepeti dikey yükseltir. Makineyi işin altına alabiliyorsanız hedef yüksekliği ölçüp sepet alanına ve taşınacak yüke bakın.",
        "Katalogdaki çalışma yüksekliği ile platform döşeme yüksekliğini ayrı teyit edin. Toplam yükle birlikte kapalı taşıma ölçülerini de paylaşın.",
    ],
    "manlift-kiralama": [
        "Manlift kiralarken önce sepetin hedefe nasıl ulaşacağını anlatın. Dikey çıkış, engel üzerinden geçiş ve açık mesafeye uzanma farklı makine sınıfları gerektirebilir.",
        "İlçe ve açık adresi, makinenin gireceği kapıyı, çalışma noktasını ve tarihleri bildirin. Uygun makineyi ve sevkiyat gününü yazılı teyit edin.",
    ],
    "manlift-kiralama-fiyatlarini-etkileyen-faktorler": [
        "Manlift fiyatındaki fark bazen makineden değil, nakliye, operatör veya süre koşullarından gelir. Tekliflerin aynı işe ve aynı günlere ait olduğundan emin olun.",
        "Modeli, nakliyeyi, operatör süresini ve gerekiyorsa kira uzatmasını ayrı fiyatlandırılmış olarak isteyin.",
    ],
    "manlift-kiralama-nasil-yapilir": [
        "Bir manlift talebini saha fotoğrafı ve birkaç ölçüyle başlatın. Çalışma yüksekliği, aradaki engel ve kapı geçişi belli olursa önerilen makineyi kontrol etmek kolaylaşır.",
        "Yazılı teklifte modeli, teslim ve toplama tarihini, indirme yerini, belge ve operatör koşullarını kontrol edin.",
    ],
    "operatorlu-operatorsuz-karar-rehberi": [
        "Ekibinizde uygun operatör yoksa kısa bir iş için operatör dahil teklif isteyebilirsiniz. Kendi operatörünüzle çalışacaksanız makineye ve sahaya uygunluğu planlamaya dahil edin.",
        "Sahada işi kimin yöneteceğini, çalışma saatlerini ve acil durum görevlerini sevkiyat tarihinden önce kararlaştırın.",
    ],
    "sektorde-sik-yapilan-makine-secim-hatalari": [
        "Yüksekliği tutan bir platform, dar dönüşü geçemiyorsa veya hedefe gereken açıda ulaşamıyorsa işi yapamaz. Makineyi katalogdaki tek bir azami değere göre seçmeyin.",
        "Yükseklik, yatay erişim ve sepet yükünü aynı çalışma noktasında kontrol edin. Taşıma güzergâhını da en dar noktadan ölçün.",
    ],
    "teklif-oncesi-sorulmasi-gereken-sorular": [
        "Bir teklifin sahada işe yaraması için hangi makinenin, hangi gün, nerede ve kimin sorumluluğunda çalışacağı belli olmalı.",
        "Kira süresi, uzatma, nakliye, operatör, belge ve arıza desteği koşullarını fiyatla birlikte yazılı alın.",
    ],
    "yukseklikte-calisma-guvenlik-kontrol-listesi": [
        "Teslimatta gelen makinenin planlanan model olduğunu doğrulayın. Ekip makinenin nerede duracağını, kimin kullanacağını ve çalışma alanının nasıl kontrol edileceğini bilmeli.",
        "Belgeleri makineyle eşleştirin. Üreticinin kullanım öncesi kontrollerini ve sahadaki acil durum düzenini işe başlamadan gözden geçirin.",
    ],
};

export function plusPlatformBlogMetni(yazi: BlogYazisi): BlogYazisi {
    const metin = yazilar[yazi.slug];
    if (!metin) return yazi;

    const [giris, kontrol] = metin;
    return {
        ...yazi,
        giris,
        bolumler: [...yazi.bolumler, { baslik: "Sahada veya teklifte kontrol edin", paragraflar: [kontrol] }],
    };
}
