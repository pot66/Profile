import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';

function getTypeIcon(type = '') {
  if (/education/i.test(type)) return GraduationCap;
  if (/internship|work/i.test(type)) return Briefcase;
  return Sparkles;
}

export default function Timeline({ items = [] }) {
  return (
    <div className="divide-y divide-[#1E2942] border-b border-[#1E2942]">
      {items.map((item, idx) => {
        const Icon = getTypeIcon(item.type);
        return (
          <motion.article
            key={item.id || `${item.organization}-${idx}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.2) }}
            className="grid gap-4 py-8 sm:py-9 md:grid-cols-12 md:gap-8"
          >
            {/* Left rail: Period & Category */}
            <div className="md:col-span-4">
              <div className="flex flex-wrap items-center gap-2.5 md:flex-col md:items-start md:gap-2">
                <span className="font-mono text-sm font-semibold text-[#A78BFA] tabular-nums">
                  {item.year}
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                  <Icon className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  <span>{item.type}</span>
                </span>
              </div>
            </div>

            {/* Right detail column */}
            <div className="md:col-span-8">
              <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                {item.position}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#A78BFA]">
                {item.organization}
              </p>

              {item.description && (
                <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              )}

              {Array.isArray(item.responsibilities) && item.responsibilities.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              )}

              {Array.isArray(item.skillsGained) && item.skillsGained.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.skillsGained.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#1E2942] bg-[#0F1629] px-2.5 py-1 text-xs font-medium text-[#E2E8F0]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
