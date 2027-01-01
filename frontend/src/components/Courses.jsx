import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Terminal,
  X,
} from "lucide-react";
import { COURSES } from "../data/siteData";

const COURSE_ICONS = {
  mern: Code2,
  "dsa-java": Terminal,
  "data-science-ml": BarChart3,
  "genai-llm": Cpu,
  "cloud-devops": Cloud,
};

const ACCENT_STYLES = {
  blue: {
    iconBg: "bg-blue-50 text-blue-600 border-blue-100",
    badge: "bg-blue-50 text-blue-700",
  },
  teal: {
    iconBg: "bg-teal-50 text-teal-600 border-teal-100",
    badge: "bg-teal-50 text-teal-700",
  },
  indigo: {
    iconBg: "bg-indigo-50 text-indigo-600 border-indigo-100",
    badge: "bg-indigo-50 text-indigo-700",
  },
  sky: {
    iconBg: "bg-sky-50 text-sky-600 border-sky-100",
    badge: "bg-sky-50 text-sky-700",
  },
  emerald: {
    iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
    badge: "bg-emerald-50 text-emerald-700",
  },
};

export default function Courses({ onAskAlbert }) {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <section id="courses" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Course Catalog · 2027 Intake
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Structured Programs Built for Real Skills
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Choose a guided path combining live instructor-led classes,
              recorded lessons, practical labs, and portfolio-ready capstone
              projects.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
            <span className="font-semibold text-slate-900">
              Flexible Installments:
            </span>{" "}
            60% / 40% option available on eligible courses
          </div>
        </div>

        {/* Courses Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => {
            const Icon = COURSE_ICONS[course.id] || Code2;
            const styles = ACCENT_STYLES[course.accent] || ACCENT_STYLES.blue;

            return (
              <article
                key={course.id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${styles.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles.badge}`}
                  >
                    {course.badge}
                  </span>
                </div>

                <div className="mt-5 flex-1">
                  <p className="text-xs font-medium text-slate-500">
                    {course.level}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {course.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {course.duration}
                  </div>
                  <p className="font-display text-xl font-extrabold text-slate-900">
                    {course.price}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-600 active:scale-[0.98]"
                >
                  Explore Course
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}

          {/* Advisor / Albert CTA Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-md">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <Bot className="h-6 w-6 text-white" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">
                Not sure which program fits you best?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-100">
                Ask Albert about prerequisites, curriculum details, installment
                plans, refund policies, or batch schedules — powered directly by
                our official EduBridge documents.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onAskAlbert(
                  "Which course should a beginner choose and what are the prerequisites?"
                )
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-50"
            >
              <Bot className="h-4 w-4" />
              Ask Albert to Compare
            </button>
          </div>
        </div>
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {selectedCourse.category} · {selectedCourse.level}
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course details"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                Duration: {selectedCourse.duration}
              </span>
              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                Fee: {selectedCourse.price} (fictional sample price)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {selectedCourse.shortDescription}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Format &amp; Prerequisites
                </h4>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedCourse.format}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  <span className="font-semibold text-slate-800">
                    Prerequisites:
                  </span>{" "}
                  {selectedCourse.prerequisites}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Curriculum Highlights
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedCourse.curriculum.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Learning Outcomes
                </h4>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedCourse.outcomes}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  const title = selectedCourse.title;
                  setSelectedCourse(null);
                  onAskAlbert(
                    `Tell me more about the ${title} course, including fees, curriculum, and prerequisites.`
                  );
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Bot className="h-4 w-4" />
                Ask Albert About This Course
              </button>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
