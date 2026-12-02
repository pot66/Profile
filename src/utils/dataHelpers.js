export { NAV_ITEMS, PROJECT_CATEGORIES } from './constants';

export function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidExternalUrl(value) {
  if (!hasText(value)) return false;
  return /^https?:\/\//i.test(value.trim()) || value.trim().startsWith('/');
}

export function getSocialHref(channel) {
  if (!channel) return '';
  if (channel.type === 'email' && hasText(channel.value)) {
    return `mailto:${channel.value.trim()}`;
  }
  if (channel.type === 'phone' && hasText(channel.value)) {
    return `tel:${channel.value.replace(/\s+/g, '')}`;
  }
  if (isValidExternalUrl(channel.url)) {
    return channel.url.trim();
  }
  return '';
}

export function getActiveSocialLinks(socialLinks = []) {
  return socialLinks.filter((item) => Boolean(getSocialHref(item)));
}

export function filterProjectsByCategory(projects = [], category = 'All Projects') {
  if (!category || category === 'All Projects') {
    return projects;
  }

  return projects.filter((project) => {
    const categories = Array.isArray(project.categories)
      ? project.categories
      : [project.category].filter(Boolean);

    if (category === 'Other Projects') {
      const known = ['Web Development', 'AI & Machine Learning', 'Computer Vision'];
      return categories.includes('Other Projects') || categories.every((cat) => !known.includes(cat));
    }

    return categories.includes(category);
  });
}

export function buildTimelineItems(education = [], experience = []) {
  const combined = [...experience, ...education];
  return combined.sort((a, b) => {
    const aPresent = /ปัจจุบัน|present|current/i.test(a.year || '');
    const bPresent = /ปัจจุบัน|present|current/i.test(b.year || '');
    if (aPresent && !bPresent) return -1;
    if (!aPresent && bPresent) return 1;
    return String(b.year || '').localeCompare(String(a.year || ''));
  });
}

export function sortCertificatesByDate(certificates = [], order = 'desc') {
  return [...certificates].sort((a, b) => {
    const timeA = Date.parse(a.issueDate || '') || 0;
    const timeB = Date.parse(b.issueDate || '') || 0;
    return order === 'asc' ? timeA - timeB : timeB - timeA;
  });
}

export function formatDisplayDate(dateString) {
  if (!hasText(dateString)) return '';
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
