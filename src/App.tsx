import { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Terminal,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  HERO_METRICS,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
  type SkillGroup,
} from './data/portfolio';
import { filterProjects } from './utils/portfolioLogic';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { CyberScene } from './components/CyberScene';
import { Navbar } from './components/Navbar';
import { PortraitReveal } from './components/PortraitReveal';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';

const SKILL_ICON_MAP: Record<SkillGroup['id'], typeof Code2> = {
  languages: Terminal,
  web: Layers,
  databases: Database,
  ai: BrainCircuit,
  devops: Cloud,
  cs: Cpu,
};

const REVEAL_VIEWPORT = { once: true, amount: 'some' as const };

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory),
    [selectedCategory]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05070d] text-[#f1f5f9]">
        {/* Persistent ambient Three.js WebGL scene */}
        <CyberScene />

        {/* Desktop-only fluid custom cursor */}
        <CustomCursor />

        {/* Clean 3-zone top navigation bar */}
        <Navbar />

        <main className="relative z-10">
          {/* 1. HERO SECTION */}
          <section
            id="home"
            className="relative flex min-h-screen flex-col justify-center pt-20 pb-14 lg:pt-28 lg:pb-20"
          >
            <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
                {/* Left Column: Identity & Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <p className="text-sm font-medium text-cyan-300">{PROFILE.availability}</p>

                  <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
                    <span className="accent-gradient-text">{PROFILE.displayName}</span>
                  </h1>

                  <p className="mt-3 font-display text-xl font-medium text-slate-200 sm:text-2xl">
                    {PROFILE.designation}
                  </p>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
                    {PROFILE.heroHeadline} {PROFILE.heroSummary}
                  </p>

                  <p className="mt-5 font-mono text-xs tracking-wide text-slate-400">
                    {PROFILE.heroTags.join(' · ')}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#projects"
                      data-cursor="button"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] px-6 py-3.5 text-sm font-semibold text-[#05070d] shadow-[0_12px_36px_-10px_rgba(0,212,255,0.45)] transition-transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>View My Work</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#contact"
                      data-cursor="button"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/18 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10 whitespace-nowrap"
                    >
                      <span>Contact Me</span>
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-400">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      aria-label="GitHub profile"
                      className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      aria-label="LinkedIn profile"
                      className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={PROFILE.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      aria-label="LeetCode profile"
                      className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      <span>LeetCode</span>
                    </a>
                  </div>
                </motion.div>

                {/* Right Column: Signature Dual-Identity Spotlight Reveal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <PortraitReveal />
                </motion.div>
              </div>

              {/* Full-width verified metrics strip below hero split */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4"
              >
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <p className="font-display text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="text-sm font-medium text-slate-300">{metric.label}</p>
                    <p className="text-xs text-slate-400">{metric.detail}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="hairline-divider" />
          </div>

          {/* 2. ABOUT SECTION */}
          <section id="about" className="py-24 lg:py-28">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.55 }}
                  className="lg:col-span-5"
                >
                  <p className="text-sm font-medium text-cyan-300">About Me</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Engineering reliable systems behind expressive interfaces.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-slate-300">
                    {PROFILE.aboutOverview}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {PROFILE.resumeSummaryNote}
                  </p>

                  {/* Grounded secondary character showcase */}
                  <div className="mt-8 overflow-hidden rounded-2xl border border-white/12 bg-[#0b0f1a]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      {!aboutImgFailed ? (
                        <img
                          src={PROFILE.primaryPortrait}
                          alt="Deepesh Narayan Prasad professional 3D illustration"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => setAboutImgFailed(true)}
                          className="h-full w-full object-cover object-[50%_20%]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0f1629] to-[#05070d]">
                          <span className="font-display text-lg text-slate-200">{PROFILE.fullName}</span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                        style={{
                          background: 'linear-gradient(to top, rgba(5,7,13,0.92), transparent)',
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 px-5 pb-4">
                        <p className="font-display text-sm font-semibold text-white">
                          {PROFILE.fullName}
                        </p>
                        <p className="text-xs text-slate-300">
                          {PROFILE.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:pt-10">
                  {ABOUT_HIGHLIGHTS.map((item, idx) => (
                    <motion.article
                      key={item.index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      className="panel-glass-interactive rounded-2xl p-6"
                    >
                      <span className="font-mono text-xs font-medium text-cyan-300">
                        {item.index}.
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="hairline-divider" />
          </div>

          {/* 3. SKILLS SECTION */}
          <section id="skills" className="py-24 lg:py-28">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <p className="text-sm font-medium text-cyan-300">Technical Skills</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Built across full-stack engineering, AI systems, and core CS.
                </h2>
                <p className="mt-4 text-base text-slate-300">
                  Production tools and computer science foundations drawn directly from my engineering projects, internships, and resume.
                </p>
              </motion.div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {SKILL_GROUPS.map((group, idx) => {
                  const Icon = SKILL_ICON_MAP[group.id];
                  const accentClass =
                    group.accent === 'purple'
                      ? 'text-violet-300 border-violet-400/30 bg-violet-500/12'
                      : group.accent === 'blue'
                        ? 'text-sky-300 border-sky-400/30 bg-sky-500/12'
                        : 'text-cyan-300 border-cyan-400/30 bg-cyan-500/12';

                  return (
                    <motion.article
                      key={group.id}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                      className="group panel-glass-interactive flex flex-col rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accentClass}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-white">
                        {group.category}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {group.summary}
                      </p>
                      <div className="mt-5 flex-1 border-t border-white/8 pt-4">
                        <p className="font-mono text-xs leading-7 text-slate-200">
                          {group.skills.join(' · ')}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="hairline-divider" />
          </div>

          {/* 4. PROJECTS SECTION */}
          <section id="projects" className="py-24 lg:py-28">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.5 }}
                  className="max-w-2xl"
                >
                  <p className="text-sm font-medium text-cyan-300">Selected Projects</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Real systems shipped across hackathons, internships, and research.
                  </h2>
                </motion.div>

                <p className="font-mono text-xs tabular-nums text-slate-400">
                  Showing {visibleProjects.length} of {PROJECTS.length} projects
                </p>
              </div>

              {/* Interactive segmented category filter tabs */}
              <div
                className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0a0f1c]/88 p-1.5 w-fit max-w-full"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      data-cursor="button"
                      className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#00d4ff]/20 to-[#8b5cf6]/25 text-white border border-[#00d4ff]/45'
                          : 'text-slate-400 hover:text-white border border-transparent'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_VIEWPORT}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
                  >
                    <ProjectCard project={project} onSelect={setActiveProject} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="hairline-divider" />
          </div>

          {/* 5. EXPERIENCE, EDUCATION & ACHIEVEMENTS */}
          <section id="education" className="py-24 lg:py-28">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <p className="text-sm font-medium text-cyan-300">Experience &amp; Education</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Academic rigor paired with production engineering.
                </h2>
              </motion.div>

              <div className="mt-12 grid gap-10 lg:grid-cols-2">
                {/* Experience Timeline */}
                <div>
                  <div className="flex items-center gap-2.5 text-slate-200">
                    <Briefcase className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold">Experience</h3>
                  </div>

                  <div className="relative mt-6 space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-violet-500/40 before:to-transparent">
                    {EXPERIENCE.map((item) => (
                      <article key={item.id} className="panel-glass relative rounded-2xl p-6">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-[#05070d] bg-cyan-400"
                        />
                        <p className="font-mono text-xs tabular-nums text-cyan-300">
                          {item.period} · {item.focus}
                        </p>
                        <h4 className="mt-2 font-display text-lg font-semibold text-white">
                          {item.role} — {item.company}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-400">{item.location}</p>

                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                          {item.contributions.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3">
                          <p className="font-mono text-[11px] text-slate-400">
                            {item.skills.join(' · ')}
                          </p>
                          {item.linkedinUrl && (
                            <a
                              href={item.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="link"
                              className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-white transition-colors whitespace-nowrap"
                            >
                              <span>Internship post</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Education Timeline */}
                <div>
                  <div className="flex items-center gap-2.5 text-slate-200">
                    <GraduationCap className="h-5 w-5 text-violet-400" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold">Education</h3>
                  </div>

                  <div className="relative mt-6 space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-violet-400/60 before:via-cyan-500/40 before:to-transparent">
                    {EDUCATION.map((edu) => (
                      <article key={edu.id} className="panel-glass relative rounded-2xl p-6">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-[#05070d] bg-violet-400"
                        />
                        <p className="font-mono text-xs tabular-nums text-violet-300">
                          {edu.period} · {edu.score}
                        </p>
                        <h4 className="mt-2 font-display text-lg font-semibold text-white">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-sm text-slate-300">
                          {edu.institution} · {edu.location}
                        </p>

                        {edu.coursework && (
                          <div className="mt-4 border-t border-white/8 pt-3.5">
                            <p className="text-xs font-medium text-slate-400">Core Coursework</p>
                            <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-300">
                              {edu.coursework.join(' · ')}
                            </p>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              {/* Honors, Achievements & Certifications */}
              <div className="mt-16">
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Award className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold">
                    Honors, Achievements &amp; Certifications
                  </h3>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {ACHIEVEMENTS.map((ach) => (
                    <article
                      key={ach.id}
                      className="panel-glass-interactive flex flex-col justify-between rounded-2xl p-6"
                    >
                      <div>
                        <p className="text-xs font-medium text-cyan-300">{ach.tag}</p>
                        <h4 className="mt-2 font-display text-base font-semibold text-white">
                          {ach.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">{ach.detail}</p>
                      </div>
                      {ach.url && (
                        <a
                          href={ach.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="link"
                          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors w-fit"
                        >
                          <span>{ach.urlLabel ?? 'View link'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="hairline-divider" />
          </div>

          {/* 6. CONTACT SECTION */}
          <ContactSection />
        </main>

        {/* Minimal quiet footer */}
        <footer className="relative z-10 border-t border-white/10 bg-[#05070d]/92 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-400 sm:flex-row lg:px-8">
            <p>© {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.brand}</p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="hover:text-white transition-colors"
              >
                LeetCode
              </a>
              <a
                href="#home"
                data-cursor="link"
                aria-label="Back to top"
                className="inline-flex items-center gap-1 text-cyan-300 hover:text-white transition-colors"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>

        {/* Fullscreen project case study dialog */}
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </MotionConfig>
  );
}
