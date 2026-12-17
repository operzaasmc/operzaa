import { site } from "@/content/site";

/**
 * Consent Mode v2 defaults + Google Tag Manager loader. Rendered in <head>.
 *
 * GTM loads on the first interaction (tap, scroll, key, mouse) or 5 seconds
 * after load, whichever comes first, so it doesn't block the first render.
 * On /thank-you/ it loads immediately so the generate_lead event isn't lost.
 */
export function AnalyticsHead() {
  const id = site.gtmId;
  const code = `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
try{if(localStorage.getItem('oz_consent')==='granted'&&navigator.globalPrivacyControl!==true){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
(function(w,d){var done=false,ev=['pointerdown','touchstart','keydown','scroll','mousemove'];
function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load,{passive:true});});
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${id}';d.head.appendChild(s);}
if(/^\\/thank-you\\//.test(location.pathname)){load();return;}
ev.forEach(function(e){w.addEventListener(e,load,{passive:true});});
w.addEventListener('load',function(){setTimeout(load,5000);});})(window,document);`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

export function AnalyticsNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
