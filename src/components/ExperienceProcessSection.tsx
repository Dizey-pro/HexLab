import {
  ArrowRight,
  Code2,
  Lightbulb,
  PenTool,
  Search,
  Send,
} from 'lucide-react';
import {
  EDUCATION,
  MANIFESTO,
  PROCESS_STEPS,
  SKILLS,
  type ProcessStep,
} from '../data/portfolio';

function renderProcessIcon(icon: ProcessStep['icon']) {
  const iconClass = 'h-4 w-4 text-[#F4F1EC]';
  switch (icon) {
    case 'search':
      return <Search className={iconClass} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'send':
      return <Send className={iconClass} aria-hidden="true" />;
  }
}

export function ExperienceProcessSection() {
  return (
    <section
      id="experience"
      className="border-b border-white/10 bg-[#050505] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Column 1: Education & Skills */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0B0B0D] p-6 sm:p-8 lg:col-span-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F1EC] uppercase">
                Education &amp; Skills
              </h2>

              <div className="mt-6">
                <h3 className="text-xs font-semibold tracking-wider text-[#D11D24] uppercase">
                  Education &amp; Focus
                </h3>
                <div className="mt-3 divide-y divide-white/10 border-t border-b border-white/10">
                  {EDUCATION.map((item) => (
                    <div key={item.title} className="py-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-sm font-semibold text-[#F4F1EC]">
                          {item.title}
                        </p>
                        <span className="shrink-0 text-xs font-medium text-[#D11D24] tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">
                        {item.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xs font-semibold tracking-wider text-[#D11D24] uppercase">
                  Core Capabilities
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {SKILLS.map((skill) => (
                    <div
                      key={skill}
                      className="border border-white/10 bg-[#111114] px-3 py-2 text-xs font-medium text-zinc-200"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: 5-Step Work Process */}
          <div
            id="process"
            className="border border-white/10 bg-[#0B0B0D] p-6 sm:p-8 lg:col-span-5"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F1EC] uppercase">
              Work Process
            </h2>

            <div className="relative mt-8 space-y-6">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.number}
                  className="relative flex items-start gap-4"
                >
                  {/* Step Index */}
                  <span className="font-display w-7 shrink-0 pt-2 text-lg font-bold text-[#D11D24] tabular-nums">
                    {step.number}
                  </span>

                  {/* Step Node & Vertical Connector */}
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D11D24]/60 bg-[#140708]">
                      {renderProcessIcon(step.icon)}
                    </div>
                    {index < PROCESS_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="mt-2 h-8 w-px bg-white/10"
                      />
                    )}
                  </div>

                  {/* Step Copy */}
                  <div className="pt-0.5">
                    <h3 className="text-xs font-semibold tracking-wider text-[#D11D24] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Crimson Manifesto Card */}
          <div className="flex flex-col justify-between border border-[#D11D24]/40 bg-gradient-to-br from-[#6B0B0F] via-[#3E0608] to-[#120405] p-6 sm:p-8 lg:col-span-3">
            <div>
              <span
                aria-hidden="true"
                className="font-serif block text-6xl leading-none text-[#F4F1EC]/75"
              >
                &ldquo;
              </span>
              <blockquote className="mt-3 text-xl leading-snug font-medium text-[#F4F1EC] sm:text-2xl">
                {MANIFESTO.quote}
              </blockquote>
              <p className="mt-6 font-serif text-2xl italic text-[#F4F1EC]/90">
                {MANIFESTO.signature}
              </p>
            </div>

            <div className="mt-10 border-t border-white/15 pt-5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F4F1EC] uppercase transition-colors hover:text-white"
              >
                <span>{MANIFESTO.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
