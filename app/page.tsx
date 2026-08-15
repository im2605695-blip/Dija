import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    number: "01",
    title: "Private Celebrations",
    description: "Engagements · Weddings · Birthdays · Graduations",
    image: "/images/engagement-favor-01.jpg",
    href: "/collections/private-celebrations",
  },
  {
    number: "02",
    title: "Seasonal Moments",
    description: "Ramadan · Eid · New Year · Seasons",
    image: "/images/ramadan-iftar-box-01.jpg",
    href: "/collections/seasonal",
  },
  {
    number: "03",
    title: "Corporate Experiences",
    description: "Events · Buffets · Branded Gifts",
    image: "/images/corporate-gift-box-01.jpg",
    href: "/collections/corporate",
  },
  {
    number: "04",
    title: "Signature Catering",
    description: "Buffets · Iftar · Desserts · Drinks",
    image: "/images/buffet-01.jpg",
    href: "/collections/catering",
  },
];

const gallery = [
  {
    slug: "engagement-favor",
    image: "/images/engagement-favor-01.jpg",
    title: "Engagement Favors",
    category: "Private Celebrations",
  },
  {
    slug: "wedding-favor",
    image: "/images/wedding-favor-01.jpg",
    title: "Wedding Favors",
    category: "Private Celebrations",
  },
  {
    slug: "birthday-favor",
    image: "/images/birthday-favor-01.jpg",
    title: "Birthday Favors",
    category: "Private Celebrations",
  },
  {
    slug: "newborn-favor",
    image: "/images/newborn-favor-01.jpg",
    title: "Newborn Favors",
    category: "Private Celebrations",
  },
  {
    slug: "graduation-favor",
    image: "/images/graduation-favor-01.jpg",
    title: "Graduation Favors",
    category: "Private Celebrations",
  },
  {
    slug: "acrylic-favor",
    image: "/images/acrylic-favor-01.jpg",
    title: "Acrylic Favors",
    category: "Signature Favors",
  },
  {
    slug: "candle-favor",
    image: "/images/candle-favor-01.jpg",
    title: "Candle Favors",
    category: "Signature Favors",
  },
  {
    slug: "perfume-favor",
    image: "/images/perfume-favor-01.jpg",
    title: "Perfume Favors",
    category: "Signature Favors",
  },
  {
    slug: "jar-favor",
    image: "/images/jar-favor-01.jpg",
    title: "Jar Favors",
    category: "Signature Favors",
  },
  {
    slug: "tasbeeh-favor",
    image: "/images/tasbeeh-favor-01.jpg",
    title: "Tasbeeh Favors",
    category: "Signature Favors",
  },
  {
    slug: "ramadan-iftar-box",
    image: "/images/ramadan-iftar-box-01.jpg",
    title: "Ramadan Iftar Box",
    category: "Seasonal Moments",
  },
  {
    slug: "eid-gift-box",
    image: "/images/eid-gift-box-01.jpg",
    title: "Eid Gift Box",
    category: "Seasonal Moments",
  },
  {
    slug: "new-year-gifts",
    image: "/images/new-year-gift-01.jpg",
    title: "New Year Gifts",
    category: "Seasonal Moments",
  },
  {
    slug: "branded-caps",
    image: "/images/branded-cap-01.jpg",
    title: "Branded Caps",
    category: "Corporate Gifts",
  },
  {
    slug: "branded-mugs",
    image: "/images/branded-mug-01.jpg",
    title: "Branded Mugs",
    category: "Corporate Gifts",
  },
  {
    slug: "branded-notebooks",
    image: "/images/branded-notebook-01.jpg",
    title: "Branded Notebooks",
    category: "Corporate Gifts",
  },
  {
    slug: "branded-pens",
    image: "/images/branded-pen-01.jpg",
    title: "Branded Pens",
    category: "Corporate Gifts",
  },
  {
    slug: "branded-tshirts",
    image: "/images/branded-tshirt-01.jpg",
    title: "Branded T-Shirts",
    category: "Corporate Gifts",
  },
  {
    slug: "branded-keychains",
    image: "/images/branded-keychain-01.jpg",
    title: "Branded Keychains",
    category: "Corporate Gifts",
  },
  {
    slug: "corporate-gift-boxes",
    image: "/images/corporate-gift-box-01.jpg",
    title: "Corporate Gift Boxes",
    category: "Corporate Experiences",
  },
  {
    slug: "corporate-iftar",
    image: "/images/corporate-iftar-box-01.jpg",
    title: "Corporate Iftar",
    category: "Corporate Experiences",
  },
  {
    slug: "event-iftar-boxes",
    image: "/images/event-iftar-box-01.jpg",
    title: "Event Iftar Boxes",
    category: "Corporate Experiences",
  },
  {
    slug: "buffet-experience",
    image: "/images/buffet-01.jpg",
    title: "Buffet Experience",
    category: "Catering",
  },
  {
    slug: "elegant-buffet",
    image: "/images/buffet-02.jpg",
    title: "Elegant Buffet",
    category: "Catering",
  },
  {
    slug: "event-buffet",
    image: "/images/buffet-03.jpg",
    title: "Event Buffet",
    category: "Catering",
  },
  {
    slug: "signature-buffet",
    image: "/images/buffet-04.jpg",
    title: "Signature Buffet",
    category: "Catering",
  },
  {
    slug: "finger-food",
    image: "/images/finger-food-01.jpg",
    title: "Finger Food",
    category: "Catering",
  },
  {
    slug: "event-bites",
    image: "/images/finger-food-02.jpg",
    title: "Event Bites",
    category: "Catering",
  },
  {
    slug: "signature-bites",
    image: "/images/finger-food-03.jpg",
    title: "Signature Bites",
    category: "Catering",
  },
  {
    slug: "corporate-breakfast-box",
    image: "/images/corporate-iftar-box-01.jpg",
    title: "Corporate Breakfast Box",
    category: "Breakfast Boxes",
  },
  {
    slug: "iftar-box",
    image: "/images/iftar-01.jpg",
    title: "Iftar Box",
    category: "Breakfast Boxes",
  },
  {
    slug: "dessert-box",
    image: "/images/dessert-box-01.jpg",
    title: "Dessert Box",
    category: "Desserts & Drinks",
  },
  {
    slug: "dessert-and-drinks",
    image: "/images/dessert-drinks-box-01.jpg",
    title: "Dessert & Drinks",
    category: "Desserts & Drinks",
  },
  {
    slug: "drinks-box",
    image: "/images/drinks-box-01.jpg",
    title: "Drinks Box",
    category: "Desserts & Drinks",
  },
  {
    slug: "chocolate-box",
    image: "/images/chocolate-box-01.jpg",
    title: "Chocolate Box",
    category: "Sweet Gifts",
  },
  {
    slug: "luxury-chocolate-box",
    image: "/images/chocolate-box-02.jpg",
    title: "Luxury Chocolate Box",
    category: "Sweet Gifts",
  },
  {
    slug: "signature-chocolate",
    image: "/images/chocolate-01.jpg",
    title: "Signature Chocolate",
    category: "Sweet Gifts",
  },
  {
    slug: "luxury-chocolate",
    image: "/images/chocolate-02.jpg",
    title: "Luxury Chocolate",
    category: "Sweet Gifts",
  },
  {
    slug: "chocolate-gifts",
    image: "/images/chocolate-03.jpg",
    title: "Chocolate Gifts",
    category: "Sweet Gifts",
  },
  {
    slug: "custom-chocolates",
    image: "/images/chocolate-04.jpg",
    title: "Custom Chocolates",
    category: "Sweet Gifts",
  },
  {
    slug: "custom-chocolate-favors",
    image: "/images/custom-chocolate-favors-01.jpg",
    title: "Custom Chocolate Favors",
    category: "Sweet Gifts",
  },
  {
    slug: "luxury-gift-box",
    image: "/images/gift-box-01.jpg",
    title: "Luxury Gift Box",
    category: "Gift Collections",
  },
  {
    slug: "premium-gift-box",
    image: "/images/gift-box-02.jpg",
    title: "Premium Gift Box",
    category: "Gift Collections",
  },
  {
    slug: "personalized-gift",
    image: "/images/gift-box-03.jpg",
    title: "Personalized Gift",
    category: "Gift Collections",
  },
  {
    slug: "elegant-gift-box",
    image: "/images/gift-box-04.jpg",
    title: "Elegant Gift Box",
    category: "Gift Collections",
  },
  {
    slug: "curated-gift",
    image: "/images/gift-box-05.jpg",
    title: "Curated Gift",
    category: "Gift Collections",
  },
  {
    slug: "signature-gift",
    image: "/images/gift-box-06.jpg",
    title: "Signature Gift",
    category: "Gift Collections",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--ivory)]">

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">

        <div className="absolute inset-0 bg-[var(--cream)]" />

        <div
          className="
            absolute left-1/2 top-1/2
            h-[700px] w-[700px]
            -translate-x-1/2 -translate-y-1/2
            rounded-full
            bg-[radial-gradient(circle,rgba(201,170,120,0.16),transparent_65%)]
          "
        />

        {/* NAVIGATION */}
        <header className="relative z-10 px-[5vw] py-7">
          <nav className="mx-auto flex h-[55px] max-w-[1280px] items-center justify-between">

            <Link
              href="/"
              className="block w-[105px] shrink-0"
            >
              <Image
                src="/images/dija-etoile-logo.png"
                alt="DIJA Étoile"
                width={500}
                height={500}
                priority
                className="h-auto w-full"
              />
            </Link>

            <div className="hidden items-center gap-10 md:flex">

              <Link
                href="#experiences"
                className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
              >
                Experiences
              </Link>

              <Link
                href="#about"
                className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
              >
                About
              </Link>

              <Link
                href="#gallery"
                className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
              >
                Gallery
              </Link>

              <Link
                href="#contact"
                className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
              >
                Contact
              </Link>

            </div>

            <Link
              href="/cart"
              className="flex items-center gap-3 text-[10px] uppercase tracking-[0.15em]"
            >
              <span className="hidden sm:block">
                My Selection
              </span>

              <span className="selection-count">
                0
              </span>
            </Link>

          </nav>
        </header>

        {/* HERO CONTENT */}
        <div className="relative z-10 flex min-h-[calc(100vh-100px)] items-center justify-center px-[6vw] text-center">

          <div className="max-w-[950px]">

            <div className="dija-star mb-7">
              ✦
            </div>

            <p className="eyebrow mb-6">
              Curated celebrations · thoughtful details
            </p>

            <h1
              className="
                font-display
                text-[clamp(70px,11vw,150px)]
                font-medium
                leading-[0.78]
                tracking-[-0.045em]
              "
            >
              Make Every

              <span className="block italic text-[var(--gold)]">
                Moment Shine
              </span>
            </h1>

            <p className="mx-auto mt-10 max-w-[600px] text-sm leading-8 text-[var(--brown)]">
              Elegant celebrations, thoughtful gifts and
              unforgettable experiences — beautifully curated
              by DIJA Étoile.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">

              <Link
                href="#experiences"
                className="dija-button dija-button-primary"
              >
                Discover DIJA Étoile
              </Link>

              <Link
                href="#contact"
                className="dija-button dija-button-outline"
              >
                Create Your Moment
              </Link>

            </div>

          </div>

        </div>

        {/* SCROLL */}
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">

          <span className="text-[8px] uppercase tracking-[0.25em] text-[var(--brown)]">
            Scroll to discover
          </span>

          <span className="h-12 w-px bg-[var(--gold)]" />

        </div>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="section bg-[var(--white)]"
      >

        <div className="container">

          <div className="grid gap-16 md:grid-cols-[0.6fr_1.4fr]">

            <div>
              <p className="eyebrow">
                The DIJA Étoile Experience
              </p>
            </div>

            <div>

              <h2
                className="
                  font-display
                  text-[clamp(55px,7vw,90px)]
                  font-medium
                  leading-[0.88]
                "
              >
                More than an occasion.

                <span className="block italic text-[var(--gold)]">
                  It&apos;s a memory.
                </span>
              </h2>

              <p className="mt-8 max-w-[650px] leading-8 text-[var(--muted)]">
                At DIJA Étoile, we believe the most beautiful
                moments live in the smallest details.
                From elegant celebrations to thoughtful gifts
                and elevated experiences, every detail is
                designed to be remembered.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* EXPERIENCES */}
      <section
        id="experiences"
        className="section"
      >

        <div className="container">

          <div className="mx-auto mb-16 max-w-[700px] text-center">

            <p className="eyebrow">
              The Collections
            </p>

            <h2
              className="
                mt-5
                font-display
                text-[clamp(55px,7vw,90px)]
                font-medium
                leading-[0.9]
              "
            >
              Designed for

              <span className="block italic text-[var(--gold)]">
                every occasion.
              </span>
            </h2>

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {collections.map((experience) => (

              <Link
                key={experience.number}
                href={experience.href}
                className="block"
              >

                <article
                  className="
                    group
                    relative
                    min-h-[520px]
                    overflow-hidden
                    border
                    border-[var(--border)]
                    bg-[var(--cream)]
                  "
                >

                  {/* IMAGE */}
                  <div className="absolute inset-0">

                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                    />

                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-t
                        from-black/70
                        via-black/15
                        to-transparent
                      "
                    />

                  </div>

                  {/* NUMBER */}
                  <span className="relative z-10 block p-10 text-[10px] tracking-[0.2em] text-white/80">
                    {experience.number}
                  </span>

                  {/* CONTENT */}
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-10 text-white">

                    <h3
                      className="
                        max-w-[500px]
                        font-display
                        text-5xl
                        leading-[0.9]
                      "
                    >
                      {experience.title}
                    </h3>

                    <p className="mt-5 text-xs text-white/75">
                      {experience.description}
                    </p>

                    <span className="mt-8 block text-[9px] uppercase tracking-[0.18em] text-[var(--gold)]">
                      Explore Collection →
                    </span>

                  </div>

                </article>

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="section bg-[var(--white)]"
      >

        <div className="container">

          <div className="mx-auto mb-16 max-w-[750px] text-center">

            <p className="eyebrow">
              A glimpse of DIJA
            </p>

            <h2
              className="
                mt-5
                font-display
                text-[clamp(55px,7vw,90px)]
                font-medium
                leading-[0.9]
              "
            >
              Little details.

              <span className="block italic text-[var(--gold)]">
                Beautifully remembered.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-[600px] text-sm leading-7 text-[var(--muted)]">
              Explore a selection of our curated favors,
              gifts, catering experiences and signature boxes.
            </p>

          </div>

          {/* GALLERY GRID */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">

            {gallery.map((item, index) => (

              <Link
                href={`/gallery/${item.slug}`}
                key={`${item.slug}-${index}`}
                className="
                  group
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  bg-[var(--cream)]
                "
              >

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />

                {/* OVERLAY */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/75
                    via-black/10
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* TEXT */}
                <div
                  className="
                    absolute bottom-0 left-0 right-0
                    translate-y-4
                    p-5
                    text-white
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:translate-y-0
                    group-hover:opacity-100
                  "
                >

                  <p className="text-[8px] uppercase tracking-[0.18em] text-[var(--gold)]">
                    {item.category}
                  </p>

                  <h3 className="mt-2 font-display text-xl">
                    {item.title}
                  </h3>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section
        id="contact"
        className="bg-[var(--espresso)] px-[6vw] py-40 text-center text-[var(--white)]"
      >

        <div className="mx-auto max-w-[800px]">

          <div className="dija-star mb-6">
            ✦
          </div>

          <p className="eyebrow">
            Your moment starts here
          </p>

          <h2
            className="
              mt-6
              font-display
              text-[clamp(60px,8vw,105px)]
              leading-[0.85]
            "
          >
            Let&apos;s create

            <span className="block italic text-[var(--gold)]">
              something unforgettable.
            </span>
          </h2>

          <Link
            href="#contact"
            className="dija-button dija-button-primary mt-12 border-[var(--gold)]"
          >
            Start Your Experience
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