# DESIGN.md — Personal Engineering Portfolio

## 1. Visual Identity & Aesthetic Direction
- **Theme Mode:** Committed Deep Dark Engineering Studio (`color-scheme: dark`).
- **Primary Audience:** Tech companies, engineering managers, and technical HR teams evaluating internship or Junior Developer candidates.
- **Core Principle:** Architectural clarity over boxed card clutter — hairline horizontal dividers (`#1E2942`), calm top-zenith illumination, crisp high-contrast typography, and zero decorative noise.

## 2. Color System
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-ground` | `#090D1A` | Primary obsidian canvas, scrollbar tracks, media stages |
| `--bg-surface` | `#0F1629` | Tactile tiles, modals, gallery surfaces, contact list panel |
| `--bg-surface-elevated` | `#141D35` | Interactive hover states, secondary buttons, icon frames |
| `--border-hairline` | `#1E2942` | Section dividers, list separators, subtle component outlines |
| `--border-strong` | `#2E3D60` | Interactive button borders, portrait frame, modal borders |
| `--text-primary` | `#F8FAFC` | Headings, active navigation, high-contrast labels |
| `--text-secondary` | `#94A3B8` | Body prose, metadata descriptions |
| `--text-muted` | `#64748B` | Index numbers, subtle auxiliary counts |
| `--accent` | `#A78BFA` | Active links, timeline years, category accents, focus rings |
| `--accent-solid` | `#7657E8` | Primary CTA fills, active filter indicators |

## 3. Typography
- **Display Font (`font-display`):** `Sora` (Latin) + `Anuphan` / `Noto Sans Thai` (Thai), `letter-spacing: -0.025em`.
- **Body Font:** `Manrope` (Latin) + `Noto Sans Thai` (Thai), `max-w-[60ch]`–`62ch` line measure with `1.85`–`1.9` line-height for Thai readability.
- **Monospace (`font-mono`):** `JetBrains Mono` with `.tabular-nums` on indices, dates, and item counts.

## 4. Layout & Surface Discipline
- **Max Container Width:** `max-w-6xl` (`1152px`) centered with responsive gutters (`px-4 sm:px-6 lg:px-8`).
- **Anti-Clutter Guardrails:**
  - Zero eyebrow/kicker pill badges above section headings.
  - Zero gradient clip-text on headings (solid `#F8FAFC` display headings).
  - Zero nested card boxes inside cards (e.g., Projects rendered as an unboxed `divide-y` architectural dossier index; Skills as a 2-column horizontal capability matrix).
  - Zero mouse-tracking spotlight overlays or dotted blob backgrounds.
  - Customized dark scrollbars, selection highlight (`#A78BFA/28`), caret color (`#A78BFA`), and clear `:focus-visible` rings.
