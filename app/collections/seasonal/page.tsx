import Image from "next/image";
import Link from "next/link";

const items = [
  {
    image: "/images/ramadan-iftar-box-01.jpg",
    title: "Ramadan Iftar Box",
    description: "Thoughtfully curated Iftar boxes for Ramadan gatherings and special moments.",
  },
  {
    image: "/images/eid-gift-box-01.jpg",
    title: "Eid Gift Box",
    description: "Elegant gifts designed to make Eid celebrations even more memorable.",
  },
  {
    image: "/images/new-year-gift-01.jpg",
    title: "New Year Gifts",
    description: "Beautifully curated gifts for welcoming a new year in style.",
  },
];

export default function SeasonalMoments() {
  return (
    <main className="min-h-screen bg-[var(--ivory)]">

      {/* HERO */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">

        <Image
          src="/images/ramadan-iftar-box-01.jpg"
          alt="Seasonal Moments"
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
            Seasonal

            <span className="block italic text-[var(--gold)]">
              Moments
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-white/80">
            Thoughtful gifts and beautifully curated details
            for the seasons and celebrations that matter.
          </p>

        </div>

      </section>


      {/* INTRO */}
      <section className="section bg-[var(--white)]">

        <div className="container">

          <div className="mx-auto max-w-3xl text-center">

            <p className="eyebrow">
              Celebrate Every Season
            </p>

            <h2 className="mt-5 font-display text-[clamp(50px,7vw,85px)] leading-[0.9]">
              Moments made

              <span className="block italic text-[var(--gold)]">
                extra special.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[var(--muted)]">
              From Ramadan and Eid to New Year celebrations,
              every season deserves a beautiful detail.
            </p>

          </div>

        </div>

      </section>


      {/* COLLECTION */}
      <section className="section">

        <div className="container">

          <div className="mb-16 text-center">

            <p className="eyebrow">
              Seasonal Collection
            </p>

            <h2 className="mt-5 font-display text-[clamp(50px,7vw,85px)] leading-[0.9]">
              Curated for

              <span className="block italic text-[var(--gold)]">
                every celebration.
              </span>
            </h2>

          </div>


          <div className="grid gap-6 md:grid-cols-3">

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
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                </div>

                <div className="p-7">

                  <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--gold)]">
                    Seasonal Moments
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
            Make the season memorable
          </p>

          <h2 className="mt-6 font-display text-[clamp(55px,7vw,90px)] leading-[0.88]">

            Celebrate every

            <span className="block italic text-[var(--gold)]">
              beautiful moment.
            </span>

          </h2>

          <Link
            href="/#contact"
            className="dija-button dija-button-primary mt-12"
          >
            Create Your Moment
          </Link>

        </div>

      </section>

    </main>
  );
}