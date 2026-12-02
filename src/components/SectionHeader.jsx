/**
 * Consistent architectural section heading block used across portfolio sections.
 */
export default function SectionHeader({
  title,
  description,
  className = '',
}) {
  return (
    <div className={`border-b border-[#1E2942] pb-6 ${className}`}>
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
