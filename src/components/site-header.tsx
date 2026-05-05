import Image from "next/image";
import heroImage from "../../images/pexels_31522680.jpeg";

const navItems = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const heroTags = ["Private lessons", "Water confidence", "Technique clinics"];

const stats = [
  { value: "12+", label: "years guiding swimmers" },
  { value: "1:4", label: "small group ratio" },
  { value: "All Ages", label: "beginner to advanced" },
];

export function SiteHeader() {
  return (
    <header className="relative overflow-hidden px-6 pb-20 pt-6 sm:px-8 lg:px-12">
      <div className="absolute inset-x-0 top-0 -z-20 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.92),rgba(244,248,251,0.86)_42%,rgba(200,242,234,0.42)_72%,rgba(255,255,255,0.96)_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-grid bg-[length:36px_36px] opacity-40" />
      <div className="absolute right-[-5rem] top-12 -z-10 h-72 w-72 rounded-full bg-seafoam blur-3xl" />
      <div className="absolute left-[-4rem] top-44 -z-10 h-60 w-60 rounded-full bg-sand blur-3xl" />
      <div className="absolute right-24 top-40 -z-10 hidden h-40 w-40 rounded-full border border-white/60 bg-white/30 blur-2xl lg:block" />

      <div className="section-shell">
        <div className="rounded-[2rem] border border-white/70 bg-white/75 px-5 py-4 shadow-[0_18px_50px_rgba(13,27,42,0.08)] backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <a href="#" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-slateBlue to-cyan-400 text-lg font-bold text-white shadow-lg shadow-blue-200">
                B
              </span>
              <span>
                <span className="block font-display text-2xl font-extrabold leading-none tracking-[-0.03em] text-navy">
                  BlueTide
                </span>
                <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-500">
                  Swim Studio
                </span>
              </span>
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
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200/80 bg-white/85 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Swim lessons for kids, adults, and growing athletes
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {heroTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm ring-1 ring-slate-200/70"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mt-8 max-w-3xl font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.05em] text-navy sm:text-6xl lg:text-7xl">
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
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.75rem] border border-white/80 bg-white/90 p-4 shadow-sm shadow-slate-200/70"
                >
                  <p className="font-display text-3xl font-extrabold tracking-[-0.04em] text-navy">
                    {stat.value}
                  </p>
                  <p className="mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4 rounded-[1.75rem] border border-slate-200/80 bg-white/85 p-4 shadow-sm sm:max-w-lg">
              <div className="flex -space-x-3">
                <span className="h-10 w-10 rounded-full border-2 border-white bg-seafoam" />
                <span className="h-10 w-10 rounded-full border-2 border-white bg-sand" />
                <span className="h-10 w-10 rounded-full border-2 border-white bg-slateBlue/20" />
              </div>
              <p className="text-sm leading-6 text-slate-600">
                Trusted by families who want a calm, professional first step into the water.
              </p>
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-gradient-to-br from-slateBlue/15 to-navy/10" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white p-4 shadow-float">
              <div className="relative aspect-[1/1] overflow-hidden rounded-[2rem] bg-mist sm:aspect-[5/4]">
                <Image
                  src={heroImage}
                  alt="A swim instructor supporting a child during a swimming lesson"
                  priority
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-white/10" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/88 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 shadow-sm backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-slateBlue" />
                  Poolside coaching
                </div>
                <div className="absolute right-4 top-4 hidden rounded-[1.4rem] border border-white/45 bg-white/18 px-4 py-3 text-white shadow-lg backdrop-blur-md sm:block">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-white/75">
                    Availability
                  </p>
                  <div className="mt-2 flex items-end gap-3">
                    <p className="font-display text-3xl font-extrabold leading-none tracking-[-0.04em]">
                      18
                    </p>
                    <p className="pb-1 text-sm text-white/80">spots this week</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-[1.5rem] border border-white/40 bg-white/18 p-4 text-white backdrop-blur-md">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/80">
                    Hero program
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <p className="max-w-[14rem] font-display text-2xl font-extrabold leading-tight tracking-[-0.03em]">
                      Beginner sessions with real confidence gains.
                    </p>
                    <p className="text-right text-sm text-white/80">Safety-first</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
