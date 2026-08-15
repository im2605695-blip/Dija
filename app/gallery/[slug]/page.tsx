
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

const gallery = [
  {
    slug: "engagement-favor",
    image: "/images/engagement-favor-01.jpg",
    title: "Engagement Favors",
    category: "Private Celebrations",
    description:
      "Elegant engagement favors thoughtfully designed to make every celebration memorable.",
  },
  {
    slug: "wedding-favor",
    image: "/images/wedding-favor-01.jpg",
    title: "Wedding Favors",
    category: "Private Celebrations",
    description:
      "Beautiful wedding favors created with refined details for unforgettable moments.",
  },
  {
    slug: "birthday-favor",
    image: "/images/birthday-favor-01.jpg",
    title: "Birthday Favors",
    category: "Private Celebrations",
    description:
      "Thoughtful birthday favors designed to add a special touch to every celebration.",
  },
  {
    slug: "newborn-favor",
    image: "/images/newborn-favor-01.jpg",
    title: "Newborn Favors",
    category: "Private Celebrations",
    description:
      "Delicate newborn favors created to celebrate beautiful new beginnings.",
  },
  {
    slug: "graduation-favor",
    image: "/images/graduation-favor-01.jpg",
    title: "Graduation Favors",
    category: "Private Celebrations",
    description:
      "Elegant graduation favors made to celebrate achievement and new beginnings.",
  },
  {
    slug: "acrylic-favor",
    image: "/images/acrylic-favor-01.jpg",
    title: "Acrylic Favors",
    category: "Signature Favors",
    description:
      "Modern acrylic favors with a clean and elegant signature DIJA Étoile look.",
  },
  {
    slug: "candle-favor",
    image: "/images/candle-favor-01.jpg",
    title: "Candle Favors",
    category: "Signature Favors",
    description:
      "Beautiful candle favors designed to bring warmth and elegance to every occasion.",
  },
  {
    slug: "perfume-favor",
    image: "/images/perfume-favor-01.jpg",
    title: "Perfume Favors",
    category: "Signature Favors",
    description:
      "Elegant personalized perfume favors created for memorable celebrations.",
  },
  {
    slug: "jar-favor",
    image: "/images/jar-favor-01.jpg",
    title: "Jar Favors",
    category: "Signature Favors",
    description:
      "Charming jar favors curated with thoughtful details and beautiful presentation.",
  },
  {
    slug: "tasbeeh-favor",
    image: "/images/tasbeeh-favor-01.jpg",
    title: "Tasbeeh Favors",
    category: "Signature Favors",
    description:
      "Meaningful tasbeeh favors designed with elegance and thoughtful presentation.",
  },
  {
    slug: "ramadan-iftar-box",
    image: "/images/ramadan-iftar-box-01.jpg",
    title: "Ramadan Iftar Box",
    category: "Seasonal Moments",
    description:
      "Thoughtfully curated Ramadan Iftar boxes created for meaningful gatherings.",
  },
  {
    slug: "eid-gift-box",
    image: "/images/eid-gift-box-01.jpg",
    title: "Eid Gift Box",
    category: "Seasonal Moments",
    description:
      "Elegant Eid gift boxes curated to make every celebration feel extra special.",
  },
  {
    slug: "new-year-gifts",
    image: "/images/new-year-gift-01.jpg",
    title: "New Year Gifts",
    category: "Seasonal Moments",
    description:
      "Beautiful New Year gifts designed to welcome the season with style.",
  },
  {
    slug: "branded-caps",
    image: "/images/branded-cap-01.jpg",
    title: "Branded Caps",
    category: "Corporate Gifts",
    description:
      "Custom branded caps created for memorable corporate experiences.",
  },
  {
    slug: "branded-mugs",
    image: "/images/branded-mug-01.jpg",
    title: "Branded Mugs",
    category: "Corporate Gifts",
    description:
      "Premium branded mugs designed for thoughtful corporate gifting.",
  },
  {
    slug: "branded-notebooks",
    image: "/images/branded-notebook-01.jpg",
    title: "Branded Notebooks",
    category: "Corporate Gifts",
    description:
      "Elegant branded notebooks combining functionality with refined presentation.",
  },
  {
    slug: "branded-pens",
    image: "/images/branded-pen-01.jpg",
    title: "Branded Pens",
    category: "Corporate Gifts",
    description:
      "Professional branded pens designed for elegant corporate gifting.",
  },
  {
    slug: "branded-tshirts",
    image: "/images/branded-tshirt-01.jpg",
    title: "Branded T-Shirts",
    category: "Corporate Gifts",
    description:
      "Custom branded T-shirts created for events, teams and corporate experiences.",
  },
  {
    slug: "branded-keychains",
    image: "/images/branded-keychain-01.jpg",
    title: "Branded Keychains",
    category: "Corporate Gifts",
    description:
      "Personalized branded keychains designed as memorable corporate gifts.",
  },
  {
    slug: "corporate-gift-boxes",
    image: "/images/corporate-gift-box-01.jpg",
    title: "Corporate Gift Boxes",
    category: "Corporate Experiences",
    description:
      "Curated corporate gift boxes designed to leave a lasting impression.",
  },
  {
    slug: "corporate-iftar",
    image: "/images/corporate-iftar-box-01.jpg",
    title: "Corporate Iftar",
    category: "Corporate Experiences",
    description:
      "Thoughtfully curated corporate Iftar experiences for teams and clients.",
  },
  {
    slug: "event-iftar-boxes",
    image: "/images/event-iftar-box-01.jpg",
    title: "Event Iftar Boxes",
    category: "Corporate Experiences",
    description:
      "Elegant Iftar boxes prepared for events, gatherings and special occasions.",
  },
  {
    slug: "buffet-experience",
    image: "/images/buffet-01.jpg",
    title: "Buffet Experience",
    category: "Catering",
    description:
      "A beautifully presented buffet experience curated for memorable gatherings.",
  },
  {
    slug: "elegant-buffet",
    image: "/images/buffet-02.jpg",
    title: "Elegant Buffet",
    category: "Catering",
    description:
      "An elegant buffet setup combining refined presentation with delicious details.",
  },
  {
    slug: "event-buffet",
    image: "/images/buffet-03.jpg",
    title: "Event Buffet",
    category: "Catering",
    description:
      "A curated buffet experience designed specifically for special events.",
  },
  {
    slug: "signature-buffet",
    image: "/images/buffet-04.jpg",
    title: "Signature Buffet",
    category: "Catering",
    description:
      "A signature DIJA Étoile buffet experience with elevated presentation.",
  },
  {
    slug: "finger-food",
    image: "/images/finger-food-01.jpg",
    title: "Finger Food",
    category: "Catering",
    description:
      "Beautifully presented finger food created for elegant entertaining.",
  },
  {
    slug: "event-bites",
    image: "/images/finger-food-02.jpg",
    title: "Event Bites",
    category: "Catering",
    description:
      "Refined event bites designed for effortless and memorable entertaining.",
  },
  {
    slug: "signature-bites",
    image: "/images/finger-food-03.jpg",
    title: "Signature Bites",
    category: "Catering",
    description:
      "Signature bites carefully curated to elevate every gathering.",
  },
  {
    slug: "corporate-breakfast-box",
    image: "/images/corporate-iftar-box-01.jpg",
    title: "Corporate Breakfast Box",
    category: "Breakfast Boxes",
    description:
      "Thoughtfully curated breakfast boxes for corporate gatherings and events.",
  },
  {
    slug: "iftar-box",
    image: "/images/iftar-01.jpg",
    title: "Iftar Box",
    category: "Breakfast Boxes",
    description:
      "A beautifully curated Iftar box designed for meaningful Ramadan gatherings.",
  },
  {
    slug: "dessert-box",
    image: "/images/dessert-box-01.jpg",
    title: "Dessert Box",
    category: "Desserts & Drinks",
    description:
      "Elegant dessert boxes filled with delightful sweet selections.",
  },
  {
    slug: "dessert-and-drinks",
    image: "/images/dessert-drinks-box-01.jpg",
    title: "Dessert & Drinks",
    category: "Desserts & Drinks",
    description:
      "A refined combination of desserts and drinks for memorable occasions.",
  },
  {
    slug: "drinks-box",
    image: "/images/drinks-box-01.jpg",
    title: "Drinks Box",
    category: "Desserts & Drinks",
    description:
      "Beautifully presented drinks curated for special events and celebrations.",
  },
  {
    slug: "chocolate-box",
    image: "/images/chocolate-box-01.jpg",
    title: "Chocolate Box",
    category: "Sweet Gifts",
    description:
      "A beautifully presented chocolate box made for elegant gifting.",
  },
  {
    slug: "luxury-chocolate-box",
    image: "/images/chocolate-box-02.jpg",
    title: "Luxury Chocolate Box",
    category: "Sweet Gifts",
    description:
      "A luxurious chocolate collection curated for unforgettable gifting moments.",
  },
  {
    slug: "signature-chocolate",
    image: "/images/chocolate-01.jpg",
    title: "Signature Chocolate",
    category: "Sweet Gifts",
    description:
      "Signature DIJA Étoile chocolates created with an elegant presentation.",
  },
  {
    slug: "luxury-chocolate",
    image: "/images/chocolate-02.jpg",
    title: "Luxury Chocolate",
    category: "Sweet Gifts",
    description:
      "Premium chocolate creations designed for sophisticated gifting.",
  },
  {
    slug: "chocolate-gifts",
    image: "/images/chocolate-03.jpg",
    title: "Chocolate Gifts",
    category: "Sweet Gifts",
    description:
      "Beautiful chocolate gifts curated for special people and special moments.",
  },
  {
    slug: "custom-chocolates",
    image: "/images/chocolate-04.jpg",
    title: "Custom Chocolates",
    category: "Sweet Gifts",
    description:
      "Personalized chocolate creations made especially for your occasion.",
  },
  {
    slug: "custom-chocolate-favors",
    image: "/images/custom-chocolate-favors-01.jpg",
    title: "Custom Chocolate Favors",
    category: "Sweet Gifts",
    description:
      "Personalized chocolate favors designed to make celebrations even sweeter.",
  },
  {
    slug: "luxury-gift-box",
    image: "/images/gift-box-01.jpg",
    title: "Luxury Gift Box",
    category: "Gift Collections",
    description:
      "A luxurious curated gift box designed for unforgettable gifting.",
  },
  {
    slug: "premium-gift-box",
    image: "/images/gift-box-02.jpg",
    title: "Premium Gift Box",
    category: "Gift Collections",
    description:
      "A premium selection beautifully arranged for a refined gifting experience.",
  },
  {
    slug: "personalized-gift",
    image: "/images/gift-box-03.jpg",
    title: "Personalized Gift",
    category: "Gift Collections",
    description:
      "A personalized gift collection designed around your special moment.",
  },
  {
    slug: "elegant-gift-box",
    image: "/images/gift-box-04.jpg",
    title: "Elegant Gift Box",
    category: "Gift Collections",
    description:
      "An elegant gift box curated with beautiful details and thoughtful touches.",
  },
  {
    slug: "curated-gift",
    image: "/images/gift-box-05.jpg",
    title: "Curated Gift",
    category: "Gift Collections",
    description:
      "A carefully curated gift collection designed to make every moment shine.",
  },
  {
    slug: "signature-gift",
    image: "/images/gift-box-06.jpg",
    title: "Signature Gift",
    category: "Gift Collections",
    description:
      "A signature DIJA Étoile gift collection created for truly memorable occasions.",
  },
];

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return gallery.map((item) => ({
    slug: item.slug,
  }));
}

export default async function GallerySlugPage({ params }: PageProps) {
  const { slug } = await params;

  const item = gallery.find((galleryItem) => galleryItem.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--ivory)]">
      <header className="px-[5vw] py-7">
        <nav className="mx-auto flex h-[55px] max-w-[1280px] items-center justify-between">
          <Link href="/" className="block w-[105px] shrink-0">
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
              href="/#experiences"
              className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
            >
              Experiences
            </Link>

            <Link
              href="/#about"
              className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
            >
              About
            </Link>

            <Link
              href="/#gallery"
              className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
            >
              Gallery
            </Link>

            <Link
              href="/#contact"
              className="text-[10px] uppercase tracking-[0.18em] transition-colors hover:text-[var(--gold)]"
            >
              Contact
            </Link>
          </div>

          <Link
            href="/cart"
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.15em]"
          >
            <span className="hidden sm:block">My Selection</span>
            <span className="selection-count">0</span>
          </Link>
        </nav>
      </header>

      <section className="px-[6vw] pb-24 pt-12">
        <div className="mx-auto max-w-[1280px]">
          <Link
            href="/#gallery"
            className="mb-12 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[var(--brown)] transition-colors hover:text-[var(--gold)]"
          >
            ← Back to Gallery
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--cream)] lg:aspect-[4/4.8]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>

            <div className="lg:pl-10">
              <p className="eyebrow">{item.category}</p>

              <h1 className="mt-5 font-display text-[clamp(55px,7vw,95px)] font-medium leading-[0.88]">
                {item.title}
              </h1>

              <div className="mt-8 h-px w-20 bg-[var(--gold)]" />

              <p className="mt-8 max-w-[520px] text-sm leading-8 text-[var(--muted)]">
                {item.description}
              </p>

              <p className="mt-6 max-w-[520px] text-sm leading-8 text-[var(--muted)]">
                Every DIJA Étoile creation is thoughtfully curated to bring
                elegance, beauty and meaning to your special moments.
              </p>

              <Link
                href="/#contact"
                className="dija-button dija-button-primary mt-10 inline-flex"
              >
                Create Your Moment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--espresso)] px-[6vw] py-12 text-center text-white">
        <p className="font-display text-2xl">
          DIJA
          <span className="ml-2 text-[var(--gold)]">Étoile</span>
        </p>

        <p className="mt-3 text-[8px] uppercase tracking-[0.3em] text-[var(--gold)]">
          Make Every Moment Shine
        </p>

        <p className="mt-8 text-[9px] text-white/40">
          © 2026 DIJA Étoile. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
