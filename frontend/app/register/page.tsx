import type { Metadata } from "next";
import AuthLayout from "@/components/auth/auth-layout";
import RegisterForm from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Create an account | Farmers Market" };

export default function RegisterPage() {
  return <AuthLayout register><RegisterForm /></AuthLayout>;
}
