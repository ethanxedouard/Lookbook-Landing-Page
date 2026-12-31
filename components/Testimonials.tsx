import FadeInSection from "./FadeInSection";

const testimonials = [
  {
    stars: 5,
    quote:
      "I used to spend 20 minutes every morning deciding what to wear. Now Lookbook suggests something perfect every day. It's genuinely changed my mornings.",
    name: "Matthew M.",
    handle: "@matt._06",
  },
  {
    stars: 5,
    quote:
      "I didn’t realize how many clothes I wasn’t wearing until I used The Lookbook. Now I actually use everything in my closet.",
    name: "Samba S.",
    handle: "@samba.11_lfs",
  },
  {
    stars: 5,
    quote:
      "I love being able to see my whole closet in one place. It’s way easier to decide what to wear.",
    name: "Legacy M.",
    handle: "@legacyalivia",
  },
];

export function FeaturedReview() {
  const review = testimonials[1];
  return (
    <figure className="max-w-4xl mx-auto text-center px-6 py-16 md:py-24">
      <blockquote className="font-playfair text-2xl sm:text-4xl sm:leading-snug italic">
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-6 text-sm">{review.name} <span className="text-stone">{review.handle}</span></figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-6 sm:px-10 pt-20 md:pt-28">
      <FadeInSection>
        <h2 className="font-sans font-extrabold text-balance text-4xl sm:text-5xl">From the Lookbook community</h2>
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 mt-12">
          {testimonials.filter(t => t !== testimonials[1]).map(t => (
            <figure key={t.handle} className="border-t border-sand pt-6">
              <span className="tracking-widest text-sm" aria-label="5 stars">{"★".repeat(t.stars)}</span>
              <blockquote className="font-playfair italic text-xl leading-relaxed my-5">“{t.quote}”</blockquote>
              <figcaption className="text-sm">{t.name} <span className="text-stone">{t.handle}</span></figcaption>
            </figure>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
}
