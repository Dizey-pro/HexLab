import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import {BrandMark} from './BrandMark';
import {ProjectModal} from './ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'E-Commerce',
  'Fintech',
  'Hospitality',
  'EdTech',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="border-b border-white/10 bg-[#08080A] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F1EC] uppercase sm:text-4xl">
              Selected Projects
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Select a project to inspect case study details or open the live deployment.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 border border-white/10 bg-[#101012] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#D11D24] text-white'
                      : 'text-zinc-400 hover:text-[#F4F1EC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Project Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const hasImage = Boolean(project.image) && !failedImages[project.id];

            return (
              <article
                key={project.id}
                className="group flex flex-col border border-white/10 bg-[#0E0E10] transition-colors duration-200 hover:border-white/25"
              >
                {/* Clickable Image + Title to Open Case Study */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D24]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#141416]">
                    {hasImage ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [project.id]: true}))
                        }
                        className={`h-full w-full transition-transform duration-300 ease-out group-hover:brightness-110 ${
                          project.imageClassName ?? 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#141417] via-[#0B0B0D] to-[#26080B] p-6 text-center">
                        <BrandMark size={52} className="text-[#F4F1EC]" />
                        <p className="font-display text-2xl tracking-wide text-[#F4F1EC] uppercase">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Footer matching reference 01 / TITLE / SUBTITLE / → */}
                  <div className="flex w-full items-center justify-between gap-4 p-5">
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span className="font-display shrink-0 text-3xl leading-none font-bold text-[#D11D24] tabular-nums">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xl tracking-wide text-[#F4F1EC] uppercase">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-zinc-400">
                          {project.subtitle} · {project.year}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-zinc-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F4F1EC]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Direct Live Site Link Footer */}
                <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs">
                  <span className="text-zinc-500">
                    {project.stack.slice(0, 3).join(' · ')}
                  </span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-medium text-zinc-300 transition-colors hover:text-[#D11D24]"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
