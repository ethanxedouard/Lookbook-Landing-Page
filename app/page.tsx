import Hero from "@/components/Hero";
import FaqAccordion from "@/components/FaqAccordion";
import { faqItems } from "@/lib/faq";
import DownloadButton from "@/components/DownloadButton";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials, { FeaturedReview } from "@/components/Testimonials";
import BetaSection from "@/components/BetaSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedReview />
        <HowItWorks />
        <Features />
        <section className="bg-gradient-to-br from-cream to-blush/40 px-6 py-20 text-center">
          <h2 className="font-sans font-extrabold text-balance text-4xl sm:text-5xl">Your entire wardrobe. <em>Completely free.</em></h2>
          <p className="mx-auto max-w-lg mt-5 mb-7 leading-relaxed text-stone">
            Add as many pieces as you like. Every feature is included, with no subscription or item limit.
          </p>
          <DownloadButton className="inline-block rounded-full px-7 py-4 text-sm font-semibold">Download Lookbook free →</DownloadButton>
        </section>
        <Testimonials />
        <section id="faq" className="max-w-6xl mx-auto px-6 sm:px-10 py-20 md:py-28 grid md:grid-cols-[2fr_3fr] gap-10">
          <h2 className="font-sans font-extrabold text-balance text-4xl sm:text-5xl">Frequently asked questions</h2>
          <FaqAccordion items={faqItems} />
        </section>
        <BetaSection />
      </main>
      <Footer />
    </>
  );
}
