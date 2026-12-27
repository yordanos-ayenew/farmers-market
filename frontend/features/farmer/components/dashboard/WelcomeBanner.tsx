import { FarmerIcon } from "../navigation/FarmerIcon";

interface WelcomeBannerProps {
  farmName?: string | null;
}

export function WelcomeBanner({ farmName }: WelcomeBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[20px] border border-[#dde6d2] bg-[linear-gradient(135deg,#edf3e4_0%,#e6eed9_100%)] p-6 sm:p-8" aria-labelledby="farmer-welcome-heading">
      <div className="relative z-10 max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-[var(--farmer-green-700)]">YOUR FARM AT A GLANCE</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--farmer-green-950)] sm:text-[3.2rem] sm:leading-[1.05]" id="farmer-welcome-heading">
          {farmName ? `Welcome, ${farmName}.` : "Welcome back."}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-[var(--farmer-muted)] sm:text-lg">Manage what&apos;s in season and get your pickup orders ready.</p>
      </div>
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 sm:block">
        <span className="grid size-24 place-items-center rounded-[24px] bg-white/75 text-[var(--farmer-green-700)] shadow-sm ring-1 ring-white/70"><FarmerIcon className="size-10" name="sprout" /></span>
      </div>
    </section>
  );
}
