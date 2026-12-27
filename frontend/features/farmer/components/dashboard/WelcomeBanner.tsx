import { FarmerIcon } from "../navigation/FarmerIcon";

interface WelcomeBannerProps {
  farmName?: string | null;
}

export function WelcomeBanner({ farmName }: WelcomeBannerProps) {
  return (
    <section className="flex items-center justify-between gap-6 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-sage-100)] p-6 sm:p-7" aria-labelledby="farmer-welcome-heading">
      <div>
        <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">YOUR FARM AT A GLANCE</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--farmer-green-950)] sm:text-5xl" id="farmer-welcome-heading">
          {farmName ? `Welcome, ${farmName}.` : "Welcome back."}
        </h1>
        <p className="mt-3 text-base text-[var(--farmer-muted)] sm:text-lg">Manage what’s in season and get your pickup orders ready.</p>
      </div>
      <span className="hidden size-20 shrink-0 place-items-center rounded-2xl bg-[var(--farmer-surface)] text-[var(--farmer-green-700)] sm:grid"><FarmerIcon className="size-8" name="sprout" /></span>
    </section>
  );
}
