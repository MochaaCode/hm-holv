import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Server-side email confirmation using the one-time token hash.
 * This avoids relying on a PKCE verifier stored in the original browser.
 */
export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");

  const failureUrl = new URL("/login", request.url);
  failureUrl.searchParams.set("error", "verification");

  if (!tokenHash || type !== "email") {
    return NextResponse.redirect(failureUrl);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type: "email",
  });

  if (error) {
    return NextResponse.redirect(failureUrl);
  }

  const successUrl = new URL("/journal", request.url);
  successUrl.searchParams.set("confirmed", "1");
  return NextResponse.redirect(successUrl);
}
