import {
  Activity,
  Bot,
  Box,
  Brain,
  Code2,
  Database,
  Facebook,
  Github,
  Globe,
  Hand,
  Layout,
  Linkedin,
  Mail,
  MessageSquareCode,
  Mic,
  Phone,
  ScanEye,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';

const ICON_REGISTRY = {
  activity: Activity,
  bot: Bot,
  box: Box,
  brain: Brain,
  'code-2': Code2,
  database: Database,
  facebook: Facebook,
  github: Github,
  globe: Globe,
  hand: Hand,
  layout: Layout,
  linkedin: Linkedin,
  mail: Mail,
  'message-square-code': MessageSquareCode,
  mic: Mic,
  phone: Phone,
  'scan-eye': ScanEye,
  server: Server,
  sparkles: Sparkles,
  wrench: Wrench,
};

// Verified classes present in installed devicon v2.18.0
const VERIFIED_DEVICON_CLASSES = new Set([
  'devicon-html5-plain',
  'devicon-html5-plain-wordmark',
  'devicon-css3-plain',
  'devicon-css3-plain-wordmark',
  'devicon-javascript-plain',
  'devicon-react-original',
  'devicon-react-original-wordmark',
  'devicon-tailwindcss-original',
  'devicon-tailwindcss-plain-wordmark',
  'devicon-nodejs-plain',
  'devicon-nodejs-plain-wordmark',
  'devicon-nodejs-line',
  'devicon-laravel-original',
  'devicon-laravel-original-wordmark',
  'devicon-laravel-line',
  'devicon-python-plain',
  'devicon-python-plain-wordmark',
  'devicon-mysql-original',
  'devicon-mysql-plain-wordmark',
  'devicon-n8n-plain-wordmark',
  'devicon-git-plain',
  'devicon-git-plain-wordmark',
  'devicon-github-original',
  'devicon-github-original-wordmark',
  'devicon-docker-plain',
  'devicon-docker-plain-wordmark',
  'devicon-vscode-plain',
  'devicon-vscode-plain-wordmark',
  'devicon-claude-plain',
  'devicon-cursor-plain',
  'devicon-cursor-original-wordmark',
  'devicon-ollama-original',
  'devicon-threejs-original',
  'devicon-fastapi-plain',
]);

// Monochrome dark brand icons that should adapt cleanly between Light & Dark modes
export const ADAPTIVE_MONOCHROME_DEVICONS = new Set([
  'devicon-github-original',
  'devicon-github-original-wordmark',
  'devicon-cursor-plain',
  'devicon-cursor-original-wordmark',
  'devicon-ollama-original',
  'devicon-threejs-original',
]);

const TECH_NAME_ICON_MAP = {
  html: 'devicon-html5-plain colored',
  html5: 'devicon-html5-plain colored',
  css: 'devicon-css3-plain colored',
  css3: 'devicon-css3-plain colored',
  javascript: 'devicon-javascript-plain colored',
  react: 'devicon-react-original colored',
  'react.js': 'devicon-react-original colored',
  'tailwind css': 'devicon-tailwindcss-original colored',
  tailwindcss: 'devicon-tailwindcss-original colored',
  'node.js': 'devicon-nodejs-plain colored',
  nodejs: 'devicon-nodejs-plain colored',
  laravel: 'devicon-laravel-original colored',
  python: 'devicon-python-plain colored',
  'python fastapi': 'devicon-fastapi-plain colored',
  fastapi: 'devicon-fastapi-plain colored',
  mysql: 'devicon-mysql-original colored',
  'three.js': 'devicon-threejs-original',
  threejs: 'devicon-threejs-original',
  mediapipe: 'activity',
  'computer vision': 'scan-eye',
  'ai hand tracking': 'hand',
  'voice interaction': 'mic',
  '3d modeling': 'box',
  n8n: 'devicon-n8n-plain-wordmark colored',
  git: 'devicon-git-plain colored',
  github: 'devicon-github-original',
  docker: 'devicon-docker-plain colored',
  'vs code': 'devicon-vscode-plain colored',
  claude: 'devicon-claude-plain colored',
  cursor: 'devicon-cursor-plain',
  ollama: 'devicon-ollama-original',
};

export function resolveTechIcon(techName) {
  if (!techName || typeof techName !== 'string') return 'code-2';
  return TECH_NAME_ICON_MAP[techName.trim().toLowerCase()] || 'code-2';
}

let cachedStyleSheetDevicons = null;

function collectDeviconsFromStyleSheets() {
  if (typeof document === 'undefined') return null;

  const found = new Set();
  const sheets = Array.from(document.styleSheets || []);

  for (const sheet of sheets) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      // Cross-origin stylesheets (e.g. Google Fonts) cannot be inspected
      continue;
    }
    if (!rules) continue;

    for (const rule of Array.from(rules)) {
      const selector = rule.selectorText;
      if (!selector || !selector.includes('devicon-')) continue;
      const matches = selector.match(/\.devicon-[a-z0-9-]+/gi);
      if (matches) {
        for (const cls of matches) {
          found.add(cls.slice(1).toLowerCase());
        }
      }
    }
  }

  return found.size > 0 ? found : null;
}

export function isDeviconValue(icon) {
  return typeof icon === 'string' && /\bdevicon-[a-z0-9-]+/i.test(icon.trim());
}

export function extractDeviconBaseClass(icon) {
  if (typeof icon !== 'string') return '';
  const match = icon.trim().match(/\b(devicon-[a-z0-9-]+)\b/i);
  return match ? match[1].toLowerCase() : '';
}

export function isValidDeviconClass(baseClass) {
  if (!baseClass) return false;
  const normalized = baseClass.toLowerCase();

  if (!cachedStyleSheetDevicons) {
    cachedStyleSheetDevicons = collectDeviconsFromStyleSheets();
  }

  if (cachedStyleSheetDevicons) {
    return cachedStyleSheetDevicons.has(normalized);
  }

  return VERIFIED_DEVICON_CLASSES.has(normalized);
}

export function getLucideIconOrNull(iconKey) {
  if (!iconKey || typeof iconKey !== 'string') return null;
  return ICON_REGISTRY[iconKey.trim().toLowerCase()] || null;
}

export function getIconComponent(iconKey, fallback = Code2) {
  return getLucideIconOrNull(iconKey) || fallback;
}
