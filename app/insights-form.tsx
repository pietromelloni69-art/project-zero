"use client";

import { useRef, useState } from "react";

const careerLevels = ["Entry level", "Manager level", "Leadership level", "C-level"];
const skillChoices = ["Skills required", "Skills to develop"];

export default function InsightsForm() {
  const [careerOpen, setCareerOpen] = useState(true);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const mentorRef = useRef<HTMLFieldSetElement>(null);

  function handleCareerChange() {
    setCareerOpen(false);
    setSkillsOpen(true);
  }

  function handleSkillsChange() {
    setSkillsOpen(false);
    requestAnimationFrame(() => {
      mentorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      mentorRef.current?.focus({ preventScroll: true });
    });
  }

  return (
    <div>
      <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">What insights would you like?</h2>

      <div className="mt-8 space-y-4">
        <div className="border-b border-ink/20 pb-4">
          <button
            type="button"
            aria-expanded={careerOpen}
            onClick={() => setCareerOpen((open) => !open)}
            className="flex w-full items-center justify-between text-left text-lg font-medium"
          >
            Career Paths
            <span aria-hidden="true">{careerOpen ? "−" : "+"}</span>
          </button>
          {careerOpen && (
            <div className="mt-4 space-y-3 pl-6">
              {careerLevels.map((level) => (
                <label key={level} className="flex items-center gap-3 text-lg">
                  <input
                    type="radio"
                    name="career-seniority"
                    value={level}
                    required
                    onChange={handleCareerChange}
                    className="h-5 w-5 accent-ink"
                  />
                  {level}
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="border-b border-ink/20 pb-4">
          <button
            type="button"
            aria-expanded={skillsOpen}
            onClick={() => setSkillsOpen((open) => !open)}
            className="flex w-full items-center justify-between text-left text-lg font-medium"
          >
            Skills for the role
            <span aria-hidden="true">{skillsOpen ? "−" : "+"}</span>
          </button>
          {skillsOpen && (
            <div className="mt-4 space-y-3 pl-6">
              {skillChoices.map((skillChoice) => (
                <label key={skillChoice} className="flex items-center gap-3 text-lg">
                  <input
                    type="radio"
                    name="skills-focus"
                    value={skillChoice}
                    required
                    onChange={handleSkillsChange}
                    className="h-5 w-5 accent-ink"
                  />
                  {skillChoice}
                </label>
              ))}
            </div>
          )}
        </div>

        <label className="flex items-center gap-3 text-lg">
          <input
            type="checkbox"
            name="insights"
            value="Market trends"
            className="h-5 w-5 accent-ink"
          />
          Market trends
        </label>

        <hr className="border-ink/20" />
        <fieldset
          ref={mentorRef}
          tabIndex={-1}
          className="space-y-3 outline-none"
        >
          <legend className="text-lg">
            One-to-one mentor recommendations
            <span className="ml-2 rounded-full bg-clay px-2 py-0.5 text-xs font-medium tracking-wide text-paper uppercase">
              Premium
            </span>
          </legend>
          <label className="flex items-center gap-3 text-lg">
            <input
              type="radio"
              name="mentor-recommendations"
              value="Yes"
              required
              className="h-5 w-5 accent-ink"
            />
            Yes
          </label>
          <label className="flex items-center gap-3 text-lg">
            <input
              type="radio"
              name="mentor-recommendations"
              value="No"
              required
              className="h-5 w-5 accent-ink"
            />
            No
          </label>
        </fieldset>
      </div>
    </div>
  );
}
