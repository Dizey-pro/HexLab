import {ArrowUpRight, ExternalLink, X} from 'lucide-react';
import {useEffect} from 'react';
import type {ProjectItem} from '../data/portfolio';
import {BrandMark} from './BrandMark';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#0C0C0E] text-[#F4F1EC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0C0C0E]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="font-display text-base font-bold text-[#D11D24] tabular-nums">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F1EC] transition-colors hover:border-[#D11D24] hover:text-[#D11D24]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Visual */}
        <div className="overflow-hidden border-b border-white/10 bg-[#121215]">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className={`aspect-[16/10] w-full ${
                project.imageClassName ?? 'object-cover object-center'
              }`}
            />
          ) : (
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#141417] via-[#0B0B0D] to-[#230709] p-8 text-center">
              <BrandMark size={72} className="text-[#F4F1EC]" />
              <p className="font-display text-3xl tracking-wide uppercase">
                {project.title}
              </p>
              <p className="text-sm text-zinc-400">{project.subtitle}</p>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-3xl font-bold tracking-tight uppercase sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                {project.client} · {project.role}
              </p>
            </div>
            <p className="text-sm font-medium text-[#D11D24]">{project.metrics}</p>
          </div>

          <p className="mt-6 text-base leading-relaxed text-zinc-200">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                The Challenge
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                The Solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Deliverables
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                {project.deliverables.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Technology Stack
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap bg-[#D11D24] px-5 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#b5171d]"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 whitespace-nowrap border border-white/20 px-5 py-2.5 text-xs font-medium tracking-wide text-[#F4F1EC] uppercase transition-colors hover:border-white/50"
            >
              <span>Request Similar Project</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
