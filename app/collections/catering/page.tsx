import Image from "next/image";
import Link from "next/link";

const items = [
  {
    image: "/images/buffet-01.jpg",
    title: "Buffet Experience",
    description:
      "Elegant buffet setups carefully curated for celebrations, gatherings and special events.",
  },
  {
    image: "/images/buffet-02.jpg",
    title: "Elegant Buffet",
    description:
      "A refined buffet experience designed to look as beautiful as it tastes.",
  },
  {
    image: "/images/buffet-03.jpg",
    title: "Event Buffet",
    description:
      "Beautifully presented catering for memorable events and gatherings.",
  },
  {
    image: "/images/buffet-04.jpg",
    title: "Signature Buffet",
    description:
      "A signature catering experience created around your occasion.",
  },
  {
    image: "/images/finger-food-01.jpg",
    title: "Finger Food",
    description:
      "Elegant bites prepared for receptions, celebrations and corporate events.",
  },
  {
    image: "/images/finger-food-02.jpg",
    title: "Event Bites",
    description:
      "Beautiful bite-sized creations made for effortless entertaining.",
  },
  {
    image: "/images/finger-food-03.jpg",
    title: "Signature Bites",
    description:
      "A curated selection of refined bites for every special occasion.",
  },
  {
    image: "/images/iftar-01.jpg",
    title: "Iftar Box",
    description:
      "Thoughtfully prepared Iftar boxes for Ramadan gatherings and events.",
  },
  {
    image: "/images/dessert-box-01.jpg",
    title: "Dessert Box",
    description:
      "Sweet details beautifully presented for unforgettable celebrations.",
  },
  {
    image: "/images/dessert-drinks-box-01.jpg",
    title: "Dessert & Drinks",
    description:
      "A delightful combination of desserts and refreshing drinks.",
  },
  {
    image: "/images/drinks-box-01.jpg",
    title: "Drinks Box",
    description:
      "Refreshing drinks beautifully prepared for your special event.",
  },
];

export default function Catering() {
  return (
    <main className="min-h-screen bg-[var(--ivory)]">

      {/* HERO */}

      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">

        <Image
          src="/images/buffet-01.jpg"
          alt="Signature Catering"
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

            Signature

            <span className="block italic text-[var(--gold)]">
              Catering
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-white/80">
            Beautifully curated catering experiences,
            elegant buffets and unforgettable bites
            designed for every occasion.
          </p>

        </div>

      </section>


      {/* INTRO */}

      <section className="section bg-[var(--white)]">

        <div className="container">

          <div className="mx-auto max-w-3xl text-center">

            <p className="eyebrow">
              The Art of Catering
            </p>

            <h2 className="mt-5 font-display text-[clamp(50px,7vw,85px)] leading-[0.9]">

              Beautifully served.

              <span className="block italic text-[var(--gold)]">
                Thoughtfully remembered.
              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[var(--muted)]">
              From elegant buffets and refined finger food
              to beautifully presented boxes, every detail
              is created to elevate your celebration.
            </p>

          </div>

        </div>

      </section>


      {/* COLLECTION */}

      <section className="section">

        <div className="container">

          <div className="mb-16 text-center">

            <p className="eyebrow">
              Catering Collection
            </p>

            <h2 className="mt-5 font-display text-[clamp(50px,7vw,85px)] leading-[0.9]">

              Crafted for

              <span className="block italic text-[var(--gold)]">
                memorable occasions.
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
                    Signature Catering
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
            Your table. Your moment.
          </p>

          <h2 className="mt-6 font-display text-[clamp(55px,7vw,90px)] leading-[0.88]">

            Let&apos;s make it

            <span className="block italic text-[var(--gold)]">
              beautifully delicious.
            </span>

          </h2>

          <Link
            href="/#contact"
            className="dija-button dija-button-primary mt-12"
          >
            Create Your Catering Experience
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