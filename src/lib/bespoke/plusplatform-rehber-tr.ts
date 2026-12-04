export const yukseklikNotlari: Readonly<Record<number, string>> = {
    8: "Mağaza, atölye veya depo bakımında makinenin kapıdan geçip armatürün ya da rafın altına yerleşebildiğini kontrol edin.",
    10: "Fabrika tesisatı ve depo çatı altı işlerinde geçişi ölçün. Ekip ve aletlerin toplam yükünü modelin platform kapasitesiyle karşılaştırın.",
    12: "Sprinkler hattı veya yüksek depo rafı için en dar koridoru ve kuruluma ayrılan alanı ölçün. Tabla yükünü işe başlamadan önce doğrulayın.",
    14: "Çatı makası veya yüksek üretim tavanı için makinenin hedefin altına girebildiğini kontrol edin. İç ve dış kullanım koşullarını ayrıca karşılaştırın.",
    16: "Fabrika çatı altı ve cephe montajında, makinenin kurulum noktasıyla hedef arasındaki yatay mesafeyi de ölçün. Arada engel varsa eklemli bomu değerlendirin.",
    18: "Hangar, boru hattı veya cephe kaplamasında daha büyük bir sınıf önerilirse tesise girişini, kurulum alanını ve zemin yükünü kontrol edin.",
    20: "Yüksek raf veya çelik çatı işinde makinenin duracağı noktayı krokide gösterin. Gerekli çalışma yüksekliğiyle yatay erişimi aynı noktada doğrulayın.",
    26: "Yüksek cephe ve endüstriyel bakım işlerinde araç girişini ve makinenin çalışacağı zemini ayrı değerlendirin. Erişim diyagramını planlanan sepet yüküyle okuyun.",
    34: "Baca, silo veya büyük çelik yapıda önerilen üst sınıfın taşıma ölçülerini ve kurulum alanını işin erişim gereksinimiyle birlikte kontrol edin.",
    43: "Tersane, çimento tesisi ve yüksek cephede hedefe erişimi modelin yük bölgesiyle birlikte doğrulayın. Azami yük ve en uzun erişim aynı konumda olmayabilir.",
    58: "Türbin, köprü veya rafineri bakımında kesin model kodunu ve üretici diyagramını isteyin. Hedef konumda erişilebilen yüksekliği, yatay mesafeyi ve kapasiteyi birlikte kontrol edin.",
};

export const markaNotlari: Readonly<Record<string, string>> = {
    Dingli: "Dar iç geçişler için akülü makaslı sınıfları inceleyin. Yüksek erişim işinde kesin bom modelini ve kapasite diyagramını teklifte doğrulayın.",
    Sinoboom: "Doğrudan alttan yaklaşabiliyorsanız akülü makaslı modelleri karşılaştırın. Boru veya makine araya giriyorsa akülü eklemli modelin erişim diyagramına bakın.",
    Zoomlion: "Akülü makaslı modelleri seçerken raftan rafa geçişi ve o vardiyada platforma binecek toplam yükü ölçün. Benzer yükseklikte iki modelin tabla kapasitesi farklı olabilir.",
    Haulotte: "Dar koridorda dikey erişim için Star 10’u, açık sahada engelin ötesine erişim için HA26 RTJ PRO’yu inceleyin. Modeli zemin ve erişim ölçülerine göre seçin.",
    JLG: "1350SJP teleskopik bomu değerlendirirken işin yüksekliğini, makinenin duracağı mesafeyi ve sepet yükünü aynı erişim diyagramında kontrol edin.",
    Genie: "Z-45/25 RT, düz bir yaklaşımı olmayan dış saha işlerinde değerlendirilebilir. Engelin yüksekliğini ve makine için ayrılan kurulum alanını bildirin.",
    Manitou: "100 VJR dikey mast modelini iç mekân için değerlendirirken kapının net açıklığını, zeminin taşıma sınırını ve kule dönüşü için gereken boşluğu kontrol edin.",
};
