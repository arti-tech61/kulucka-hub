import Script from "next/script";

import { CerezOnayi } from "./cerez-onayi";
import { CEREZ_ANAHTARI } from "@/lib/cerez-onayi";

// Ticari, haber ve alt sayfalarda ortak GA4 etiketi + tıklama ölçümü.
// Ölçüm çerezi yalnız ziyaretçi kabul ederse yazılır (Consent Mode v2).
// generate_lead burada DEĞİL, form gerçekten iletildiğinde teklif-gonder.ts içinde gönderilir.
export function GaEtiketi({ gaId }: { gaId?: string }) {
    if (!gaId) return null;
    return (
        <>
            <Script id="ga" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              var onay = null;
              try { onay = localStorage.getItem('${CEREZ_ANAHTARI}'); } catch (e) {}
              gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: onay === 'kabul' ? 'granted' : 'denied' });
              gtag('js', new Date());
              gtag('config', '${gaId}');
              document.addEventListener('click', function (e) {
                var a = e.target && e.target.closest ? e.target.closest('a') : null;
                if (!a || !a.href) return;
                if (a.href.indexOf('tel:') === 0) gtag('event', 'telefon_tiklamasi');
                else if (a.href.indexOf('wa.me') !== -1 || a.href.indexOf('api.whatsapp.com') !== -1) gtag('event', 'whatsapp_tiklamasi');
              }, true);
            `}</Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <CerezOnayi />
        </>
    );
}
