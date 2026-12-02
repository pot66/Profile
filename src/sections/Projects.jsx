import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { filterProjectsByCategory, PROJECT_CATEGORIES } from '../utils/dataHelpers';

const CATEGORY_LABELS = {
  'All Projects': 'ทั้งหมด',
  'Other Projects': 'โปรเจกต์อื่น ๆ',
};

export default function Projects({ projects = [], onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(projects, selectedCategory),
    [projects, selectedCategory]
  );

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Featured Projects" />

        {/* Architectural dossier list or empty state */}
        {filteredProjects.length > 0 ? (
          <div className="divide-y divide-[#1E2942] border-b border-[#1E2942]">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#2E3D60] bg-[#0F1629] p-10 text-center">
            <p className="text-base font-semibold text-[#F8FAFC]">
              ยังไม่มีโปรเจกต์ในหมวดหมู่ &ldquo;{CATEGORY_LABELS[selectedCategory] || selectedCategory}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#94A3B8]">
              สามารถเพิ่มโปรเจกต์ใหม่ได้ตลอดเวลาในไฟล์ <code className="font-mono text-[#A78BFA]">src/data/projects.json</code>
            </p>
            {PROJECT_CATEGORIES.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All Projects')}
                className="mt-5 inline-flex min-h-10 items-center rounded-xl bg-[#7657E8] px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#6646D8]"
              >
                ดูโปรเจกต์ทั้งหมด
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
