import { timingSafeEqual } from "node:crypto";

// An unauthenticated local simulator is allowed only by explicit development opt-in.
// Paid/cloud endpoints always require a server-side token.
export function privateApiDenial(request: Request, allowLocalDemo = false): Response | undefined {
  const secret = process.env.PRISM_API_TOKEN?.trim();
  if (!secret) {
    if (allowLocalDemo && process.env.NODE_ENV === "development" && process.env.PRISM_LOCAL_DEMO === "true") return;
    return Response.json({ error: "Service authorization is not configured." }, { status: 503 });
  }
  const expected = Buffer.from(`Bearer ${secret}`, "utf8");
  const supplied = Buffer.from(request.headers.get("authorization") ?? "", "utf8");
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
}
