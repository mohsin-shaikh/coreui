'use client';

import { useState } from 'react';
import {
  RiArrowLeftDoubleLine,
  RiArrowLeftSLine,
  RiArrowRightDoubleLine,
  RiArrowRightSLine,
} from '@remixicon/react';

import * as Pagination from '@/components/ui/v2/pagination';

export default function PaginationDemo() {
  const [page, setPage] = useState(4);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Pagination.Root aria-label="Results pages" pageCount={16} page={page} onPageChange={setPage}>
        <Pagination.List>
          {({ items }) => (
            <>
              <Pagination.Item>
                <Pagination.First aria-label="First page" className="w-8 px-0">
                  <RiArrowLeftDoubleLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.First>
              </Pagination.Item>
              <Pagination.Item>
                <Pagination.Previous aria-label="Previous page" className="w-8 px-0">
                  <RiArrowLeftSLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.Previous>
              </Pagination.Item>
              {items.map((item) => (
                <Pagination.Item key={item}>
                  {typeof item === 'number' ? (
                    <Pagination.Link page={item} />
                  ) : (
                    <Pagination.Ellipsis />
                  )}
                </Pagination.Item>
              ))}
              <Pagination.Item>
                <Pagination.Next aria-label="Next page" className="w-8 px-0">
                  <RiArrowRightSLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.Next>
              </Pagination.Item>
              <Pagination.Item>
                <Pagination.Last aria-label="Last page" className="w-8 px-0">
                  <RiArrowRightDoubleLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.Last>
              </Pagination.Item>
            </>
          )}
        </Pagination.List>
      </Pagination.Root>
      <p className="text-paragraph-sm text-text-sub-600" aria-live="polite" aria-atomic="true">
        Page {page} of 16
      </p>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';
import {
  RiArrowLeftDoubleLine,
  RiArrowLeftSLine,
  RiArrowRightDoubleLine,
  RiArrowRightSLine,
} from '@remixicon/react';

import * as Pagination from '@/components/ui/v2/pagination';

export function PaginationDemo() {
  const [page, setPage] = useState(4);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Pagination.Root aria-label="Results pages" pageCount={16} page={page} onPageChange={setPage}>
        <Pagination.List>
          {({ items }) => (
            <>
              <Pagination.Item>
                <Pagination.First aria-label="First page" className="w-8 px-0">
                  <RiArrowLeftDoubleLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.First>
              </Pagination.Item>
              <Pagination.Item>
                <Pagination.Previous aria-label="Previous page" className="w-8 px-0">
                  <RiArrowLeftSLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.Previous>
              </Pagination.Item>
              {items.map((item) => (
                <Pagination.Item key={item}>
                  {typeof item === 'number' ? (
                    <Pagination.Link page={item} />
                  ) : (
                    <Pagination.Ellipsis />
                  )}
                </Pagination.Item>
              ))}
              <Pagination.Item>
                <Pagination.Next aria-label="Next page" className="w-8 px-0">
                  <RiArrowRightSLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.Next>
              </Pagination.Item>
              <Pagination.Item>
                <Pagination.Last aria-label="Last page" className="w-8 px-0">
                  <RiArrowRightDoubleLine className="size-5 rtl:rotate-180" aria-hidden="true" />
                </Pagination.Last>
              </Pagination.Item>
            </>
          )}
        </Pagination.List>
      </Pagination.Root>
      <p className="text-paragraph-sm text-text-sub-600" aria-live="polite" aria-atomic="true">
        Page {page} of 16
      </p>
    </div>
  );
}`;
