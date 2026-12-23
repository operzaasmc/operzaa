import { siteConfig } from "@/config/site";
import { CONSENT_KEY } from "@/lib/consent";

/**
 * Google Tag Manager with Consent Mode v2. GA4 is configured inside the container.
 *
 * - Every storage type defaults to "denied" before the container loads. Analytics
 *   is granted only if the visitor has accepted, and never with Global Privacy Control.
 * - The container loads on the first interaction, or 5 seconds after the page has
 *   loaded, so it doesn't slow the first render. On /thank-you/ it loads straight
 *   away so the lead event isn't missed.
 * - It never loads on localhost, so development visits stay out of the reports.
 */
export function AnalyticsHead() {
  if (!siteConfig.gtmId) return null;
  const code = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
try{if(localStorage.getItem('${CONSENT_KEY}')==='granted'&&navigator.globalPrivacyControl!==true){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
(function(w,d){if(/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname))return;
var done=false,ev=['pointerdown','touchstart','keydown','scroll','mousemove'];
function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load);});
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${siteConfig.gtmId}';d.head.appendChild(s);}
if(/^\\/thank-you\\//.test(location.pathname)){load();return;}
ev.forEach(function(e){w.addEventListener(e,load,{passive:true});});
w.addEventListener('load',function(){setTimeout(load,5000);});})(window,document);`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

export function AnalyticsNoScript() {
  if (!siteConfig.gtmId) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${siteConfig.gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
