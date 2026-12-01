import * as Carousel from '@/components/ui/v2/carousel';

const slides = ['Typography', 'Color', 'Layout'];

export default function CarouselBasicDemo() {
  return (
    <Carousel.Root aria-label="Foundations" className="w-full max-w-md">
      <Carousel.Viewport>
        <Carousel.Content>
          {slides.map((slide) => (
            <Carousel.Item key={slide} aria-label={slide}>
              <div className="flex h-40 items-center justify-center rounded-16 bg-bg-weak-50 text-label-lg text-text-strong-950">{slide}</div>
            </Carousel.Item>
          ))}
        </Carousel.Content>
      </Carousel.Viewport>
      <div className="flex items-center justify-between gap-3">
        <Carousel.Previous aria-label="Previous slide" />
        <Carousel.IndicatorGroup aria-label="Choose a slide">
          {slides.map((slide, index) => (
            <Carousel.Indicator key={slide} page={index + 1} aria-label={slide} />
          ))}
        </Carousel.IndicatorGroup>
        <Carousel.Next aria-label="Next slide" />
      </div>
    </Carousel.Root>
  );
}

export const code = `import * as Carousel from '@/components/ui/v2/carousel';

const slides = ['Typography', 'Color', 'Layout'];

export function CarouselBasicDemo() {
  return (
    <Carousel.Root aria-label="Foundations" className="w-full max-w-md">
      <Carousel.Viewport>
        <Carousel.Content>
          {slides.map((slide) => (
            <Carousel.Item key={slide} aria-label={slide}>
              <div className="flex h-40 items-center justify-center rounded-16 bg-bg-weak-50 text-label-lg text-text-strong-950">{slide}</div>
            </Carousel.Item>
          ))}
        </Carousel.Content>
      </Carousel.Viewport>
      <div className="flex items-center justify-between gap-3">
        <Carousel.Previous aria-label="Previous slide" />
        <Carousel.IndicatorGroup aria-label="Choose a slide">
          {slides.map((slide, index) => (
            <Carousel.Indicator key={slide} page={index + 1} aria-label={slide} />
          ))}
        </Carousel.IndicatorGroup>
        <Carousel.Next aria-label="Next slide" />
      </div>
    </Carousel.Root>
  );
}`;
