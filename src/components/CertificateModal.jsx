import { Award, Calendar, ExternalLink, Maximize2, X } from 'lucide-react';
import { useModalEffects } from '../hooks/useModalEffects';
import { formatDisplayDate, isValidExternalUrl } from '../utils/dataHelpers';

export default function CertificateModal({
  certificate,
  onClose,
  onOpenImage,
  disableEscape = false,
}) {
  useModalEffects(Boolean(certificate), disableEscape ? undefined : onClose);

  if (!certificate) return null;

  const hasCredential = isValidExternalUrl(certificate.credentialUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D1A]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#2E3D60] bg-[#0F1629] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between border-b border-[#1E2942] px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#A78BFA]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>{certificate.category || 'Certificate'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดรายละเอียดเกียรติบัตร"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E2942] bg-[#141D35] text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <button
            type="button"
            onClick={onOpenImage}
            className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1E2942] bg-[#090D1A]"
          >
            <img
              src={certificate.image}
              alt={certificate.name}
              className="h-full w-full object-contain"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[#2E3D60] bg-[#090D1A]/90 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]">
              <Maximize2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>ดูภาพเต็ม</span>
            </span>
          </button>

          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8] tabular-nums">
              <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
              <span>{formatDisplayDate(certificate.issueDate)}</span>
            </div>
            <h3
              id="certificate-modal-title"
              className="font-display mt-2 text-xl font-bold text-[#F8FAFC]"
            >
              {certificate.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#A78BFA]">
              {certificate.organization}
            </p>
            {certificate.description && (
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {certificate.description}
              </p>
            )}
          </div>

          {hasCredential && (
            <div className="pt-2">
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#7657E8] px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#6646D8]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>ตรวจสอบเอกสาร</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
