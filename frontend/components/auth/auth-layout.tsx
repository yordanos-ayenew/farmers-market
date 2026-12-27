import type { ReactNode } from "react";
import AuthPromo from "@/components/auth/auth-promo";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function AuthLayout({ children, register = false }: { children: ReactNode; register?: boolean }) {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="auth-main">
        <div className="auth-layout">
          <section className="auth-form-card">{children}</section>
          <AuthPromo register={register} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
