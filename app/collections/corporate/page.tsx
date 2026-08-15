import Image from "next/image";
import Link from "next/link";

const items = [
  {
    image: "/images/corporate-gift-box-01.jpg",
    title: "Corporate Gift Boxes",
    description: "Thoughtfully curated gift boxes for clients, teams and special occasions.",
  },
  {
    image: "/images/corporate-iftar-box-01.jpg",
    title: "Corporate Iftar",
    description: "Elegant Iftar boxes created for Ramadan gatherings and corporate occasions.",
  },
  {
    image: "/images/event-iftar-box-01.jpg",
    title: "Event Iftar Boxes",
    description: "Beautifully presented food boxes for events, meetings and special gatherings.",
  },
  {
    image: "/images/branded-cap-01.jpg",
    title: "Branded Caps",
    description: "Custom branded caps designed to bring your brand identity to life.",
  },
  {
    image: "/images/branded-mug-01.jpg",
    title: "Branded Mugs",
    description: "Elegant branded mugs for teams, clients and corporate gifting.",
  },
  {
    image: "/images/branded-notebook-01.jpg",
    title: "Branded Notebooks",
    description: "Premium notebooks customized with your company's identity.",
  },
  {
    image: "/images/branded-pen-01.jpg",
    title: "Branded Pens",
    description: "Practical branded gifts with a refined corporate touch.",
  },
  {
    image: "/images/branded-tshirt-01.jpg",
    title: "Branded T-Shirts",
    description: "Custom T-shirts designed around your brand and event.",
  },
  {
    image: "/images/branded-keychain-01.jpg",
    title: "Branded Keychains",
    description: "Small details that keep your brand memorable.",
  },
];

export default function CorporateExperiences() {
  return (
    <main className="min-h-screen bg-[var(--ivory)]">

      {/* HERO */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">

        <Image
          src="/images/corporate-gift-box-01.jpg"
          alt="Corporate Experiences"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 max-w-4xl px-6 text-center text-white">

          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">
            DIJA Étoile Collection
          </p>

          <h1 className="font-display text-[clamp(60px,8vw,110px)] leading-[0.85]">
            Corporate

            <span className="block italic text-[var(--gold)]">
              Experiences
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-white/80">
            Thoughtful corporate gifting, elegant event details
            and memorable experiences designed around your brand.
          </p>

        </div>

      </section>


      {/* INTRO */}
      <section className="section bg-[var(--white)]">

        <div className="container">

          <div className="mx-auto max-w-3xl text-center">

            <p className="eyebrow">
              Made for your brand
            </p>

            <h2 className="mt-5 font-display text-[clamp(50px,7vw,85px)] leading-[0.9]">
              Your brand deserves

              <span className="block italic text-[var(--gold)]">
                memorable details.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[var(--muted)]">
              From corporate gifts to branded merchandise and
              beautifully curated event boxes, every detail is
              designed to leave a lasting impression.
            </p>

          </div>

        </div>

      </section>


      {/* COLLECTION */}
      <section className="section">

        <div className="container">

          <div className="mb-16 text-center">

            <p className="eyebrow">
              Corporate Collection
            </p>

            <h2 className="mt-5 font-display text-[clamp(50px,7vw,85px)] leading-[0.9]">
              Thoughtfully made.

              <span className="block italic text-[var(--gold)]">
                Beautifully branded.
              </span>
            </h2>

          </div>


          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {items.map((item) => (

              <article
                key={item.title}
                className="
                  group
                  overflow-hidden
                  border
                  border-[var(--border)]
                  bg-[var(--cream)]
                "
              >

                <div className="relative aspect-[4/5] overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                  <div className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/40
                    via-transparent
                    to-transparent
                  " />

                </div>


                <div className="p-7">

                  <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--gold)]">
                    Corporate Experiences
                  </p>

                  <h3 className="mt-3 font-display text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                    {item.description}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-[var(--espresso)] px-[6vw] py-36 text-center text-white">

        <div className="mx-auto max-w-3xl">

          <div className="dija-star mb-6">
            ✦
          </div>

          <p className="eyebrow">
            Let&apos;s work together
          </p>

          <h2 className="mt-6 font-display text-[clamp(55px,7vw,90px)] leading-[0.88]">

            Make your next

            <span className="block italic text-[var(--gold)]">
              event unforgettable.
            </span>

          </h2>

          <Link
            href="/#contact"
            className="dija-button dija-button-primary mt-12"
          >
            Request a Corporate Experience
          </Link>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="bg-[var(--espresso)] px-[6vw] pb-10 text-center text-white">

        <div className="border-t border-white/10 pt-8">

          <p className="font-display text-2xl">
            DIJA
            <span className="ml-2 text-[var(--gold)]">
              Étoile
            </span>
          </p>

          <p className="mt-3 text-[8px] uppercase tracking-[0.3em] text-[var(--gold)]">
            Make Every Moment Shine
          </p>

          <p className="mt-8 text-[9px] text-white/40">
            © 2026 DIJA Étoile. All rights reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}