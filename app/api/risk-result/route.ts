// Forwards seminar exercise answers to the Google Sheets collector (Apps Script web app).
const SHEET_URL =
  process.env.RISK_SHEET_URL ??
  "https://script.google.com/macros/s/AKfycbzBqJggl2N9tuCvRiOuK4MO8yMh1Fv7DayTZgFMfRRizJ0HFIcn26OWw-GqcuxERcax/exec";

export async function POST(req: Request) {
  if (!SHEET_URL) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  const body = await req.text();
  if (body.length > 4000) return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  try {
    JSON.parse(body);
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }
  try {
    const res = await fetch(SHEET_URL, { method: "POST", body, redirect: "follow", cache: "no-store" });
    return Response.json(await res.json());
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
