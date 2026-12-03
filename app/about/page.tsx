import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Project Zero is an independent platform helping students and graduates understand corporate careers and take their first steps into work.",
};

const audiences = [
  { title: "Students", text: "Work out which roles fit your interests before you graduate." },
  { title: "Recent graduates", text: "Turn a degree into a first job with clear, practical next steps." },
  { title: "Young professionals", text: "Plan your next move, or a switch into a new department." },
];

const roadmap = [
  { label: "Now", text: "Career exploration by sector, seniority and skills." },
  { label: "Next", text: "Guides, templates and insights for every corporate department." },
  { label: "Later", text: "AI tools for CV reviews, cover letters and interview practice." },
  { label: "Future", text: "Short paid conversations with experienced mentors." },
];

export default function About() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 text-paper sm:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-medium tracking-[0.3em] text-mist uppercase">About</p>
          <h1 className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            The bridge between university and your first career
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist">
            Project Zero is an independent platform that makes the corporate world easier to
            understand. We explain what different roles actually involve, which skills they
            need and how people move between them.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Who it is for</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {audiences.map((audience) => (
              <article key={audience.title} className="rounded-3xl p-8 ring-1 ring-ink/10">
                <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-clay" />
                <h3 className="mt-6 text-xl font-medium">{audience.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{audience.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/60 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Where we are going</h2>
          <ol className="mt-10 space-y-6">
            {roadmap.map((item) => (
              <li key={item.label} className="flex flex-col gap-1 border-t border-ink/20 pt-6 sm:flex-row sm:gap-10">
                <span className="w-24 shrink-0 text-sm font-medium tracking-wide text-clay uppercase">
                  {item.label}
                </span>
                <p className="text-lg leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-medium tracking-tight">Ready to explore?</h2>
        <Link
          href="/#explore"
          className="mt-8 inline-block rounded-full bg-ink px-7 py-3 font-medium text-paper transition-colors hover:bg-ink-soft"
        >
          Explore careers
        </Link>
      </section>
    </main>
  );
}
