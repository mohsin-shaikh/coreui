import * as Accordion from '@/components/ui/v2/accordion';

export default function AccordionArrowPositionDemo() {
  return (
    <div className="w-full max-w-96">
      <Accordion.Root collapsible aria-label="Questions">
        <Accordion.Item value="account">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Arrow />
              How do I update my account information?
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Open Settings, then Profile, and edit any field. Changes save automatically.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="payment">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Arrow />
              What payment methods are accepted?
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Visa, MasterCard, American Express, PayPal, and Apple Pay.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="refund">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Arrow />
              How do refunds work?
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Request one within 30 days and it reaches your card in about five business days.</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  );
}

export const code = `import * as Accordion from '@/components/ui/v2/accordion';

export function AccordionArrowPositionDemo() {
  return (
    <div className="w-full max-w-96">
      <Accordion.Root collapsible aria-label="Questions">
        <Accordion.Item value="account">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Arrow />
              How do I update my account information?
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Open Settings, then Profile, and edit any field. Changes save automatically.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="payment">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Arrow />
              What payment methods are accepted?
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Visa, MasterCard, American Express, PayPal, and Apple Pay.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="refund">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Arrow />
              How do refunds work?
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Request one within 30 days and it reaches your card in about five business days.</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  );
}`;
