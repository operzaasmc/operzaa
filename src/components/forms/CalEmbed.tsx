"use client";

import { useEffect, useRef, useState } from "react";

/** Cal.com's official inline embed: it sizes itself to its content and keeps the visitor on this page. */
const SCRIPT = "https://app.cal.com/embed/embed.js";
const NAMESPACE = "discovery-call";
const GIVE_UP_AFTER_MS = 20000;

type CalApi = ((...args: unknown[]) => void) & { q: unknown[]; ns: Record<string, CalApi>; loaded?: boolean };

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

function makeQueue(): CalApi {
  const api = ((...args: unknown[]) => void api.q.push(args)) as CalApi;
  api.q = [];
  api.ns = {};
  return api;
}

/** Calls made before Cal.com's script arrives are queued, and it runs them once loaded. */
function loadCal(onError: () => void): CalApi {
  if (!window.Cal) {
    const cal = makeQueue();
    cal.loaded = true;
    window.Cal = cal;
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onerror = () => {
      delete window.Cal; // so a later visit to the page can try again
      script.remove();
      onError();
    };
    document.head.appendChild(script);
  }
  const cal = window.Cal!;
  if (!cal.ns[NAMESPACE]) {
    cal.ns[NAMESPACE] = makeQueue();
    cal.ns[NAMESPACE]("init", NAMESPACE, { origin: "https://app.cal.com" });
    cal("initNamespace", NAMESPACE);
  }
  return cal;
}

/** `calLink` is the part after cal.com/, e.g. "operzaa/discovery-call". */
export function CalEmbed({ calLink }: { calLink: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = (next: "ready" | "failed") => {
      if (!active) return;
      clearTimeout(timer);
      setState(next);
    };

    // Nothing is requested from Cal.com until the visitor gets near the calendar.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const cal = loadCal(() => update("failed"));
        const api = (...args: unknown[]) => cal.ns[NAMESPACE](...args);
        api("on", { action: "linkReady", callback: () => update("ready") });
        api("on", { action: "linkFailed", callback: () => update("failed") });
        api("inline", { elementOrSelector: el, calLink, config: { layout: "month_view", theme: "light" } });
        api("ui", { theme: "light", layout: "month_view", cssVarsPerTheme: { light: { "cal-brand": "#061429" } } });
        timer = setTimeout(() => update("failed"), GIVE_UP_AFTER_MS);
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);

    return () => {
      active = false;
      clearTimeout(timer);
      observer.disconnect();
      el.replaceChildren();
    };
  }, [calLink]);

  return (
    <>
      <div ref={box} className={state === "failed" ? "hidden" : "min-h-[30rem]"} />
      <p role="status" className={state === "failed" ? "p-6 text-[15px] text-slate-700 sm:p-8" : "sr-only"}>
        {state === "failed"
          ? "The calendar couldn't load here. Open it in a new tab with the link below, or request a call by email instead."
          : state === "loading"
            ? "Loading the booking calendar"
            : "Booking calendar loaded"}
      </p>
    </>
  );
}
