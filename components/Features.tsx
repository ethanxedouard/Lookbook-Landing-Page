import Link from "next/link";
import FadeInSection from "./FadeInSection";

const benefits = [
  ["Make mornings easier.", "Put tomorrow’s outfit together tonight. Open your saved looks when the alarm goes off."],
  ["Find old favorites.", "See the pieces tucked away at the back of the drawer alongside the ones you wear every week."],
  ["Shop your closet first.", "Before buying another pair of jeans, check what you already own and try a new pairing."],
];

export default function Features() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 md:py-28">
      <FadeInSection>
        <h2 className="font-sans font-extrabold text-balance text-4xl sm:text-5xl mb-12">More outfits from the same closet.</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {benefits.map(([title, body], i) => (
            <div key={title} className="border-t border-sand pt-5">
              <span className="font-playfair italic text-stone">0{i + 1}</span>
              <h3 className="font-sans font-extrabold text-balance text-2xl mt-4 mb-3">{title}</h3>
              <p className="text-stone leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
        <Link href="/quiz" className="inline-block mt-10 underline underline-offset-4 text-sm">How much of your closet do you wear? Take the 60-second quiz →</Link>
      </FadeInSection>
    </section>
  );
}
