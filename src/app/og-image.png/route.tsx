import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/brand-image";

export const dynamic = "force-static";

/** Default Open Graph / social sharing image (1200×630). */
export function GET() {
  return new ImageResponse(<OgCard />, { width: 1200, height: 630 });
}
