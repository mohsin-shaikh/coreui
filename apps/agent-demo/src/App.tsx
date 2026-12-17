import { Panel } from './panel';
import { Screen } from './screen';

export function App() {
  return (
    <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <section className="rounded-20 bg-bg-white-0 p-6 shadow-regular-xs ring-1 ring-stroke-soft-200">
        <Screen />
      </section>
      <section className="rounded-20 bg-bg-weak-50 p-4 ring-1 ring-stroke-soft-200 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-auto">
        <Panel />
      </section>
    </main>
  );
}
