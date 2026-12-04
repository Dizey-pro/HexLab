import {ArrowDownRight, Globe} from 'lucide-react';
import {useState} from 'react';
import {METRICS, PROFILE} from '../data/portfolio';
import {BrandMark} from './BrandMark';

export function Hero() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505]"
    >
      {/* Subtle crimson editorial atmosphere behind subject & banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[#D11D24]/20 blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-6 pt-6 pb-0 lg:px-10 lg:pt-8">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
          <span>Web Designer · Digital Creator</span>
          <span>Available for Freelance</span>
        </div>

        {/* Hero Composition: Full-width PORTFOLIO behind the developer's head & shoulders */}
        <div className="relative mt-4">
          {/* Giant Crimson PORTFOLIO text positioned directly behind head & shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-0 flex justify-center overflow-hidden lg:absolute lg:inset-x-0 lg:top-0"
          >
            <span className="font-display block w-full bg-gradient-to-b from-[#E51E25] via-[#C8191E] to-[#3B0608] bg-clip-text text-center text-[clamp(4.75rem,16.5vw,13.75rem)] leading-[0.84] font-bold tracking-[-0.02em] text-transparent uppercase select-none">
              {PROFILE.heroEyebrow}
            </span>
          </div>

          {/* 3-Column Foreground Grid: Left (Intro) | Center (Developer) | Right (Tagline + Metrics) */}
          <div className="relative z-10 -mt-8 grid grid-cols-1 items-end gap-8 sm:-mt-12 lg:mt-0 lg:grid-cols-12 lg:gap-4">
            {/* Left Column: Intro, Name, Role, Bio (sits below P O R) */}
            <div className="order-2 pb-10 lg:order-1 lg:col-span-4 lg:pt-52 lg:pb-12">
              <p className="font-serif text-2xl italic text-[#F4F1EC] sm:text-3xl">
                {PROFILE.greeting}
              </p>

              <h1 className="mt-1 font-display text-6xl leading-[0.88] font-bold tracking-tight text-[#F4F1EC] uppercase sm:text-7xl">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
              </h1>

              <p className="mt-4 text-sm font-bold tracking-wide text-[#D11D24] uppercase sm:text-base">
                {PROFILE.role}
              </p>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-300">
                {PROFILE.bio}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-medium tracking-wider text-zinc-400 uppercase">
                <Globe className="h-3.5 w-3.5 text-[#D11D24]" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-[#D11D24] px-5 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors duration-150 hover:bg-[#b5171d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Selected Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center whitespace-nowrap border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F4F1EC] uppercase transition-colors duration-150 hover:border-white/50 hover:bg-white/5"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Center Column: Developer portrait rising up in front of PORTFOLIO */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:pt-4">
              <div className="relative flex w-full max-w-[380px] justify-center lg:max-w-[440px]">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="relative z-10 mx-auto max-h-[600px] w-auto object-contain object-top lg:max-h-[640px]"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-4 border border-white/10 bg-[#101012] p-8 text-center">
                    <BrandMark size={64} accent />
                    <p className="font-display text-2xl tracking-wide text-[#F4F1EC] uppercase">
                      {PROFILE.firstName} {PROFILE.lastName}
                    </p>
                  </div>
                )}

                {/* Seamless obsidian bottom fade into section divider */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent"
                />
              </div>
            </div>

            {/* Right Column: Tagline + Stacked Crimson Metrics (sits below L I O) */}
            <div className="order-3 flex flex-col justify-between gap-10 pb-10 lg:order-3 lg:col-span-3 lg:pt-52 lg:pb-12">
              <div className="flex items-start gap-3">
                <BrandMark size={22} accent className="mt-0.5 shrink-0" />
                <p className="max-w-[200px] text-xs leading-relaxed text-zinc-300">
                  {PROFILE.tagline}
                </p>
              </div>

              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center gap-4 py-4"
                  >
                    <span className="font-display w-14 shrink-0 text-4xl leading-none font-bold text-[#D11D24] tabular-nums">
                      {metric.value}
                    </span>
                    <span className="text-xs leading-snug font-medium tracking-wider text-zinc-300 uppercase">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
