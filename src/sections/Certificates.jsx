import { useMemo, useState } from 'react';
import { Award } from 'lucide-react';
import CertificateCard from '../components/CertificateCard';
import SectionHeader from '../components/SectionHeader';
import { sortCertificatesByDate } from '../utils/dataHelpers';

export default function Certificates({
  certificates = [],
  onOpenImage,
  onSelectCertificate,
}) {
  const [selectedCategory] = useState('All');
  const [sortOrder] = useState('desc');

  const filteredCertificates = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? certificates
        : certificates.filter((cert) => cert.category === selectedCategory);
    return sortCertificatesByDate(base, sortOrder);
  }, [certificates, selectedCategory, sortOrder]);

  const viewerImages = useMemo(
    () =>
      filteredCertificates.map((cert) => ({
        src: cert.image,
        caption: `${cert.name} — ${cert.organization}`,
      })),
    [filteredCertificates]
  );

  return (
    <section id="certificates" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Certificates & Achievements" />

        {filteredCertificates.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredCertificates.map((cert, idx) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                index={idx}
                onOpenImage={() => onOpenImage(viewerImages, idx)}
                onOpenDetails={() => onSelectCertificate(cert)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#2E3D60] bg-[#0F1629] p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E2942] bg-[#141D35] text-[#A78BFA]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-[#F8FAFC]">
              ยังไม่มีเกียรติบัตรที่เผยแพร่
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#94A3B8]">
              ส่วนนี้จะแสดงเฉพาะเกียรติบัตรที่ผ่านการตรวจสอบและเป็นความจริงเท่านั้น สามารถเพิ่มรายการและรูปภาพได้ที่ไฟล์{' '}
              <code className="font-mono text-[#A78BFA]">
                src/data/certificates.json
              </code>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
