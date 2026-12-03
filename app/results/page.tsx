import type { Metadata } from "next";
import Link from "next/link";
import {
  findLevel,
  findSector,
  findSkillFocus,
  levels,
  type Sector,
} from "@/lib/careers";

export const metadata: Metadata = {
  title: "Your career insights",
  description: "Career paths, skills and market trends for the sectors you chose.",
};

// The page depends on the answers in the URL, so it is rendered on every request.
export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function asList(value: string | string[] | undefined) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function asText(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 60) ?? "";
}

export default async function Results({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  // Only accept answers we recognise: anything else in the URL is ignored.
  const chosenSectors = asList(params.sectors)
    .map(findSector)
    .filter((sector): sector is Sector => Boolean(sector));
  const otherSector = asText(params.other);
  const level = findLevel(asText(params.level));
  const focus = findSkillFocus(asText(params.focus));
  const showTrends = asText(params.trends) === "yes";
  const wantsMentor = asText(params.mentor) === "yes";

  if (chosenSectors.length === 0 && !otherSector) {
    return <NoAnswers />;
  }

  const summary = [
    ...chosenSectors.map((sector) => sector.name),
    ...(otherSector ? [otherSector] : []),
  ];

  return (
    <main>
      <section className="bg-ink px-6 py-20 text-paper sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-medium tracking-[0.3em] text-mist uppercase">Your career insights</p>
          <h1 className="mt-6 font-display text-4xl font-medium leading-tight tracking-[-0.02em] sm:text-6xl">
            {level
              ? `Your path to ${level.id === "c-level" ? "the C-suite" : level.label.toLowerCase()}`
              : "Your career paths"}
          </h1>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Sectors you chose">
            {summary.map((name) => (
              <li key={name} className="rounded-full border border-paper/25 px-4 py-1.5 text-sm">
                {name}
              </li>
            ))}
          </ul>
          {level && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist">{level.focus}</p>}
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8">
          {chosenSectors.map((sector) => (
            <SectorCard
              key={sector.id}
              sector={sector}
              levelId={level?.id}
              focusId={focus?.id}
              showTrends={showTrends}
            />
          ))}

          {otherSector && (
            <article className="rounded-3xl bg-sand/60 p-8">
              <h2 className="font-display text-3xl font-medium">{otherSector}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                We don&apos;t have a guide for this sector yet, but we&apos;ve noted the interest. In the
                meantime, look up people with this job title on LinkedIn and see how their careers
                progressed.
              </p>
            </article>
          )}

          {wantsMentor && (
            <article className="rounded-3xl bg-ink p-8 text-paper">
              <span className="rounded-full bg-clay px-2 py-0.5 text-xs font-medium tracking-wide uppercase">
                Premium
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium">Mentor matching is coming soon</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-mist">
                Soon you&apos;ll be able to book a short conversation with an experienced professional
                in {summary.length === 1 ? summary[0] : "these sectors"}.
              </p>
            </article>
          )}
        </div>
      </section>

      <section className="px-6 pb-24 text-center">
        <Link
          href="/#explore"
          className="inline-block rounded-full bg-ink px-7 py-3 font-medium text-paper transition-colors hover:bg-ink-soft"
        >
          Explore other careers
        </Link>
      </section>
    </main>
  );
}

function SectorCard({
  sector,
  levelId,
  focusId,
  showTrends,
}: {
  sector: Sector;
  levelId?: string;
  focusId?: string;
  showTrends: boolean;
}) {
  const skills = focusId === "develop" ? sector.skillsToDevelop : sector.skillsRequired;
  const skillsTitle = focusId === "develop" ? "Skills to develop" : "Skills required";

  return (
    <article className="rounded-3xl bg-paper p-8 ring-1 ring-ink/10 sm:p-10">
      <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-clay" />
      <h2 className="mt-6 font-display text-3xl font-medium">{sector.name}</h2>
      <p className="mt-2 text-lg leading-relaxed text-ink-soft">{sector.summary}</p>

      <h3 className="mt-10 text-sm font-medium tracking-wide text-stone uppercase">Career path</h3>
      <ol className="mt-4 grid gap-3 sm:grid-cols-4">
        {levels.map((level) => {
          const isTarget = level.id === levelId;
          return (
            <li
              key={level.id}
              aria-current={isTarget ? "step" : undefined}
              className={`rounded-2xl p-4 ${isTarget ? "bg-ink text-paper" : "bg-sand/60"}`}
            >
              <span className={`block text-xs ${isTarget ? "text-mist" : "text-stone"}`}>{level.label}</span>
              <span className="mt-1 block font-medium">{sector.roles[level.id]}</span>
            </li>
          );
        })}
      </ol>

      <div className={`mt-10 grid gap-10 ${showTrends ? "md:grid-cols-2" : ""}`}>
        <div>
          <h3 className="text-sm font-medium tracking-wide text-stone uppercase">{skillsTitle}</h3>
          <ul className="mt-4 space-y-2">
            {skills.map((skill) => (
              <li key={skill} className="flex gap-3">
                <span aria-hidden="true" className="text-clay">
                  ✓
                </span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
        {showTrends && (
          <div>
            <h3 className="text-sm font-medium tracking-wide text-stone uppercase">Market trends</h3>
            <ul className="mt-4 space-y-3">
              {sector.trends.map((trend) => (
                <li key={trend} className="leading-relaxed">
                  {trend}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

function NoAnswers() {
  return (
    <main className="px-6 py-32 text-center">
      <h1 className="font-display text-4xl font-medium">No answers yet</h1>
      <p className="mt-4 text-ink-soft">Pick a few sectors first and we&apos;ll show you where they lead.</p>
      <Link
        href="/#explore"
        className="mt-8 inline-block rounded-full bg-ink px-7 py-3 font-medium text-paper transition-colors hover:bg-ink-soft"
      >
        Start exploring
      </Link>
    </main>
  );
}
