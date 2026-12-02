import { motion } from 'framer-motion';
import { Calendar, Eye, Maximize2 } from 'lucide-react';
import { formatDisplayDate } from '../utils/dataHelpers';

export default function CertificateCard({
  certificate,
  index = 0,
  onOpenImage,
  onOpenDetails,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.2) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E2942] bg-[#0F1629] transition-colors duration-200 hover:border-[#A78BFA]/55"
    >
      <button
        type="button"
        onClick={onOpenImage}
        aria-label={`View ${certificate.name} image`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1E2942] bg-[#090D1A] p-3"
      >
        <img
          src={certificate.image}
          alt={certificate.name}
          loading="lazy"
          className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[#2E3D60] bg-[#090D1A]/90 px-2.5 py-1 text-xs font-medium text-[#F8FAFC] backdrop-blur-xs">
          <Maximize2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
          <span>ขยายภาพ</span>
        </span>
        {certificate.category && (
          <span className="absolute left-3 top-3 rounded-lg border border-[#2E3D60] bg-[#090D1A]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#A78BFA]">
            {certificate.category}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8] tabular-nums">
          <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
          <span>{formatDisplayDate(certificate.issueDate)}</span>
        </div>

        <h3 className="font-display mt-2.5 text-base font-bold text-[#F8FAFC] sm:text-lg">
          {certificate.name}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#A78BFA]">
          {certificate.organization}
        </p>

        {certificate.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#94A3B8]">
            {certificate.description}
          </p>
        )}

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={onOpenDetails}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#2E3D60] bg-[#141D35] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#7657E8] hover:bg-[#7657E8]"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>ดูรายละเอียด</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
