import { useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import Timeline from '../components/Timeline';
import { buildTimelineItems } from '../utils/dataHelpers';

export default function Experience({ education = [], experience = [] }) {
  const allItems = useMemo(
    () => buildTimelineItems(education, experience),
    [education, experience]
  );

  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(allItems.map((item) => item.type).filter(Boolean)));
    return ['All', ...types];
  }, [allItems]);

  const [selectedType, setSelectedType] = useState('All');

  const filteredItems = useMemo(() => {
    if (selectedType === 'All') return allItems;
    return allItems.filter((item) => item.type === selectedType);
  }, [allItems, selectedType]);

  return (
    <section id="experience" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex-1">
            <SectionHeader
              title="Experience & Education"
              description="ประวัติการศึกษาและประสบการณ์การพัฒนา ระบบรองรับทั้งข้อมูลการศึกษา การฝึกงาน การทำงาน เวิร์กชอป และกิจกรรมต่าง ๆ"
            />
          </div>

          {availableTypes.length > 2 && (
            <div className="flex flex-wrap gap-2 pb-1">
              {availableTypes.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`min-h-10 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#7657E8] bg-[#7657E8] text-[#F8FAFC]'
                        : 'border-[#1E2942] bg-[#0F1629] text-[#94A3B8] hover:border-[#A78BFA]/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {type === 'All' ? 'ทั้งหมด' : type}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <Timeline items={filteredItems} />
      </div>
    </section>
  );
}
