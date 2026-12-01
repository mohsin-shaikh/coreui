import * as Rating from '@coreui/ui/rating';

export default function RatingHalfStepsDemo() {
  return <Rating.Root aria-label="Your rating" defaultValue={2.5} step={0.5} />;
}

export const code = `import * as Rating from '@coreui/ui/rating';

export function RatingHalfStepsDemo() {
  return <Rating.Root aria-label="Your rating" defaultValue={2.5} step={0.5} />;
}`;
