'use client';

import { useState } from 'react';

import * as Pagination from '@/components/ui/v2/pagination';

export default function PaginationGroupDemo() {
  const [page, setPage] = useState(3);

  return (
    <Pagination.Root variant="group" pageCount={10} page={page} onPageChange={setPage}>
      <Pagination.List>
        {({ items }) => (
          <>
            <Pagination.Item>
              <Pagination.Previous />
            </Pagination.Item>
            {items.map((item) => (
              <Pagination.Item key={item}>
                {typeof item === 'number' ? <Pagination.Link page={item} /> : <Pagination.Ellipsis />}
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next />
            </Pagination.Item>
          </>
        )}
      </Pagination.List>
    </Pagination.Root>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Pagination from '@/components/ui/v2/pagination';

export function PaginationGroupDemo() {
  const [page, setPage] = useState(3);

  return (
    <Pagination.Root variant="group" pageCount={10} page={page} onPageChange={setPage}>
      <Pagination.List>
        {({ items }) => (
          <>
            <Pagination.Item>
              <Pagination.Previous />
            </Pagination.Item>
            {items.map((item) => (
              <Pagination.Item key={item}>
                {typeof item === 'number' ? <Pagination.Link page={item} /> : <Pagination.Ellipsis />}
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next />
            </Pagination.Item>
          </>
        )}
      </Pagination.List>
    </Pagination.Root>
  );
}`;
