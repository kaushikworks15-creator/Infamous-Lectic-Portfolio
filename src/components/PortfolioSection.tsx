import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  STUDIO_CONFIG,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/studioContent';
import { filterProjectsByCategory } from '../utils/portfolioFilter';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Brand Identity',
  'Digital Experience',
  'Art Direction',
];

interface PortfolioSectionProps {
  onInquireProject: (projectTitle: string) => void;
}

export function PortfolioSection({ onInquireProject }: PortfolioSectionProps) {
  const { portfolioSection } = STUDIO_CONFIG;
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [archiveOpen, setArchiveOpen] = useState(false);

  const visibleProjects = filterProjectsByCategory(
    portfolioSection.projects,
    selectedCategory
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
        setArchiveOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (activeProject || archiveOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject, archiveOpen]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#D6D2C7] pb-10 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
              {portfolioSection.label}
            </p>
            <h2
              id="work-heading"
              className="font-display mt-4 text-5xl leading-[0.95] font-semibold tracking-tight text-[#141413] uppercase md:text-6xl"
            >
              {portfolioSection.heading}
            </h2>
            <p className="mt-3 text-xs tracking-wide text-[#57544E]">
              {portfolioSection.note}
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center gap-6">
            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] ${
                      isActive
                        ? 'border-[#141413] bg-[#141413] text-[#F5F3ED]'
                        : 'border-[#D6D2C7] bg-transparent text-[#57544E] hover:border-[#141413] hover:text-[#141413]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setArchiveOpen(true)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border-b border-[#141413] pb-1 text-xs font-medium tracking-[0.15em] text-[#141413] uppercase transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
            >
              <span>{portfolioSection.viewAllLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-16 md:grid-cols-12 md:gap-y-20">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.05}
              className={
                selectedCategory === 'All'
                  ? project.gridClass
                  : 'md:col-span-6'
              }
            >
              <article className="group">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect project: ${project.title}`}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#141413]"
                >
                  <EditorialImage
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass={
                      selectedCategory === 'All'
                        ? project.aspectClass
                        : 'aspect-[4/3]'
                    }
                    imgClassName="group-hover:scale-[1.03]"
                  />

                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#D6D2C7] pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#141413] uppercase md:text-3xl">
                        {project.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#57544E]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.clientLabel}</span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#D6D2C7] text-[#141413] transition-colors duration-200 group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-[#F5F3ED]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/75 p-4 backdrop-blur-xs md:p-8"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#D6D2C7] bg-[#F5F3ED] p-6 md:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#D6D2C7] pb-6">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#57544E] uppercase">
                  {activeProject.category} · {activeProject.year} ·{' '}
                  {activeProject.clientLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#141413] uppercase md:text-5xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D6D2C7] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F3ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <EditorialImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 md:col-span-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                    Editorial Overview
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#2C2B28] md:text-base">
                    {activeProject.summary}
                  </p>

                  <p className="mt-6 text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                    Disciplines
                  </p>
                  <p className="mt-2 text-sm text-[#141413]">
                    {activeProject.scope.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-[#D6D2C7] pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeProject.title;
                      setActiveProject(null);
                      onInquireProject(`Similar to ${title}`);
                    }}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#141413] px-6 py-3 text-xs font-medium tracking-[0.15em] text-[#F5F3ED] uppercase transition-colors hover:bg-[#2F2E2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                  >
                    <span>Commission Similar Work</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {archiveOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/75 p-4 backdrop-blur-xs md:p-8"
          onClick={() => setArchiveOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-[#D6D2C7] bg-[#F5F3ED] p-6 md:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#D6D2C7] pb-6">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#57544E] uppercase">
                  Complete Index · Sample Commissions
                </p>
                <h3
                  id="archive-modal-title"
                  className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#141413] uppercase"
                >
                  All Studio Projects
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                aria-label="Close project archive"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D6D2C7] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F3ED]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#D6D2C7]">
              {portfolioSection.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-6 py-6 md:grid-cols-12"
                >
                  <div className="md:col-span-3">
                    <EditorialImage
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-xs text-[#57544E] tabular-nums">
                      0{idx + 1} · {project.category} · {project.year}
                    </p>
                    <h4 className="font-display mt-1 text-2xl font-semibold text-[#141413] uppercase">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#57544E]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex md:col-span-3 md:justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setArchiveOpen(false);
                        setActiveProject(project);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#141413] px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#141413] uppercase transition-colors hover:bg-[#141413] hover:text-[#F5F3ED]"
                    >
                      <span>View Case</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
