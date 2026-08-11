type ClassValue = string | number | boolean | null | undefined

/**
 * Joins conditional class names together, filtering out falsy values.
 * A tiny hand-rolled stand-in for `clsx` — kept dependency-free since the
 * site only ever needs simple truthy/falsy class toggling, not Tailwind
 * class-conflict resolution.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}
