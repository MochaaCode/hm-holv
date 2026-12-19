import type { Metadata } from "next";
import AuthScreen from "@/components/journal/AuthScreen";

export const metadata: Metadata = { title: "Daftar · HoLV Field Journal" };

export default function SignupPage() {
  return <AuthScreen mode="signup" />;
}
