export const CEREZ_ANAHTARI = "cerez-tercihi";

export type CerezTercihi = "kabul" | "ret";

let acik: boolean | null = null;
const dinleyiciler = new Set<() => void>();

export type OnayDurumu = "sunucu" | "acik" | "kapali";

export function onayDurumu(): OnayDurumu {
    if (acik === null) {
        try {
            const kayit = window.localStorage.getItem(CEREZ_ANAHTARI);
            acik = kayit !== "kabul" && kayit !== "ret";
        } catch {
            acik = true;
        }
    }
    return acik ? "acik" : "kapali";
}

export const sunucuDurumu = (): OnayDurumu => "sunucu";

export function onayDinle(dinleyici: () => void) {
    dinleyiciler.add(dinleyici);
    return () => {
        dinleyiciler.delete(dinleyici);
    };
}

function durumuYaz(deger: boolean) {
    acik = deger;
    dinleyiciler.forEach((d) => d());
}

export const onayPenceresiniAc = () => durumuYaz(true);

function olcumCerezleriniSil() {
    const parcalar = window.location.hostname.split(".");
    const alanlar = ["", ...parcalar.slice(0, -1).map((_, i) => `; domain=.${parcalar.slice(i).join(".")}`)];
    for (const cerez of document.cookie.split(";")) {
        const ad = cerez.split("=")[0].trim();
        if (!/^_ga(_|$)/.test(ad)) continue;
        for (const alan of alanlar) document.cookie = `${ad}=; Max-Age=0; path=/${alan}`;
    }
}

export function onayKaydet(tercih: CerezTercihi) {
    try {
        window.localStorage.setItem(CEREZ_ANAHTARI, tercih);
    } catch {
        // Depolama kapalıysa tercih yalnız bu ziyarette geçerli olur.
    }
    const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
    gtag?.("consent", "update", { analytics_storage: tercih === "kabul" ? "granted" : "denied" });
    if (tercih === "ret") olcumCerezleriniSil();
    durumuYaz(false);
}
