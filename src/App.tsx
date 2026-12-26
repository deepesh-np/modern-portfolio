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
      <div className="relative min-h-screen bg-[#f4f1ea] text-[#17181c]">
        {/* Persistent ambient Three.js sculptural orrery */}
        <CyberScene />

        {/* Desktop-only custom cursor */}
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
                {/* Left Column */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <p className="text-sm font-semibold text-[#9b672d]">{PROFILE.availability}</p>

                  <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-[#17181c] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
                    {PROFILE.displayName}
                  </h1>

                  <p className="mt-3 font-display text-xl font-medium text-[#154239] sm:text-2xl">
                    {PROFILE.designation}
                  </p>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3a3d45] sm:text-[1.05rem]">
                    {PROFILE.heroHeadline} {PROFILE.heroSummary}
                  </p>

                  <p className="mt-5 font-mono text-xs tracking-wide text-[#50545d]">
                    {PROFILE.heroTags.join(' · ')}
                  </p>

                  {/* Sharp, grounded, non-AI architectural buttons */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#projects"
                      data-cursor="button"
                      className="btn-editorial-primary inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
                    >
                      <span>View My Work</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#contact"
                      data-cursor="button"
                      className="btn-editorial-secondary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
                    >
                      <span>Contact Me</span>
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-[#50545d]">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      aria-label="GitHub profile"
                      className="inline-flex items-center gap-2 hover:text-[#154239] transition-colors"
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
                      className="inline-flex items-center gap-2 hover:text-[#154239] transition-colors"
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
                      className="inline-flex items-center gap-2 hover:text-[#154239] transition-colors"
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      <span>LeetCode</span>
                    </a>
                  </div>
                </motion.div>

                {/* Right Column: Dual-Identity Portrait Spotlight */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.97, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <PortraitReveal />
                </motion.div>
              </div>

              {/* Verified metrics strip below hero split */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-16 grid grid-cols-2 gap-6 border-t border-[#17181c]/14 pt-8 md:grid-cols-4"
              >
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <p className="font-display text-3xl font-semibold tabular-nums text-[#154239] sm:text-[2.1rem]">
                      {metric.value}
                    </p>
                    <p className="text-sm font-semibold text-[#17181c]">{metric.label}</p>
                    <p className="text-xs text-[#50545d]">{metric.detail}</p>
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-5"
                >
                  <p className="text-sm font-semibold text-[#9b672d]">About Me</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#17181c] sm:text-4xl">
                    Engineering reliable systems behind expressive interfaces.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#3a3d45]">
                    {PROFILE.aboutOverview}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#50545d]">
                    {PROFILE.resumeSummaryNote}
                  </p>

                  <div className="mt-8 overflow-hidden rounded-[6px] border border-[#17181c]/14 bg-[#2a2d32] shadow-[0_18px_40px_-24px_rgba(23,24,28,0.35)]">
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
                        <div className="flex h-full w-full items-center justify-center bg-[#154239]">
                          <span className="font-display text-lg text-[#faf8f4]">{PROFILE.fullName}</span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                        style={{
                          background: 'linear-gradient(to top, rgba(20,22,26,0.88), transparent)',
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 px-5 pb-4">
                        <p className="font-display text-sm font-semibold text-[#faf8f4]">
                          {PROFILE.fullName}
                        </p>
                        <p className="text-xs text-[#e5dfd3]">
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
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{ duration: 0.42, delay: idx * 0.05 }}
                      className="editorial-card rounded-[6px] p-6"
                    >
                      <span className="font-mono text-xs font-medium text-[#9b672d]">
                        {item.index}.
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#17181c]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3a3d45]">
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
                <p className="text-sm font-semibold text-[#9b672d]">Technical Skills</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#17181c] sm:text-4xl">
                  Built across full-stack engineering, AI systems, and core CS.
                </h2>
                <p className="mt-4 text-base text-[#3a3d45]">
                  Production tools and computer science foundations drawn directly from my engineering projects, internships, and resume.
                </p>
              </motion.div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {SKILL_GROUPS.map((group, idx) => {
                  const Icon = SKILL_ICON_MAP[group.id];
                  const iconStyle =
                    group.accent === 'purple'
                      ? 'text-[#9b672d] border-[#9b672d]/30 bg-[#9b672d]/8'
                      : group.accent === 'blue'
                        ? 'text-[#2c4a52] border-[#2c4a52]/28 bg-[#2c4a52]/8'
                        : 'text-[#154239] border-[#154239]/28 bg-[#154239]/8';

                  return (
                    <motion.article
                      key={group.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{ duration: 0.42, delay: idx * 0.04 }}
                      className="editorial-card flex flex-col rounded-[6px] p-6 hover:-translate-y-0.5"
                    >
                      <div className={`inline-flex h-10 w-10 items-center justify-center rounded-[4px] border ${iconStyle}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-[#17181c]">
                        {group.category}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#50545d]">
                        {group.summary}
                      </p>
                      <div className="mt-5 flex-1 border-t border-[#17181c]/10 pt-4">
                        <p className="font-mono text-xs leading-7 text-[#26282e]">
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
                  <p className="text-sm font-semibold text-[#9b672d]">Selected Projects</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#17181c] sm:text-4xl">
                    Real systems shipped across hackathons, internships, and research.
                  </h2>
                </motion.div>

                <p className="font-mono text-xs tabular-nums text-[#50545d]">
                  Showing {visibleProjects.length} of {PROJECTS.length} projects
                </p>
              </div>

              {/* Clean editorial bottom-underline filter tabs */}
              <div
                className="mt-8 flex flex-wrap items-center gap-6 border-b border-[#17181c]/14"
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
                      className={`relative whitespace-nowrap shrink-0 pb-3 text-sm font-semibold transition-colors ${
                        isActive ? 'text-[#154239]' : 'text-[#50545d] hover:text-[#17181c]'
                      }`}
                    >
                      {category}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-px h-[2px] bg-[#154239] transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_VIEWPORT}
                    transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2) }}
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
                <p className="text-sm font-semibold text-[#9b672d]">Experience &amp; Education</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#17181c] sm:text-4xl">
                  Academic rigor paired with production engineering.
                </h2>
              </motion.div>

              <div className="mt-12 grid gap-10 lg:grid-cols-2">
                {/* Experience Timeline */}
                <div>
                  <div className="flex items-center gap-2.5 text-[#17181c]">
                    <Briefcase className="h-5 w-5 text-[#154239]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-semibold">Experience</h3>
                  </div>

                  <div className="relative mt-6 space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[#154239]/28">
                    {EXPERIENCE.map((item) => (
                      <article key={item.id} className="editorial-card relative rounded-[6px] p-6">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-[#f4f1ea] bg-[#154239]"
                        />
                        <p className="font-mono text-xs font-medium tabular-nums text-[#9b672d]">
                          {item.period} · {item.focus}
                        </p>
                        <h4 className="mt-2 font-display text-xl font-semibold text-[#17181c]">
                          {item.role} — {item.company}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#50545d]">{item.location}</p>

                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3a3d45]">
                          {item.contributions.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#154239]/60" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#17181c]/10 pt-3">
                          <p className="font-mono text-[11px] text-[#50545d]">
                            {item.skills.join(' · ')}
                          </p>
                          {item.linkedinUrl && (
                            <a
                              href={item.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="link"
                              className="inline-flex items-center gap-1 border-b border-[#154239]/35 pb-0.5 text-xs font-semibold text-[#154239] hover:border-[#154239] transition-colors whitespace-nowrap"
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
                  <div className="flex items-center gap-2.5 text-[#17181c]">
                    <GraduationCap className="h-5 w-5 text-[#9b672d]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-semibold">Education</h3>
                  </div>

                  <div className="relative mt-6 space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[#9b672d]/32">
                    {EDUCATION.map((edu) => (
                      <article key={edu.id} className="editorial-card relative rounded-[6px] p-6">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-[#f4f1ea] bg-[#9b672d]"
                        />
                        <p className="font-mono text-xs font-medium tabular-nums text-[#154239]">
                          {edu.period} · {edu.score}
                        </p>
                        <h4 className="mt-2 font-display text-xl font-semibold text-[#17181c]">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-sm text-[#3a3d45]">
                          {edu.institution} · {edu.location}
                        </p>

                        {edu.coursework && (
                          <div className="mt-4 border-t border-[#17181c]/10 pt-3.5">
                            <p className="text-xs font-semibold text-[#50545d]">Core Coursework</p>
                            <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#3a3d45]">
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
                <div className="flex items-center gap-2.5 text-[#17181c]">
                  <Award className="h-5 w-5 text-[#154239]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold">
                    Honors, Achievements &amp; Certifications
                  </h3>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {ACHIEVEMENTS.map((ach) => (
                    <article
                      key={ach.id}
                      className="editorial-card flex flex-col justify-between rounded-[6px] p-6"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#9b672d]">{ach.tag}</p>
                        <h4 className="mt-2 font-display text-lg font-semibold text-[#17181c]">
                          {ach.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#3a3d45]">{ach.detail}</p>
                      </div>
                      {ach.url && (
                        <a
                          href={ach.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="link"
                          className="mt-4 inline-flex w-fit items-center gap-1 border-b border-[#154239]/35 pb-0.5 text-xs font-semibold text-[#154239] hover:border-[#154239] transition-colors"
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

        {/* Quiet editorial footer */}
        <footer className="relative z-10 border-t border-[#17181c]/12 bg-[#ebe6db]/85 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs font-medium text-[#50545d] sm:flex-row lg:px-8">
            <p>© {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.brand}</p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="hover:text-[#17181c] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="hover:text-[#17181c] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="hover:text-[#17181c] transition-colors"
              >
                LeetCode
              </a>
              <a
                href="#home"
                data-cursor="link"
                aria-label="Back to top"
                className="inline-flex items-center gap-1 text-[#154239] hover:text-[#17181c] transition-colors"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>

        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </MotionConfig>
  );
}
