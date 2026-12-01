import * as Rating from '@/components/ui/v2/rating';

export default function RatingHalfStepsDemo() {
  return <Rating.Root aria-label="Your rating" defaultValue={2.5} step={0.5} />;
}

export const code = `import * as Rating from '@/components/ui/v2/rating';

export function RatingHalfStepsDemo() {
  return <Rating.Root aria-label="Your rating" defaultValue={2.5} step={0.5} />;
}`;
