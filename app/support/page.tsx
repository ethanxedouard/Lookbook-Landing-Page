"use client";

import PolicyLayout from "@/components/PolicyLayout";
import FaqAccordion from "@/components/FaqAccordion";
import Image from "next/image";

import { faqItems } from "@/lib/faq";

const sidebarLinks = [
  { href: "#contact", label: "Contact Us" },
  { href: "#categories", label: "Browse Topics" },
  { href: "#faq", label: "FAQs" },
];

const categories = [
  { icon: "/account.svg", title: "Account", desc: "Login issues, password reset, account access" },
  { icon: "/dresser.svg", title: "Wardrobe", desc: "Adding items, organizing clothes, managing your closet" },
  { icon: "/shirt.svg", title: "Outfits", desc: "Creating, saving, and editing outfits" },
  { icon: "/bug.svg", title: "App Issues", desc: "Crashes, bugs, performance problems" },
  { icon: "/cloud.svg", title: "Sync & Data", desc: "Missing items, syncing across devices" },
  { icon: "/lock.svg", title: "Privacy", desc: "Data storage, account security, permissions" },
];

export default function SupportPage() {
  return (
    <PolicyLayout
      badge={
        <span className="flex items-center gap-2">
          <Image src="/chat.svg" alt="" width={14} height={14} className="brightness-0" />
          Support Center
        </span>
      }
      title="We're Here to Help"
      heroBg="light"
      sidebarLinks={sidebarLinks}
    >
      {/* Intro */}
      <p className="text-stone font-light leading-relaxed mb-10 font-sans text-base">
        Having an issue or need a hand? Our team is always ready to assist.
        Reach out and we'll get back to you as soon as possible.
      </p>

      {/* Contact card */}
      <section id="contact" className="mb-12">
        <div className="bg-ink rounded-2xl p-8 relative overflow-hidden">
          <div
            className="absolute -top-1/2 -right-1/4 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(155,142,196,0.25) 0%, transparent 70%)" }}
          />
          <div className="relative z-10 text-center flex flex-col items-center">
            
            {/* Main Email Icon */}
            <div className="mb-4">
              <Image src="/mail.svg" alt="" width={40} height={40} className="invert brightness-0" />
            </div>
            
            <h3 className="font-sans font-extrabold text-balance text-2xl text-cream mb-3">
              Email Us Directly
            </h3>
            
            <p className="text-sand text-sm leading-relaxed mb-6 font-light font-sans max-w-sm mx-auto">
              For bugs, account issues, billing questions, or anything else —
              just drop us a message and we'll take care of it.
            </p>
            
            <a
              href="mailto:trythelookbook@gmail.com"
              className="inline-flex items-center gap-2 bg-cream text-ink px-6 py-3 rounded-full text-sm font-medium hover:bg-white transition-colors font-sans"
            >
              <Image src="/mail.svg" alt="" width={16} height={16} className="brightness-0" />
              trythelookbook@gmail.com
            </a>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8 text-sand text-xs font-sans opacity-80">
              <span className="flex items-center gap-2">
                <Image src="/clock.svg" alt="" width={12} height={12} className="brightness-0" />
                Avg. response: under 24 hours
              </span>
              <span className="flex items-center gap-2">
                <Image src="/calendar.svg" alt="" width={12} height={12} className="brightness-0" />
                Mon–Fri, 9am–6pm EST
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section id="categories" className="mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-5 h-px bg-accent" />
          <span className="text-xs tracking-widest uppercase text-accent font-medium font-sans">Browse Topics</span>
        </div>
        <h2 className="font-sans font-extrabold text-balance text-2xl text-ink mb-6">What Can We Help With?</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="border border-sand/50 rounded-xl p-4 text-center hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer bg-warm-white group"
            >
              <div className="flex justify-center mb-3">
                <Image 
                  src={cat.icon} 
                  alt="" 
                  width={24} 
                  height={24} 
                  className="brightness-0 group-hover:scale-110 transition-transform" 
                />
              </div>
              <h3 className="text-xs font-medium text-ink mb-1 font-sans">{cat.title}</h3>
              <p className="text-xs text-stone font-light font-sans leading-snug">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-5 h-px bg-accent" />
          <span className="text-xs tracking-widest uppercase text-accent font-medium font-sans">Frequently Asked</span>
        </div>
        <h2 className="font-sans font-extrabold text-balance text-2xl text-ink mb-6">Common Questions</h2>
        <FaqAccordion items={faqItems} />
      </section>
    </PolicyLayout>
  );
}