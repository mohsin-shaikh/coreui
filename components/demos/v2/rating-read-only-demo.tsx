import * as Rating from '@/components/ui/v2/rating';

export default function RatingReadOnlyDemo() {
  return (
    <div className="flex items-center gap-2">
      <Rating.Root value={4.2} readOnly getValueLabel={(value, max) => `Rated ${value} out of ${max}`} />
      <span className="text-label-sm text-text-strong-950">4.2</span>
      <span className="text-paragraph-sm text-text-sub-600">(1,284 reviews)</span>
    </div>
  );
}

export const code = `import * as Rating from '@/components/ui/v2/rating';

export function RatingReadOnlyDemo() {
  return (
    <div className="flex items-center gap-2">
      <Rating.Root value={4.2} readOnly getValueLabel={(value, max) => \`Rated \${value} out of \${max}\`} />
      <span className="text-label-sm text-text-strong-950">4.2</span>
      <span className="text-paragraph-sm text-text-sub-600">(1,284 reviews)</span>
    </div>
  );
}`;
