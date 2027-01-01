import {
  Compass,
  FolderGit2,
  MessageSquareHeart,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";

const REASONS = [
  {
    icon: Compass,
    title: "Structured Learning Paths",
    description:
      "Every course is divided into clear weekly modules with stated learning objectives and recommended effort—no more bouncing between random tutorials.",
  },
  {
    icon: FolderGit2,
    title: "Hands-On Portfolio Projects",
    description:
      "Progress from focused coding exercises and quizzes to guided assignments and a final capstone project that demonstrates real engineering skills.",
  },
  {
    icon: Users,
    title: "Mentor-Led Feedback",
    description:
      "Instructors explain core concepts and mentors review selected submissions with actionable feedback tailored to your enrolled plan.",
  },
  {
    icon: Video,
    title: "Live & Recorded Flexibility",
    description:
      "Join scheduled live classes and revisit uploaded recordings (normally within 24–48 hours) with 6 months of post-course material access.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Policies",
    description:
      "Clear sample fee schedules, written installment terms, straightforward refund guidelines, and realistic expectations with no exaggerated claims.",
  },
  {
    icon: MessageSquareHeart,
    title: "Learner-First Support",
    description:
      "Get technical and admissions help Monday to Saturday, 9:30 AM to 6:30 PM IST—plus instant answers anytime from Albert AI.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="border-y border-slate-100 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Why Choose EduBridge
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Built Around Clarity, Practice, and Guidance
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Started in 2021 as a fictional weekend programming study group in
            Kolkata and formalised in 2022, EduBridge bridges the gap between
            free tutorials and job-ready project confidence.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:border-blue-200 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
