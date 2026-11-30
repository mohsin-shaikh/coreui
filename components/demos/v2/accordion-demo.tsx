import { RiAccountCircleLine, RiMapPinTimeLine, RiQuestionLine } from '@remixicon/react';

import * as Accordion from '@/components/ui/v2/accordion';

export default function AccordionDemo() {
  return (
    <div className="w-full max-w-96">
      <Accordion.Root collapsible aria-label="Questions">
        <Accordion.Item value="account">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Icon>
                <RiAccountCircleLine />
              </Accordion.Icon>
              How do I update my account information?
              <Accordion.Arrow />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="ps-[30px]">
            Insert the accordion description here. It would look better as two
            lines of text.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="payment">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Icon>
                <RiQuestionLine />
              </Accordion.Icon>
              What payment methods are accepted?
              <Accordion.Arrow />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="ps-[30px]">
            Major credit and debit cards like Visa, MasterCard, and American
            Express, as well as digital payment options like PayPal and Apple
            Pay.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="order">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Icon>
                <RiMapPinTimeLine />
              </Accordion.Icon>
              How can I track my order?
              <Accordion.Arrow />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="ps-[30px]">
            Insert the accordion description here. It would look better as two
            lines of text.
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  );
}

export const code = `import { RiAccountCircleLine, RiMapPinTimeLine, RiQuestionLine } from '@remixicon/react';

import * as Accordion from '@/components/ui/v2/accordion';

export function AccordionDemo() {
  return (
    <div className="w-full max-w-96">
      <Accordion.Root collapsible aria-label="Questions">
        <Accordion.Item value="account">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Icon>
                <RiAccountCircleLine />
              </Accordion.Icon>
              How do I update my account information?
              <Accordion.Arrow />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="ps-[30px]">
            Insert the accordion description here. It would look better as two
            lines of text.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="payment">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Icon>
                <RiQuestionLine />
              </Accordion.Icon>
              What payment methods are accepted?
              <Accordion.Arrow />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="ps-[30px]">
            Major credit and debit cards like Visa, MasterCard, and American
            Express, as well as digital payment options like PayPal and Apple
            Pay.
          </Accordion.Panel>
        </Accordion.Item>

        <Accordion.Item value="order">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Icon>
                <RiMapPinTimeLine />
              </Accordion.Icon>
              How can I track my order?
              <Accordion.Arrow />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="ps-[30px]">
            Insert the accordion description here. It would look better as two
            lines of text.
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  );
}`;
