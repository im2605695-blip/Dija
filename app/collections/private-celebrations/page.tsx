import Image from "next/image";
import Link from "next/link";

const items = [
  {
    image: "/images/engagement-favor-01.jpg",
    title: "Engagement Favors",
  },
  {
    image: "/images/wedding-favor-01.jpg",
    title: "Wedding Favors",
  },
  {
    image: "/images/birthday-favor-01.jpg",
    title: "Birthday Favors",
  },
  {
    image: "/images/newborn-favor-01.jpg",
    title: "Newborn Favors",
  },
  {
    image: "/images/graduation-favor-01.jpg",
    title: "Graduation Favors",
  },
];


export default function PrivateCelebrations() {
  return (
    <main className="min-h-screen bg-[var(--ivory)]">


      {/* HERO */}

      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">

        <Image
          src="/images/engagement-favor-01.jpg"
          alt="Private Celebrations"
          fill
          priority
          className="object-cover"
        />


        <div className="
          absolute inset-0
          bg-black/50
        "/>


        <div className="
          relative z-10
          max-w-4xl
          px-6
          text-center
          text-white
        ">

          <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">
            DIJA Étoile Collection
          </p>


          <h1 className="
            font-display
            text-[clamp(60px,8vw,110px)]
            leading-[0.85]
          ">
            Private

            <span className="
              block
              italic
              text-[var(--gold)]
            ">
              Celebrations
            </span>

          </h1>


          <p className="
            mx-auto
            mt-8
            max-w-xl
            text-sm
            leading-8
            text-white/80
          ">
            Elegant favors crafted to make
            your unforgettable moments shine.
          </p>


        </div>

      </section>



      {/* PRODUCTS */}


      <section className="section">

        <div className="container">


          <div className="mb-16 text-center">

            <p className="eyebrow">
              Explore Collection
            </p>


            <h2 className="
              mt-5
              font-display
              text-[clamp(50px,7vw,85px)]
            ">
              Beautiful details

              <span className="
                block
                italic
                text-[var(--gold)]
              ">
                for every moment.
              </span>

            </h2>


          </div>



          <div className="
            grid
            gap-6
            md:grid-cols-3
          ">


            {items.map((item)=>(
              
              <article
                key={item.title}
                className="
                  group
                  overflow-hidden
                  bg-[var(--cream)]
                "
              >

                <div className="
                  relative
                  aspect-[4/5]
                  overflow-hidden
                ">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                  />

                </div>


                <div className="p-7">

                  <h3 className="
                    font-display
                    text-3xl
                  ">
                    {item.title}
                  </h3>


                  <p className="
                    mt-4
                    text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-[var(--gold)]
                  ">
                    Explore →
                  </p>

                </div>


              </article>

            ))}


          </div>


        </div>


      </section>



      {/* CTA */}

      <section className="
        bg-[var(--espresso)]
        py-32
        text-center
        text-white
      ">


        <h2 className="
          font-display
          text-6xl
        ">

          Create your

          <span className="
            block
            italic
            text-[var(--gold)]
          ">
            perfect moment.
          </span>

        </h2>


        <Link
          href="/#contact"
          className="
            dija-button
            dija-button-primary
            mt-10
          "
        >
          Request Your Experience
        </Link>


      </section>


    </main>
  );
}