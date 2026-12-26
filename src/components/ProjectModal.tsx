import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#03050a]/88 p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="panel-glass relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-cursor="button"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12">
              <p className="text-xs font-medium text-cyan-300">
                {project.categories.join(' · ')}
              </p>
              <h2
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
              {project.achievement && (
                <p className="mt-3 text-sm font-medium text-violet-300">{project.achievement}</p>
              )}
            </div>

            <div className="mt-6">
              <ProjectPreview type={project.previewType} accent={project.accent} />
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">Overview</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-white">Engineering Impact</h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {project.impact.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-display text-sm font-semibold text-white">Technology Stack</h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-300">
                  {project.techStack.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-4 py-2.5 text-xs font-semibold text-white hover:border-cyan-400/50 hover:bg-white/12 transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="button"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#00d4ff]/50 bg-[#00d4ff]/15 px-4 py-2.5 text-xs font-semibold text-cyan-100 hover:bg-[#00d4ff]/25 transition-colors"
                  >
                    <span>Open Live Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.linkedinUrl && (
                  <a
                    href={project.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="button"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#8b5cf6]/45 bg-[#8b5cf6]/14 px-4 py-2.5 text-xs font-semibold text-violet-200 hover:bg-[#8b5cf6]/24 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>Project Post</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
