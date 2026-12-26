import { useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { computeCardTilt } from '../utils/portfolioLogic';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = computeCardTilt(e.clientX, e.clientY, rect, 6.5);
    setTilt({ ...next, active: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative flex h-full flex-col rounded-2xl panel-glass-interactive p-5 will-change-transform"
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: tilt.active
          ? 'transform 90ms ease-out, border-color 180ms ease'
          : 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease',
      }}
    >
      {/* Dynamic subtle cursor sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(0, 212, 255, 0.11), transparent 55%)`,
        }}
      />

      <button
        type="button"
        onClick={() => onSelect(project)}
        data-cursor="project"
        className="relative flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] rounded-xl"
      >
        <ProjectPreview type={project.previewType} accent={project.accent} />

        <div className="mt-5 flex flex-1 flex-col">
          <p
            className={`text-xs font-medium truncate ${
              project.achievement ? 'text-cyan-300' : 'text-slate-400'
            }`}
          >
            {project.achievement ?? project.categories.filter((c) => c !== 'Featured').join(' · ')}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white group-hover:text-cyan-200 transition-colors">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-3">
            {project.description}
          </p>

          {/* Clean unboxed tech metadata separated by typographic dots */}
          <p className="mt-4 pt-3 border-t border-white/8 font-mono text-[11px] leading-relaxed text-slate-400">
            {project.techStack.slice(0, 5).join(' · ')}
            {project.techStack.length > 5 ? ` · +${project.techStack.length - 5}` : ''}
          </p>
        </div>
      </button>

      <div className="relative mt-4 flex items-center justify-between gap-4 border-t border-white/8 pt-3 text-xs font-medium">
        <button
          type="button"
          onClick={() => onSelect(project)}
          data-cursor="button"
          className="inline-flex items-center gap-1 text-cyan-300 hover:text-white transition-colors whitespace-nowrap"
        >
          <span>Case study</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            aria-label={`${project.title} GitHub repository`}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors whitespace-nowrap"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Code</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              aria-label={`${project.title} live link`}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
