import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import TechIcon from './TechIcon';
import { isValidExternalUrl } from '../utils/dataHelpers';
import { resolveTechIcon } from '../utils/iconMap';

export default function ProjectCard({ project, index = 0, onSelect }) {
  const hasGithub = isValidExternalUrl(project.github);
  const hasDemo = isValidExternalUrl(project.demo);
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const highlights = Array.isArray(project.features) ? project.features.slice(0, 2) : [];
  const orderLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2) }}
      className="group relative py-8 transition-colors sm:py-10"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left: Index, Metadata, Title, Description & Highlights */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-semibold text-[#64748B] tabular-nums">
              {orderLabel}
            </span>
            <span className="h-3 w-px bg-[#1E2942]" aria-hidden="true" />
            <span className="font-mono font-medium text-[#A78BFA]">
              {project.category}
            </span>
            {project.status && (
              <>
                <span className="h-1 w-1 rounded-full bg-[#2E3D60]" aria-hidden="true" />
                <span className="text-[#94A3B8]">{project.status}</span>
              </>
            )}
          </div>

          <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#A78BFA] sm:text-2xl">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
            {project.description}
          </p>

          {highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right: Unboxed Tech Stack + Actions */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5 lg:pt-1">
          {technologies.length > 0 && (
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                Stack &amp; Tools
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2942] bg-[#0F1629] px-2.5 py-1 text-xs font-medium text-[#E2E8F0]"
                  >
                    <TechIcon icon={resolveTechIcon(tech)} size="xs" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#2E3D60] bg-[#141D35] px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#7657E8] hover:bg-[#7657E8]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>ดูรายละเอียด</span>
            </button>

            {hasGithub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#1E2942] bg-[#0F1629] px-3.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {hasDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Live Demo`}
                title="Live Demo"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#1E2942] bg-[#0F1629] px-3.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
