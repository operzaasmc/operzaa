"use client";

import { useEffect } from "react";
import { Aurora } from "@/components/ui/Aurora";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Typography";
import { ROUTES } from "@/content/navigation";

/**
 * Shown when a page fails to render at runtime. The header and footer stay in
 * place (this renders inside the root layout), so visitors can keep navigating.
 */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Surfaces in the browser console and in any error-monitoring tool added later.
    console.error(error);
  }, [error]);

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-24 sm:py-32">
      <Aurora />
      <Container size="narrow">
        <Eyebrow tone="dark">Something went wrong</Eyebrow>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">This page didn&apos;t load properly.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          It&apos;s a problem on our side, not something you did. Please try again. If it keeps happening, go back to the
          home page or send us an enquiry.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button type="button" size="lg" onClick={() => retry()}>
            Try again
          </Button>
          <ButtonLink href="/" size="lg" variant="secondary-dark">
            Back to home
          </ButtonLink>
          <ButtonLink href={ROUTES.contact} size="lg" variant="ghost-dark" arrow>
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
