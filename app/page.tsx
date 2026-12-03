import Link from "next/link";
import InsightsForm from "./insights-form";

const sectors = [
  "Finance",
  "Sales",
  "Marketing",
  "Journalism",
  "Events",
  "Product",
  "IT",
  "Design",
  "Policy & Public Affairs",
  "Communications / PR",
  "Research & Analytics",
  "Resources & Data",
  "HR",
  "Legal",
  "Education & Training",
  "Entrepreneurship",
];

const pillars = [
  {
    title: "Career paths",
    text: "See how roles progress from entry level to the C-suite, department by department.",
  },
  {
    title: "Skills that matter",
    text: "Learn which skills each role requires today, and which ones to build next.",
  },
  {
    title: "Real mentors",
    text: "Book short conversations with experienced professionals who have done the job.",
  },
];

const steps = [
  { number: "01", title: "Pick your sectors", text: "Choose the areas of work you are curious about." },
  { number: "02", title: "Choose your insights", text: "Tell us your level and what you want to learn." },
  { number: "03", title: "Get your guidance", text: "Receive tailored career paths, skills and next steps." },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-[linear-gradient(to_bottom,var(--color-ink)_0%,var(--color-ink)_70%,var(--color-stone)_100%)] px-6 pb-28 pt-24 text-paper sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-xs font-medium tracking-[0.3em] text-mist uppercase">
            Be guided by our mentors
          </p>
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-7xl">
            Choose the ideal career path <em className="text-sand">for you</em>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-mist">
            Practical guidance on corporate roles, the skills they need and the people who do
            them, for students and graduates moving into work.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#explore"
              className="w-full rounded-full bg-paper px-7 py-3 font-medium text-ink transition-colors hover:bg-sand focus:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:w-auto"
            >
              Explore careers
            </a>
            <a
              href="#how-it-works"
              className="w-full rounded-full border border-paper/30 px-7 py-3 font-medium text-paper transition-colors hover:bg-paper/10 sm:w-auto"
            >
              How it works
            </a>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-[linear-gradient(to_bottom,var(--color-stone)_0%,var(--color-paper)_18%)] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="rounded-3xl bg-paper p-8 shadow-sm ring-1 ring-ink/10">
              <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-clay" />
              <h2 className="mt-6 font-display text-2xl font-medium">{pillar.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium tracking-[0.3em] text-stone uppercase">How it works</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium tracking-tight sm:text-5xl">
            Three steps from curious to confident
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="border-t border-ink/20 pt-6">
                <span className="font-display text-sm text-clay">{step.number}</span>
                <h3 className="mt-2 text-xl font-medium">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Step 1: sectors */}
      <section id="explore" className="bg-sand/60 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <form>
            <fieldset>
              <legend className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Which sectors would you like to explore?
              </legend>
              <p className="mt-3 text-ink-soft">Pick as many as you like.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {sectors.map((sector) => (
                  <label
                    key={sector}
                    className="cursor-pointer rounded-full border border-ink/25 bg-paper px-4 py-2 text-base transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-clay"
                  >
                    <input type="checkbox" name="sectors" value={sector} className="sr-only" />
                    {sector}
                  </label>
                ))}
              </div>
              <label htmlFor="other-sector" className="mt-10 block text-lg">
                Any other?
              </label>
              <input
                id="other-sector"
                name="other-sector"
                type="text"
                placeholder="Write another sector"
                className="mt-2 w-full border-b-2 border-ink bg-transparent px-0 py-3 text-lg outline-none placeholder:text-stone focus:border-clay"
              />
            </fieldset>
          </form>
          <div className="mt-12 flex justify-end">
            <a
              href="#insights"
              className="rounded-full bg-ink px-7 py-3 font-medium text-paper transition-colors hover:bg-ink-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              Continue →
            </a>
          </div>
        </div>
      </section>

      {/* Step 2: insights */}
      <section id="insights" className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <InsightsForm />
          <p className="mt-12 text-sm text-stone">
            Curious who is behind this?{" "}
            <Link href="/about" className="underline underline-offset-4 hover:text-ink">
              Read about Project Zero
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
