import { LogoMark } from "@/components/brand/Logo";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import JoinForm from "@/components/home/JoinForm";
import Mistakes from "@/components/home/Mistakes";
import { Community, Help, Numbers, RedFlags, Referral, Rules, Tools } from "@/components/home/Sections";
import { HeroBackdrop } from "@/components/site/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <Numbers />
      <Mistakes />
      <Rules />
      <Tools />
      <Help />
      <RedFlags />
      <Community />
      <Referral />
      <Faq />

      <section id="join" className="on-dark relative overflow-hidden bg-forest text-white">
        <HeroBackdrop />
        <div className="wrap relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <LogoMark size={72} variant="dark" animated />
            <p className="eyebrow mt-8">Join free</p>
            <h2 className="font-display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[1]">
              Protect your capital <span className="text-lime">first.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-on-dark-muted">
              Free risk-management sessions, checklists and case studies. No fees, no tips, no money transfers.
            </p>
          </div>
          <div className="rounded-[24px] border-[6px] border-forest-3 bg-white p-6 text-ink shadow-[var(--shadow-float)] sm:p-8">
            <JoinForm />
          </div>
        </div>
      </section>
    </>
  );
}
