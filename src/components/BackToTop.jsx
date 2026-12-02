import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';

export default function BackToTop() {
  const { isScrolled: visible } = useScrollPosition(400);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="กลับขึ้นด้านบน"
      title="กลับขึ้นด้านบน"
      className={`fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#2E3D60] bg-[#0F1629]/95 text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/70 hover:bg-[#141D35] hover:text-[#A78BFA] ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
