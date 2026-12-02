import TechIcon from './TechIcon';

export default function SkillCard({ skill }) {
  return (
    <div className="group flex items-center gap-3 rounded-xl border border-[#1E2942] bg-[#0F1629] px-3.5 py-2.5 transition-colors duration-200 hover:border-[#A78BFA]/55 hover:bg-[#141D35]">
      <TechIcon
        icon={skill.icon}
        size="sm"
        className="shrink-0 transition-transform duration-200 will-change-transform group-hover:scale-110"
      />
      <span className="truncate text-sm font-medium text-[#E2E8F0] group-hover:text-[#F8FAFC]">
        {skill.name}
      </span>
    </div>
  );
}
