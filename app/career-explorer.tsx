"use client";

import { useRef, useState } from "react";
import { levels, sectors, skillFocuses } from "@/lib/careers";

type Errors = Partial<Record<"sectors" | "level" | "focus" | "mentor", string>>;

/**
 * Two-step guided form. It submits as a normal GET form to /results, so the
 * answers end up in the URL: results pages can be bookmarked and shared.
 */
export default function CareerExplorer() {
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const stepTwoRef = useRef<HTMLHeadingElement>(null);

  function readForm() {
    const data = new FormData(formRef.current!);
    return {
      sectors: data.getAll("sectors"),
      other: String(data.get("other") ?? "").trim(),
      level: data.get("level"),
      focus: data.get("focus"),
      mentor: data.get("mentor"),
    };
  }

  function validateStepOne() {
    const { sectors: chosen, other } = readForm();
    if (chosen.length === 0 && !other) {
      setErrors({ sectors: "Pick at least one sector, or write your own." });
      return false;
    }
    setErrors({});
    return true;
  }

  function goToStepTwo() {
    if (!validateStepOne()) return;
    setStep(2);
    requestAnimationFrame(() => {
      stepTwoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      stepTwoRef.current?.focus({ preventScroll: true });
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const { level, focus, mentor } = readForm();
    const next: Errors = {};
    if (!level) next.level = "Choose the level you are aiming for.";
    if (!focus) next.focus = "Choose which skills you want to see.";
    if (!mentor) next.mentor = "Let us know if you would like a mentor.";
    if (!validateStepOne() || Object.keys(next).length > 0) {
      event.preventDefault();
      setErrors((current) => ({ ...current, ...next }));
    }
  }

  // Clear a field's error as soon as the user answers it.
  function clearError(field: keyof Errors) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  return (
    <form ref={formRef} action="/results" method="get" noValidate onSubmit={handleSubmit}>
      <StepLabel current={step} />

      {/* Step 1: sectors. Hidden (not removed) on step 2 so its answers are still submitted. */}
      <div hidden={step !== 1}>
        <fieldset aria-describedby={errors.sectors ? "sectors-error" : undefined}>
          <legend className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Which sectors would you like to explore?
          </legend>
          <p className="mt-3 text-ink-soft">Pick as many as you like.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {sectors.map((sector) => (
              <label key={sector.id} className={chipClass}>
                <input
                  type="checkbox"
                  name="sectors"
                  value={sector.id}
                  className="sr-only"
                  onChange={() => clearError("sectors")}
                />
                {sector.name}
              </label>
            ))}
          </div>
          <label htmlFor="other-sector" className="mt-10 block text-lg">
            Any other?
          </label>
          <input
            id="other-sector"
            name="other"
            type="text"
            maxLength={60}
            placeholder="Write another sector"
            onChange={() => clearError("sectors")}
            className="mt-2 w-full border-b-2 border-ink bg-transparent px-0 py-3 text-lg outline-none placeholder:text-stone focus:border-clay"
          />
          <FieldError id="sectors-error" message={errors.sectors} />
        </fieldset>
        <div className="mt-12 flex justify-end">
          <button type="button" onClick={goToStepTwo} className={primaryButton}>
            Continue →
          </button>
        </div>
      </div>

      {/* Step 2: insights */}
      <div hidden={step !== 2}>
        <h2
          ref={stepTwoRef}
          tabIndex={-1}
          className="font-display text-3xl font-medium tracking-tight outline-none sm:text-4xl"
        >
          What insights would you like?
        </h2>

        <fieldset className="mt-10" aria-describedby={errors.level ? "level-error" : undefined}>
          <legend className="text-lg font-medium">Which level are you aiming for?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {levels.map((level) => (
              <label key={level.id} className={optionCardClass}>
                <input
                  type="radio"
                  name="level"
                  value={level.id}
                  className="h-5 w-5 accent-ink"
                  onChange={() => clearError("level")}
                />
                {level.label}
              </label>
            ))}
          </div>
          <FieldError id="level-error" message={errors.level} />
        </fieldset>

        <fieldset className="mt-10" aria-describedby={errors.focus ? "focus-error" : undefined}>
          <legend className="text-lg font-medium">Skills for the role</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {skillFocuses.map((focus) => (
              <label key={focus.id} className={optionCardClass}>
                <input
                  type="radio"
                  name="focus"
                  value={focus.id}
                  className="h-5 w-5 accent-ink"
                  onChange={() => clearError("focus")}
                />
                {focus.label}
              </label>
            ))}
          </div>
          <FieldError id="focus-error" message={errors.focus} />
        </fieldset>

        <label className={`mt-10 ${optionCardClass}`}>
          <input type="checkbox" name="trends" value="yes" className="h-5 w-5 accent-ink" />
          Include market trends
        </label>

        <fieldset className="mt-10" aria-describedby={errors.mentor ? "mentor-error" : undefined}>
          <legend className="text-lg font-medium">
            One-to-one mentor recommendations
            <span className="ml-2 rounded-full bg-clay px-2 py-0.5 text-xs font-medium tracking-wide text-paper uppercase">
              Premium
            </span>
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {["Yes", "No"].map((answer) => (
              <label key={answer} className={optionCardClass}>
                <input
                  type="radio"
                  name="mentor"
                  value={answer.toLowerCase()}
                  className="h-5 w-5 accent-ink"
                  onChange={() => clearError("mentor")}
                />
                {answer}
              </label>
            ))}
          </div>
          <FieldError id="mentor-error" message={errors.mentor} />
        </fieldset>

        <div className="mt-12 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="rounded-full border border-ink/30 px-7 py-3 font-medium transition-colors hover:bg-ink/5"
          >
            ← Back
          </button>
          <button type="submit" className={primaryButton}>
            See my career insights
          </button>
        </div>
      </div>
    </form>
  );
}

function StepLabel({ current }: { current: 1 | 2 }) {
  return (
    <div className="mb-8 flex items-center gap-3 text-sm text-stone" aria-live="polite">
      <span>Step {current} of 2</span>
      <span aria-hidden="true" className="flex gap-1.5">
        {[1, 2].map((n) => (
          <span key={n} className={`h-1.5 w-8 rounded-full ${n <= current ? "bg-ink" : "bg-ink/15"}`} />
        ))}
      </span>
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-4 text-sm font-medium text-clay">
      {message}
    </p>
  );
}

const chipClass =
  "cursor-pointer rounded-full border border-ink/25 bg-paper px-4 py-2 text-base transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-clay";

const optionCardClass =
  "flex cursor-pointer items-center gap-3 rounded-2xl border border-ink/20 bg-paper px-5 py-4 text-lg transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:ring-1 has-[:checked]:ring-ink";

const primaryButton =
  "rounded-full bg-ink px-7 py-3 font-medium text-paper transition-colors hover:bg-ink-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";
