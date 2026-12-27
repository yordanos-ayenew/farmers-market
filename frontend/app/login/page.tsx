import type { Metadata } from "next";
import AuthLayout from "@/components/auth/auth-layout";
import LoginForm from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Log in | Farmers Market" };

export default function LoginPage() {
  return <AuthLayout><LoginForm /></AuthLayout>;
}
