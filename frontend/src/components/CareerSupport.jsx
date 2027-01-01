import {
  Briefcase,
  FileText,
  Info,
  MessageSquareCode,
  Search,
  UserCheck,
} from "lucide-react";

const SERVICES = [
  {
    icon: FileText,
    title: "Resume & Portfolio Reviews",
    description:
      "Get advisory feedback on clarity, project descriptions, GitHub presentation, and technical skill highlighting.",
  },
  {
    icon: MessageSquareCode,
    title: "Mock Interviews",
    description:
      "Practice technical fundamentals, DSA, project walkthroughs, and behavioural communication with mentors.",
  },
  {
    icon: Search,
    title: "Internship & Job Search Guidance",
    description:
      "Receive search strategies, vacancy awareness, and application preparation guidance tailored to entry-level roles.",
  },
  {
    icon: UserCheck,
    title: "Career Mentorship",
    description:
      "Plan your learning path, identify suitable roles, and organise a consistent interview-practice schedule.",
  },
];

export default function CareerSupport() {
  return (
    <section
      id="career-support"
      className="bg-slate-900 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Intro */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-3.5 py-1.5 text-xs font-semibold text-blue-300 ring-1 ring-inset ring-blue-400/30">
              <Briefcase className="h-3.5 w-3.5" />
              Career &amp; Placement Support
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Practical Preparation for Your Next Career Step
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Eligible packages include structured career-readiness support to
              help you present your skills, practise interviews, and navigate
              internship or job applications with confidence.
            </p>

            {/* Transparent Notice */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-700 bg-slate-800/80 p-4 text-xs leading-relaxed text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
              <p>
                <span className="font-semibold text-white">
                  Transparent Expectations:
                </span>{" "}
                Career support is guidance and preparation—EduBridge does not
                guarantee employment, salary, internships, or referrals. Hiring
                decisions are made solely by employers.
              </p>
            </div>
          </div>

          {/* Right Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6 backdrop-blur-xs transition-colors hover:border-blue-500/40 hover:bg-slate-800"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
