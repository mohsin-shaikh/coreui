/**
 * Variants for v2 components.
 *
 * This is tailwind-variants' `lite` build: it supports base, slots, variants,
 * compound variants, and defaults, but never merges classes. Pass every result
 * through `cn`, the one place conflicts are resolved, including CoreUI's
 * typography scale:
 *
 *   const button = tv({ base: '…', variants: { … } });
 *   <Button className={cn(button({ size }), className)} />
 *
 * Don't use tv's own `class` / `className` option for overrides. Without a
 * merge, both conflicting classes would stay.
 */
export { tv, type VariantProps } from 'tailwind-variants/lite';
