import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (!sectionIds || sectionIds.length === 0) return undefined;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    const handleEdgeScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      if (scrollTop < 40) {
        setActiveSection(sectionIds[0]);
        return;
      }
      const nearBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
