import { NextResponse } from "next/server";
import { respondToLead } from "@/lib/leads";
import { readLeadRequest } from "@/lib/lead-request";
import { looksLikeSpam, validateContact } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = await readLeadRequest(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.body;

  // Quietly accept obvious bot submissions without delivering them.
  if (looksLikeSpam(body)) return NextResponse.json({ ok: true });

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors, message: "Please correct the highlighted fields." }, { status: 422 });
  }

  return respondToLead({ type: "contact", data }, request.headers.get("referer") ?? "/contact/");
}
