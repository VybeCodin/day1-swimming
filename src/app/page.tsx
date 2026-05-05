import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const services = [
  {
    title: "Private Swim Lessons",
    description:
      "One-to-one coaching tailored to confidence, stroke basics, and water safety with clear weekly progress.",
  },
  {
    title: "Kids Group Sessions",
    description:
      "Small classes that keep the atmosphere playful while building strong technique and independent swimmers.",
  },
  {
    title: "Adult Confidence Coaching",
    description:
      "Supportive sessions for beginners, returning swimmers, and anyone ready to feel calm in the water again.",
  },
];

const highlights = [
  "Certified instructors with a calm, safety-first teaching style.",
  "Flexible lesson plans for beginners, families, and competitive swimmers.",
  "Warm, modern experience from first inquiry to your first pool session.",
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      <SiteHeader />

      <section id="services" className="bg-white px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Services"
            title="Structured swim coaching with a friendly pace."
            description="Every session is designed to balance technique, safety, and enjoyment so swimmers keep improving without losing confidence."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-[2rem] border border-slate-200 bg-mist p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-5 h-12 w-12 rounded-2xl bg-white shadow-sm">
                  <div className="flex h-full items-center justify-center text-xl text-slateBlue">
                    <span aria-hidden="true">~</span>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-sand px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About"
              title="A modern swim school built around confidence."
              description="BlueTide Swim Studio is for families and swimmers who want expert coaching without the pressure. We combine professional instruction with an atmosphere that feels welcoming, upbeat, and calm."
            />

            <div className="mt-8 space-y-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl bg-white/80 p-4 shadow-sm"
                >
                  <div className="mt-1 h-3 w-3 rounded-full bg-slateBlue" />
                  <p className="text-base leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-10 hidden h-24 w-24 rounded-full bg-seafoam blur-2xl lg:block" />
            <div className="relative rounded-[2.5rem] bg-white p-8 shadow-float">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[1.75rem] bg-mist p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                    Success rate
                  </p>
                  <p className="mt-3 font-display text-5xl font-extrabold tracking-[-0.05em] text-navy">
                    94%
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Swimmers report stronger confidence after their first month.
                  </p>
                </div>
                <div className="rounded-[1.75rem] bg-navy p-6 text-white">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-300">
                    Program style
                  </p>
                  <p className="mt-3 font-display text-3xl font-extrabold tracking-[-0.04em]">
                    Fun + Focused
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-200">
                    Playful energy backed by professional instruction.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-[1.75rem] border border-slate-200 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                  What families love
                </p>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  “The sessions feel organized and professional, but my child leaves smiling every time.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Book a lesson or ask about the right program."
              description="Tell us about the swimmer, experience level, and goals. We’ll recommend the best next step."
            />

            <div className="mt-8 rounded-[2rem] bg-mist p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                Studio Hours
              </p>
              <div className="mt-4 space-y-3 text-slate-700">
                <p>Monday to Friday: 7:00 AM - 7:00 PM</p>
                <p>Saturday: 8:00 AM - 4:00 PM</p>
                <p>Sunday: Family open swim on request</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
