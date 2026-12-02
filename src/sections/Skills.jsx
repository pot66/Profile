import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SkillCard from '../components/SkillCard';
import { getIconComponent } from '../utils/iconMap';

export default function Skills({ skillGroups = [] }) {
  return (
    <section id="skills" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Skills & Technologies" />

        {/* 2-Column Capability Matrix */}
        <div className="divide-y divide-[#1E2942] border-b border-[#1E2942]">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = getIconComponent(group.icon);
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(groupIndex * 0.04, 0.16) }}
                className="grid gap-5 py-7 sm:py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="flex items-center gap-3 lg:col-span-3 lg:pt-1">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1E2942] bg-[#0F1629] text-[#A78BFA]">
                    <GroupIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                      {group.category}
                    </h3>
                    <p className="font-mono text-xs text-[#64748B] tabular-nums">
                      {group.items.length} items
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:col-span-9">
                  {group.items.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
