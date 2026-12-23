import { siteConfig } from "@/config/site";
import { CalEmbed } from "./CalEmbed";

/** "operzaa/discovery-call" for a Cal.com link, or undefined for any other booking page. */
function calLinkFrom(url: string) {
  const { hostname, pathname } = new URL(url);
  return /^(app\.)?cal\.com$/.test(hostname) ? pathname.replace(/^\/|\/$/g, "") : undefined;
}

/** The live calendar at `siteConfig.bookingUrl`. */
export function BookingCalendar() {
  const url = siteConfig.bookingUrl;
  const calLink = calLinkFrom(url);
  return calLink ? (
    <CalEmbed calLink={calLink} />
  ) : (
    <iframe src={url} title="Book a discovery call with OPERZAA" className="h-[720px] w-full" />
  );
}
