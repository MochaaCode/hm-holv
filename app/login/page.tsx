import type { Metadata } from "next";
import AuthScreen from "@/components/journal/AuthScreen";

export const metadata: Metadata = { title: "Masuk · HoLV Field Journal" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; confirmed?: string }>;
}) {
  const params = await searchParams;
  return (
    <AuthScreen
      mode="signin"
      verificationError={params.error === "verification"}
      confirmed={params.confirmed === "1"}
    />
  );
}