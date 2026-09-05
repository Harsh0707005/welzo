import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InterestProvider from "@/components/interest/InterestProvider";
import Performance from "@/components/Performance";
import Trust from "@/components/Trust";

export default function Home() {
  return (
    <InterestProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <Performance />
        <Trust />
        <Faq />
      </main>
      <Footer />
    </InterestProvider>
  );
}
