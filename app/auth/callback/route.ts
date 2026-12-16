import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Backward-compatible PKCE callback for any older confirmation links. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const errorCode = request.nextUrl.searchParams.get("error_code");

  const failureUrl = new URL("/login", request.url);
  failureUrl.searchParams.set("error", "verification");

  if (errorCode) return NextResponse.redirect(failureUrl);

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const successUrl = new URL("/journal", request.url);
      successUrl.searchParams.set("confirmed", "1");
      return NextResponse.redirect(successUrl);
    }
  }

  return NextResponse.redirect(failureUrl);
}
