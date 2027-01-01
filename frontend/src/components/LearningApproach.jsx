import { BookOpen, Hammer, MessageCircle, Rocket } from "lucide-react";
import { INSTRUCTORS } from "../data/siteData";

const STEPS = [
  {
    step: "01",
    icon: BookOpen,
    title: "Concept-Led Instruction",
    description:
      "Instructors break down fundamentals, demonstrate practical implementations, and link every topic to real-world engineering use cases.",
  },
  {
    step: "02",
    icon: Hammer,
    title: "Guided Hands-On Practice",
    description:
      "Apply what you learn through coding exercises, quizzes, notebooks, and structured assignments inside the EduBridge LMS.",
  },
  {
    step: "03",
    icon: MessageCircle,
    title: "Mentor Review & Doubt Clearing",
    description:
      "Clarify concepts via discussion forums, Q&A sessions, or mentor office hours while receiving targeted improvement feedback.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Capstone & Completion",
    description:
      "Bring everything together in a final portfolio project and earn an EduBridge course completion certificate upon meeting requirements.",
  },
];

export default function LearningApproach() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
            Our Learning Approach
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            From Core Concepts to Shipped Projects
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A repeatable four-stage cycle designed to build lasting technical
            understanding and practical problem-solving habits.
          </p>
        </div>

        {/* 4 Steps */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-teal-600 shadow-xs ring-1 ring-slate-200">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-extrabold text-slate-200">
                  {step}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-bold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* Fictional Instructor Profiles */}
        <div className="mt-20">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Meet Our Demo Instructors &amp; Mentors
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Fictional staff profiles included in the EduBridge RAG
                knowledge base.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {INSTRUCTORS.map((person) => (
              <div
                key={person.name}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${person.color}`}
                >
                  {person.initials}
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-slate-900">
                    {person.name}
                  </h4>
                  <p className="text-xs font-semibold text-blue-600">
                    {person.role}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {person.experience}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {person.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
