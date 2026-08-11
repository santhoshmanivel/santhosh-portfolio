export const buildStack = [
  { layer: 'ui_library', tech: 'React 18', purpose: 'Component architecture & state' },
  { layer: 'language', tech: 'TypeScript', purpose: 'Type safety across the app' },
  { layer: 'styling', tech: 'Tailwind CSS', purpose: 'Themeable, utility-first design system' },
  { layer: 'motion', tech: 'Framer Motion', purpose: 'Scroll reveals, transitions, gestures' },
  { layer: 'icons', tech: 'Lucide React', purpose: 'Consistent, lightweight icon set' },
  { layer: 'build_tool', tech: 'Vite', purpose: 'Fast dev server & optimized bundling' },
  { layer: 'deployment', tech: 'GitHub Pages / Vercel', purpose: 'Static hosting, zero backend' },
] as const
