import * as ProgressCircle from '@coreui/ui-v1/progress-circle';

export default function ProgressCircleDemo() {
  return <ProgressCircle.Root value={50}>50%</ProgressCircle.Root>;
}

export const code = `import * as ProgressCircle from '@coreui/ui-v1/progress-circle';

export function ProgressCircleDemo() {
  return <ProgressCircle.Root value={50}>50%</ProgressCircle.Root>;
}
`;
