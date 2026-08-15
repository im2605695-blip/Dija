import Link from "next/link";

const menu = [
  {
    title: "Product Management",
    ar: "إدارة المنتجات",
    desc: "Add, edit, organize products and prices",
    arDesc: "إضافة وتعديل المنتجات والأسعار والصور",
    icon: "📦",
    href: "/dashboard/products",
  },
  {
    title: "Order Center",
    ar: "مركز الطلبات",
    desc: "Track customer orders and delivery status",
    arDesc: "متابعة الطلبات وحالات التوصيل",
    icon: "🛒",
    href: "/dashboard/orders",
  },
  {
    title: "Collection Manager",
    ar: "إدارة الأقسام",
    desc: "Organize products into collections",
    arDesc: "تنظيم المنتجات داخل الأقسام",
    icon: "🗂",
    href: "/dashboard/categories",
  },
  {
    title: "Shipping Control",
    ar: "إدارة الشحن",
    desc: "Manage delivery fees and locations",
    arDesc: "تعديل أسعار ومناطق الشحن",
    icon: "🚚",
    href: "/dashboard/shipping",
  },
  {
    title: "Financial Dashboard",
    ar: "لوحة الحسابات",
    desc: "Revenue, expenses and profit reports",
    arDesc: "المبيعات والمصروفات والأرباح",
    icon: "💰",
    href: "/dashboard/finance",
  },
  {
    title: "Sales Analytics",
    ar: "تحليل المبيعات",
    desc: "Monthly and yearly performance",
    arDesc: "تقارير الأداء الشهرية والسنوية",
    icon: "📊",
    href: "/dashboard/analytics",
  },
  {
    title: "Media Library",
    ar: "مكتبة الصور",
    desc: "Upload and manage product images",
    arDesc: "رفع وإدارة صور المنتجات",
    icon: "🖼",
    href: "/dashboard/media",
  },
  {
    title: "Store Settings",
    ar: "إعدادات المتجر",
    desc: "Manage store information",
    arDesc: "التحكم في بيانات المتجر",
    icon: "⚙️",
    href: "/dashboard/settings",
  },
];


const stats = [
  {
    title: "Products",
    ar: "المنتجات",
    value: "0",
  },
  {
    title: "Orders",
    ar: "الطلبات",
    value: "0",
  },
  {
    title: "Revenue",
    ar: "المبيعات",
    value: "0 EGP",
  },
  {
    title: "Profit",
    ar: "الأرباح",
    value: "0 EGP",
  },
];


export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[var(--ivory)]">


      {/* TOP BAR */}

      <header className="bg-[var(--espresso)] px-6 py-6 text-white lg:px-12">

        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <div>
            <h1 className="font-display text-3xl">
              DIJA
              <span className="ml-2 text-[var(--gold)]">
                Étoile
              </span>
            </h1>

            <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[var(--gold)]">
              Merchant Dashboard
            </p>
          </div>


          <Link
            href="/"
            className="text-[10px] uppercase tracking-[0.2em] hover:text-[var(--gold)]"
          >
            View Store
          </Link>


        </div>

      </header>



      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">


        {/* TITLE */}

        <div className="mb-12">

          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">
            Welcome Back
          </p>


          <h2 className="mt-3 font-display text-5xl">
            لوحة التحكم
          </h2>


          <p className="mt-2 text-sm text-[var(--muted)]">
            Manage your store / إدارة متجرك بالكامل
          </p>

        </div>




        {/* STATS */}

        <div className="grid gap-5 md:grid-cols-4 mb-12">

          {stats.map((item)=>(
            <div
              key={item.title}
              className="bg-white border border-black/10 p-6"
            >

              <p className="text-[10px] uppercase tracking-widest text-[var(--muted)]">
                {item.title}
              </p>

              <p className="text-xs mt-1 text-[var(--gold)]">
                {item.ar}
              </p>


              <h3 className="mt-5 font-display text-4xl">
                {item.value}
              </h3>

            </div>
          ))}

        </div>




        {/* CARDS */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">


          {menu.map((item)=>(
            <Link
              href={item.href}
              key={item.title}
              className="
              group
              bg-white
              border
              border-black/10
              p-7
              min-h-[260px]
              transition
              hover:-translate-y-2
              hover:border-[var(--gold)]
              "
            >

              <div className="text-4xl">
                {item.icon}
              </div>


              <h3 className="mt-8 font-display text-2xl">
                {item.title}
              </h3>


              <p className="mt-1 text-sm text-[var(--gold)]">
                {item.ar}
              </p>


              <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
                {item.desc}
              </p>


              <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                {item.arDesc}
              </p>


              <p className="mt-7 text-[9px] uppercase tracking-[0.25em]">
                Open Section →
              </p>


            </Link>
          ))}


        </div>


      </section>


    </main>
  );
}