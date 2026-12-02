import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import TechIcon from './TechIcon';
import { useModalEffects } from '../hooks/useModalEffects';
import { hasText, isValidExternalUrl } from '../utils/dataHelpers';
import { resolveTechIcon } from '../utils/iconMap';

export default function ProjectModal({ project, onClose }) {
  useModalEffects(Boolean(project), onClose);

  if (!project) return null;

  const hasGithub = isValidExternalUrl(project.github);
  const hasDemo = isValidExternalUrl(project.demo);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D1A]/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#2E3D60] bg-[#0F1629] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]"
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#1E2942] bg-[#0F1629]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono font-semibold text-[#A78BFA]">
              {project.category}
            </span>
            {project.status && (
              <>
                <span className="h-1 w-1 rounded-full bg-[#2E3D60]" aria-hidden="true" />
                <span className="text-[#94A3B8]">{project.status}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดรายละเอียดโปรเจกต์"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E2942] bg-[#141D35] text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="divide-y divide-[#1E2942] px-5 py-6 sm:px-8 sm:py-8">
          {/* Title, Summary & Links */}
          <div className="pb-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2.5 max-w-[62ch] text-base leading-relaxed text-[#94A3B8]">
                  {project.description}
                </p>
              </div>

              {(hasGithub || hasDemo) && (
                <div className="flex shrink-0 flex-wrap gap-2.5">
                  {hasGithub && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#2E3D60] bg-[#141D35] px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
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
                      className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#7657E8] px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#6646D8]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {!hasGithub && !hasDemo && (
              <p className="mt-4 inline-flex items-center rounded-lg border border-[#1E2942] bg-[#090D1A]/60 px-3 py-1.5 text-xs text-[#94A3B8]">
                สามารถเพิ่มลิงก์ GitHub และ Live Demo ได้ที่ไฟล์ <code className="mx-1 font-mono text-[#A78BFA]">src/data/projects.json</code>
              </p>
            )}
          </div>

          {/* Languages & Tools */}
          {Array.isArray(project.technologies) && project.technologies.length > 0 && (
            <div className="py-6">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>ภาษาและเครื่องมือที่ใช้</span>
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1E2942] bg-[#141D35] px-3 py-1.5 text-xs font-medium text-[#E2E8F0]"
                  >
                    <TechIcon icon={resolveTechIcon(tech)} size="xs" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Overview & Problem Statement */}
          {(hasText(project.overview) || hasText(project.problemStatement)) && (
            <div className="grid gap-6 py-7 md:grid-cols-2">
              {hasText(project.overview) && (
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>ภาพรวมโปรเจกต์</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {project.overview}
                  </p>
                </div>
              )}

              {hasText(project.problemStatement) && (
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                    <span>ปัญหาและที่มา</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {project.problemStatement}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Objectives & Key Features */}
          {((Array.isArray(project.objectives) && project.objectives.length > 0) ||
            (Array.isArray(project.features) && project.features.length > 0)) && (
            <div className="grid gap-6 py-7 md:grid-cols-2">
              {Array.isArray(project.objectives) && project.objectives.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    วัตถุประสงค์
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.objectives.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(project.features) && project.features.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    ฟีเจอร์หลัก
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Development Process */}
          {Array.isArray(project.developmentProcess) && project.developmentProcess.length > 0 && (
            <div className="py-7">
              <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                ขั้นตอนการพัฒนา
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {project.developmentProcess.map((stage) => (
                  <div
                    key={stage.step + stage.title}
                    className="border-l-2 border-[#7657E8] pl-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#A78BFA] tabular-nums">
                      ขั้นตอนที่ {stage.step}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-[#F8FAFC]">
                      {stage.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges & Solutions */}
          {((Array.isArray(project.challenges) && project.challenges.length > 0) ||
            (Array.isArray(project.solutions) && project.solutions.length > 0)) && (
            <div className="grid gap-6 pt-7 md:grid-cols-2">
              {project.challenges?.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                    ปัญหาที่พบ
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="text-sm leading-relaxed text-[#94A3B8]"
                      >
                        • {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.solutions?.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#A78BFA]">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    <span>แนวทางแก้ไข</span>
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.solutions.map((solution) => (
                      <li
                        key={solution}
                        className="text-sm leading-relaxed text-[#CBD5E1]"
                      >
                        • {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
