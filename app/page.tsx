import Approach from "@/components/Approach";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InterestProvider from "@/components/interest/InterestProvider";
import Investors from "@/components/Investors";
import Performance from "@/components/Performance";

export default function Home() {
  return (
    <InterestProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <Performance />
        <Approach />
        <Investors />
        <CtaBand />
        <Faq />
      </main>
      <Footer />
    </InterestProvider>
  );
}
