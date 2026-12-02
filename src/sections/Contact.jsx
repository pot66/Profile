import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderKanban,
  Send,
} from 'lucide-react';
import { getIconComponent } from '../utils/iconMap';
import {
  getActiveSocialLinks,
  getSocialHref,
  scrollToSection,
} from '../utils/dataHelpers';

export default function Contact({ socialLinks = [] }) {
  const [copiedId, setCopiedId] = useState('');
  const copyTimerRef = useRef(null);
  const activeChannels = getActiveSocialLinks(socialLinks);
  const emailChannel = activeChannels.find((item) => item.type === 'email');
  const emailHref = emailChannel ? getSocialHref(emailChannel) : '';

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 pt-8 pb-20 sm:pt-10 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-t border-[#1E2942] pt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left headline + CTAs */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              พร้อมร่วมงานและพัฒนาโปรเจกต์
            </h2>

            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#94A3B8]">
              เปิดรับโอกาสฝึกงานด้านพัฒนาซอฟต์แวร์ ตำแหน่ง Junior Developer รวมถึงโปรเจกต์ความร่วมมือด้าน Web Development และ AI
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {emailHref && (
                <a
                  href={emailHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#6646D8]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>ส่งอีเมล</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#2E3D60] bg-[#0F1629] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#A78BFA]/70 hover:text-[#A78BFA]"
              >
                <FolderKanban className="h-4 w-4" aria-hidden="true" />
                <span>ดูผลงานทั้งหมด</span>
              </button>
            </div>
          </div>

          {/* Right structured channels surface */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#1E2942] overflow-hidden rounded-2xl border border-[#1E2942] bg-[#0F1629]">
              {socialLinks.map((channel) => {
                const Icon = getIconComponent(channel.icon);
                const href = getSocialHref(channel);
                const isActive = Boolean(href);
                const isExternal = channel.type === 'link';
                const displayValue = channel.value || channel.url;

                if (isActive) {
                  return (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#141D35]/75 sm:px-6"
                    >
                      <a
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="flex min-w-0 flex-1 items-center gap-4"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E2942] bg-[#090D1A] text-[#A78BFA]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                            {channel.label}
                          </p>
                          <p className="truncate text-sm font-semibold text-[#F8FAFC] sm:text-base">
                            {displayValue}
                          </p>
                        </div>
                      </a>

                      <div className="flex shrink-0 items-center gap-2">
                        {(channel.type === 'email' || channel.type === 'phone') && (
                          <button
                            type="button"
                            onClick={() => handleCopy(channel.id, channel.value)}
                            aria-label={
                              channel.type === 'email'
                                ? 'คัดลอกอีเมล'
                                : 'คัดลอกเบอร์โทรศัพท์'
                            }
                            title={
                              copiedId === channel.id
                                ? 'คัดลอกแล้ว'
                                : channel.type === 'email'
                                  ? 'คัดลอกอีเมล'
                                  : 'คัดลอกเบอร์โทรศัพท์'
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2942] bg-[#141D35] text-[#94A3B8] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
                          >
                            {copiedId === channel.id ? (
                              <Check className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        )}
                        <a
                          href={href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          aria-label={`Open ${channel.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2942] bg-[#141D35] text-[#94A3B8] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={channel.id}
                    className="flex items-center justify-between gap-4 px-5 py-4 opacity-70 sm:px-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-dashed border-[#2E3D60] bg-[#090D1A] text-[#64748B]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#CBD5E1]">
                          {channel.label}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          ยังไม่ได้ตั้งค่า
                        </p>
                      </div>
                    </div>
                    <span className="rounded-lg border border-[#1E2942] bg-[#090D1A] px-2.5 py-1 font-mono text-[11px] text-[#64748B]">
                      social-links.json
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
