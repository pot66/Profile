import { Code2 } from 'lucide-react';
import pythonOriginalSvg from 'devicon/icons/python/python-original.svg';
import {
  ADAPTIVE_MONOCHROME_DEVICONS,
  extractDeviconBaseClass,
  getLucideIconOrNull,
  isDeviconValue,
  isValidDeviconClass,
} from '../utils/iconMap';

const SIZE_CLASSES = {
  xs: {
    font: 'text-[15px]',
    svg: 'h-3.5 w-3.5',
  },
  sm: {
    font: 'text-[20px]',
    svg: 'h-5 w-5',
  },
  md: {
    font: 'text-[24px]',
    svg: 'h-6 w-6',
  },
  lg: {
    font: 'text-[28px]',
    svg: 'h-7 w-7',
  },
};

const LIGHT_CONTRAST_DEVICONS = new Set(['devicon-javascript-plain']);

const LUCIDE_BRAND_TINTS = {
  'scan-eye': 'text-sky-600 dark:text-sky-400',
  activity: 'text-teal-600 dark:text-teal-400',
  sparkles: 'text-[#7657E8] dark:text-[#A78BFA]',
  'message-square-code': 'text-violet-600 dark:text-violet-400',
  bot: 'text-emerald-600 dark:text-emerald-400',
  hand: 'text-amber-600 dark:text-amber-400',
  mic: 'text-rose-500 dark:text-rose-400',
  box: 'text-indigo-600 dark:text-indigo-400',
};

export default function TechIcon({ icon, size = 'md', className = '' }) {
  const dimensions = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  if (isDeviconValue(icon)) {
    const baseClass = extractDeviconBaseClass(icon);
    const hasColored = /\bcolored\b/i.test(icon);

    if (!isValidDeviconClass(baseClass)) {
      return (
        <Code2
          aria-hidden="true"
          className={`${dimensions.svg} text-[#64748B] dark:text-[#A7B2C6] ${className}`}
        />
      );
    }

    // Use Devicon's official dual-tone SVG for Python (Blue & Yellow brand colors)
    if (baseClass.startsWith('devicon-python-') && hasColored) {
      return (
        <img
          src={pythonOriginalSvg}
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
          className={`${dimensions.svg} shrink-0 object-contain select-none ${className}`}
        />
      );
    }

    const isAdaptiveMono = ADAPTIVE_MONOCHROME_DEVICONS.has(baseClass);
    const needsLightContrast = LIGHT_CONTRAST_DEVICONS.has(baseClass);

    const colorClasses = isAdaptiveMono
      ? 'text-[#111827] dark:text-[#F8FAFC]'
      : hasColored
        ? 'colored'
        : 'text-[#7657E8] dark:text-[#A78BFA]';

    const contrastClasses = needsLightContrast
      ? 'drop-shadow-[0_1px_1px_rgba(17,24,39,0.28)] dark:drop-shadow-none'
      : '';

    return (
      <i
        aria-hidden="true"
        className={`${baseClass} ${colorClasses} ${contrastClasses} inline-flex items-center justify-center leading-none select-none ${dimensions.font} ${className}`}
      />
    );
  }

  const LucideIcon = getLucideIconOrNull(icon);
  if (LucideIcon) {
    const normalizedKey = String(icon).trim().toLowerCase();
    const tint =
      LUCIDE_BRAND_TINTS[normalizedKey] || 'text-[#7657E8] dark:text-[#A78BFA]';

    return (
      <LucideIcon
        aria-hidden="true"
        className={`${dimensions.svg} shrink-0 ${tint} ${className}`}
      />
    );
  }

  // Fallback icon when icon name is empty or unknown
  return (
    <Code2
      aria-hidden="true"
      className={`${dimensions.svg} shrink-0 text-[#64748B] dark:text-[#A7B2C6] ${className}`}
    />
  );
}
