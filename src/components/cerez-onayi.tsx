"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { onayDinle, onayDurumu, onayKaydet, onayPenceresiniAc, sunucuDurumu } from "@/lib/cerez-onayi";

const dugme = "h-11 flex-1 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white hover:bg-slate-700";

export function CerezOnayi() {
    const durum = useSyncExternalStore(onayDinle, onayDurumu, sunucuDurumu);
    if (durum === "sunucu") return null;

    // Sayfanın sonuna eklenir; etiket hangi şablonun içinde çağrılırsa çağrılsın altbilginin altında durur.
    if (durum === "kapali") {
        return createPortal(
            <div className="bg-slate-900 py-2 text-center">
                <button type="button" onClick={onayPenceresiniAc} className="text-xs text-slate-300 underline">
                    Çerez tercihleri
                </button>
            </div>,
            document.body,
        );
    }

    return createPortal(
        // Mobilde alttaki arama/WhatsApp düğmelerini kapatmayacak kadar yukarıda durur.
        <section
            aria-label="Çerez tercihi"
            className="fixed inset-x-4 bottom-24 z-[60] rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 shadow-2xl sm:right-auto sm:max-w-sm lg:bottom-6 lg:left-6"
        >
            <p className="mb-3 text-sm leading-relaxed">
                Siteyi nasıl kullandığınızı ölçmek için Google Analytics çerezi kullanmak istiyoruz. Reddetseniz de site aynı şekilde çalışır.
            </p>
            <div className="flex gap-3">
                <button type="button" className={dugme} onClick={() => onayKaydet("ret")}>Reddet</button>
                <button type="button" className={dugme} onClick={() => onayKaydet("kabul")}>Kabul et</button>
            </div>
        </section>,
        document.body,
    );
}
