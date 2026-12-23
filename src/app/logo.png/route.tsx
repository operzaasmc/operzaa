import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-image";

export const dynamic = "force-static";

/** 512×512 PNG logo, referenced by Organization structured data. */
export function GET() {
  return new ImageResponse(<BrandMark size={512} />, { width: 512, height: 512 });
}
