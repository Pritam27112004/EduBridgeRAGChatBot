import { GraduationCap } from "lucide-react";
import { CONTACT_INFO, COURSES } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                Edu<span className="text-blue-400">Bridge</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Practical technology education with structured curricula, mentor
              guidance, and portfolio-focused capstone projects.
            </p>
            <p className="mt-4 rounded-lg border border-slate-800 bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-400">
              Fictional RAG demonstration platform. Reserved{" "}
              <code className="text-slate-300">.example</code> addresses and
              sample data are not a real operating company.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <a
                    href="#courses"
                    className="transition-colors hover:text-white"
                  >
                    {course.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#career-support"
                  className="transition-colors hover:text-white"
                >
                  Career Support
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Contact (Demo)
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>{CONTACT_INFO.admissionsEmail}</li>
              <li>{CONTACT_INFO.supportEmail}</li>
              <li>{CONTACT_INFO.phone}</li>
              <li className="text-xs leading-relaxed text-slate-500">
                {CONTACT_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2027 {CONTACT_INFO.company} (Fictional Demo Project).</p>
          <p>Powered by React, Tailwind CSS, FastAPI, LangChain &amp; ChromaDB</p>
        </div>
      </div>
    </footer>
  );
}
