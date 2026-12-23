import { NextResponse } from "next/server";
import { respondToLead } from "@/lib/leads";
import { readLeadRequest } from "@/lib/lead-request";
import { looksLikeSpam, validateAssessment } from "@/lib/validation";
import { assessmentEngine } from "@/lib/assessment-engine";

export async function POST(request: Request) {
  const parsed = await readLeadRequest(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.body;

  if (looksLikeSpam(body)) return NextResponse.json({ ok: true });

  const { data, errors } = validateAssessment(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors, message: "Please correct the highlighted fields." }, { status: 422 });
  }

  // Future: queue automated checks here, e.g. await assessmentEngine?.queue(data)
  // The team still reviews every request before anything is sent to the prospect.

  return respondToLead({ type: "assessment", data }, request.headers.get("referer") ?? "/free-visibility-assessment/", {
    automatedEngine: assessmentEngine?.name ?? "not connected",
  });
}
