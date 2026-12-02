import { motion } from 'framer-motion';
import { ArrowDownRight, Compass, GraduationCap, Mail } from 'lucide-react';
import { getIconComponent } from '../utils/iconMap';
import {
  getActiveSocialLinks,
  getSocialHref,
  hasText,
  scrollToSection,
} from '../utils/dataHelpers';

export default function Hero({ profile, socialLinks = [] }) {
  const activeSocials = getActiveSocialLinks(socialLinks);
  const aboutParagraphs = Array.isArray(profile.aboutBio) ? profile.aboutBio : [];
  const hasAvailability = Boolean(
    profile.availability?.isOpen && hasText(profile.availability?.label)
  );

  const displayName = (profile.fullName || profile.firstName || profile.brand || '').trim();
  const educationDegree = profile.education?.major || profile.education?.degree || '';
  const university = profile.education?.university || '';
  const rawGreeting = (profile.greeting || '').trim();
  const greetingMatch = rawGreeting.match(/^(สวัสดี[^\s]*)\s+(.+)$/);
  const greetingPrefix = greetingMatch ? greetingMatch[1] : '';
  const highlightedName = greetingMatch ? greetingMatch[2] : rawGreeting;
  const hasRoleOrAvailability = hasText(profile.role) || hasAvailability;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
          className="grid items-center gap-10 border-b border-[#1E2942] pb-14 lg:grid-cols-12 lg:gap-14 lg:pb-16"
        >
          {/* Left: Identity, University, Bio, CTAs & Interests */}
          <div className="order-2 lg:order-1 lg:col-span-8">
            {hasRoleOrAvailability && (
              <div className="mb-5 flex flex-wrap items-center gap-4 font-mono text-xs">
                {hasText(profile.role) && (
                  <span className="inline-flex items-center gap-2 font-medium text-[#A78BFA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                    <span>{profile.role}</span>
                  </span>
                )}

                {hasAvailability && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-sans text-xs font-medium text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span>{profile.availability.label}</span>
                  </span>
                )}
              </div>
            )}

            {/* Crisp solid display H1 (no gradient clip-text) */}
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
              {greetingPrefix && <span className="text-[#CBD5E1]">{greetingPrefix} </span>}
              <span>{highlightedName}</span>
            </h1>

            {hasText(profile.tagline) && (
              <p className="mt-2 text-lg font-medium text-[#A78BFA] sm:text-xl">
                {profile.tagline}
              </p>
            )}

            {hasText(profile.fullName) && (
              <p className="mt-3 text-base font-semibold text-[#E2E8F0] sm:text-lg">
                {profile.fullName}
                {hasText(profile.nickname) && (
                  <span className="ml-2 font-normal text-[#94A3B8]">
                    ({profile.nickname})
                  </span>
                )}
              </p>
            )}

            {/* University & Degree */}
            {(hasText(university) || hasText(educationDegree)) && (
              <div className="mt-4 flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1E2942] bg-[#0F1629] text-[#A78BFA]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  {hasText(university) && (
                    <p className="text-sm font-semibold leading-snug text-[#F8FAFC] sm:text-base">
                      {university}
                    </p>
                  )}
                  {hasText(educationDegree) && (
                    <p className="mt-0.5 text-xs font-medium text-[#94A3B8] sm:text-sm">
                      {educationDegree}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Bio */}
            <div className="mt-6 max-w-[62ch] space-y-3 text-sm leading-[1.85] text-[#94A3B8] sm:text-[15.5px]">
              {hasText(profile.shortBio) && <p>{profile.shortBio}</p>}
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* CTAs & Social links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#6646D8]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>ติดต่อผม</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#2E3D60] bg-[#0F1629] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#A78BFA]/70 hover:text-[#A78BFA]"
              >
                <span>ดูผลงาน</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {activeSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 sm:ml-2">
                  {activeSocials.map((item) => {
                    const Icon = getIconComponent(item.icon);
                    const href = getSocialHref(item);
                    const isExternal = item.type === 'link';
                    return (
                      <a
                        key={item.id}
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={item.label}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#1E2942] bg-[#0F1629]/80 px-3.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC]"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Interests strip */}
            {Array.isArray(profile.interests) && profile.interests.length > 0 && (
              <div className="mt-8 border-t border-[#1E2942] pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#94A3B8]">
                    <Compass className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                    <span>ความสนใจ</span>
                  </span>
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-[#1E2942] bg-[#0F1629] px-3 py-1 text-xs font-medium text-[#E2E8F0]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Sculptural Portrait Frame */}
          <div className="order-1 lg:order-2 lg:col-span-4">
            <div className="mx-auto max-w-[260px] rounded-2xl border border-[#2E3D60]/80 bg-[#0F1629] p-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] sm:max-w-[290px] lg:max-w-none">
              <div className="overflow-hidden rounded-xl bg-[#090D1A]">
                <img
                  src={profile.avatar || '/images/profile/profile.jpg'}
                  alt={displayName}
                  width="480"
                  height="600"
                  className="aspect-[4/5] h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
