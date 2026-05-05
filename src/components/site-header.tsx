import Image from "next/image";
import heroImage from "../../images/pexels_31522680.jpeg";

const navItems = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="relative overflow-hidden px-6 pb-20 pt-6 sm:px-8 lg:px-12">
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-grid bg-[length:36px_36px] opacity-40" />
      <div className="absolute right-[-5rem] top-12 -z-10 h-72 w-72 rounded-full bg-seafoam blur-3xl" />
      <div className="absolute left-[-4rem] top-44 -z-10 h-60 w-60 rounded-full bg-sand blur-3xl" />

      <div className="section-shell">
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 px-5 py-4 backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <a href="#" className="font-display text-2xl text-navy">
              BlueTide
            </a>

            <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-navy"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="inline-flex rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Book a Lesson
            </a>
          </div>

          <nav className="mt-4 flex items-center gap-4 overflow-x-auto border-t border-slate-200 pt-4 text-sm font-medium text-slate-600 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition hover:text-navy"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="grid gap-12 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              Swim lessons for kids, adults, and growing athletes
            </p>
            <h1 className="mt-8 font-display text-5xl leading-none text-navy sm:text-6xl lg:text-7xl">
              Learn to swim with vibecoding.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              A modern swimming studio offering professional coaching, welcoming
              energy, and tailored lessons that help every swimmer feel stronger
              in the water.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-slateBlue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-600"
              >
                Start Your Journey
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:border-slate-300"
              >
                Explore Programs
              </a>
            </div>

            <div className="mt-10 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/90 p-4 shadow-sm">
                <p className="font-display text-3xl text-navy">12+</p>
                <p className="mt-1">years guiding swimmers</p>
              </div>
              <div className="rounded-2xl bg-white/90 p-4 shadow-sm">
                <p className="font-display text-3xl text-navy">1:4</p>
                <p className="mt-1">small group ratio</p>
              </div>
              <div className="rounded-2xl bg-white/90 p-4 shadow-sm">
                <p className="font-display text-3xl text-navy">All Ages</p>
                <p className="mt-1">beginner to advanced</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-navy/10" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-4 shadow-float">
              <div className="relative aspect-[1/1] overflow-hidden rounded-[2rem] bg-mist sm:aspect-[5/4]">
                <Image
                  src={heroImage}
                  alt="A swim instructor supporting a child during a swimming lesson"
                  priority
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/15 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
