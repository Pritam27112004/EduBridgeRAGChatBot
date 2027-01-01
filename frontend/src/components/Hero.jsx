import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  TrendingUp,
} from "lucide-react";

export default function Hero({ onOpenAuth, onOpenAlbert }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              2027 Demonstration Intake · Fictional EdTech Platform
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Build Skills.{" "}
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Shape Your Future.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Learn in-demand technologies, gain practical experience, and
              prepare yourself for the opportunities of tomorrow.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 active:scale-[0.98]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98]"
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={() => onOpenAlbert()}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
              >
                <Bot className="h-4 w-4" />
                Ask Albert
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-200 pt-7 sm:grid-cols-3">
              {[
                { label: "5 Structured Tracks", sub: "10 to 20 weeks" },
                { label: "Live + Recorded", sub: "6-month LMS access" },
                { label: "Project-First", sub: "Guided capstone labs" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {stat.label}
                    </p>
                    <p className="text-xs text-slate-500">{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Educational Platform Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              {/* Main LMS Card Preview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-6">
                {/* Window Bar */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-medium text-slate-500">
                      EduBridge Learning Portal
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Active Cohort
                  </span>
                </div>

                {/* Progress Overview */}
                <div className="mt-5 rounded-xl bg-slate-900 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Current Track
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold">
                        Generative AI &amp; LLM Applications
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                      <Cpu className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>Module 9 · RAG Pipelines &amp; Vector DBs</span>
                      <span className="font-semibold text-teal-300">74%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-700">
                      <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-blue-400 to-teal-400" />
                    </div>
                  </div>
                </div>

                {/* Track Cards Grid */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <Code2 className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      MERN Full-Stack
                    </p>
                    <p className="text-[11px] text-slate-500">16 Weeks · Labs</p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                      <Terminal className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      DSA with Java
                    </p>
                    <p className="text-[11px] text-slate-500">
                      12 Weeks · Practice
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                      <TrendingUp className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      Data Science &amp; ML
                    </p>
                    <p className="text-[11px] text-slate-500">
                      20 Weeks · Projects
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                      <Layers className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      Cloud &amp; DevOps
                    </p>
                    <p className="text-[11px] text-slate-500">
                      10 Weeks · Docker
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Albert Assistant Card */}
              <div className="animate-float-slow absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl shadow-slate-900/10 sm:flex">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Albert AI Assistant
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Instant RAG answers from our docs
                  </p>
                </div>
              </div>

              {/* Floating Certificate Pill */}
              <div className="absolute -right-3 -top-4 hidden items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 shadow-lg shadow-emerald-900/5 sm:flex">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-900">
                  Completion Certificate Included
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
