'use client';

import { useMemo, useState } from 'react';

import {
  endOfDay,
  endOfMonth,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  subDays,
} from 'date-fns';

import { Show } from '@client/components';
import { EmptyState } from '@client/components/assets';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@uicomponents/table';

export type DateFilter =
  | { mode: 'today' }
  | { mode: 'last4days' }
  | { mode: 'last7days' }
  | { mode: 'date'; date: Date }
  | { mode: 'month'; month: Date };

type TransactionTableProps = {
  data?: Array<{
    id: string;
    accountId: string;
    categoryId: string;
    type: 'income' | 'expense' | 'transfer';
    date: string;
    amount: number;
    purpose: string;
    note: string;
    createdAt: string;
    updatedAt: string;
    account: string | null;
    category: {
      name: string;
      image_url: string;
    };
    formatedAmount: string;
  }>;
  pageSize: number;
  defaultFilter?: DateFilter;
};

function getRange(filter: DateFilter, now = new Date()) {
  switch (filter.mode) {
    // case 'today':
    //   return { start: startOfDay(now), end: endOfDay(now) };
    case 'last7days':
      // today + the 6 days before it
      return { start: startOfDay(subDays(now, 6)), end: endOfDay(now) };
    case 'date':
      return { start: startOfDay(filter.date), end: endOfDay(filter.date) };
    case 'month':
      return { start: startOfMonth(filter.month), end: endOfMonth(filter.month) };
    default:
      return { start: startOfDay(now), end: endOfDay(now) };
  }
}

const TransactionTable = ({ data = [], pageSize, defaultFilter }: TransactionTableProps) => {
  const [filter, setFilter] = useState<DateFilter>(
    defaultFilter ?? { mode: 'month', month: new Date() },
  );
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const { start, end } = getRange(filter);

    return data
      .filter((d) => isWithinInterval(new Date(d.date), { start, end }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [data, filter]);

  return (
    <div className="overflow-hidden rounded-xl bg-white dark:bg-dark-secondary">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-0 bg-muted">
            <TableHead className="px-5 py-4 body-md-mid">Category</TableHead>
            <TableHead className="body-md-mid">Amount</TableHead>
            <TableHead className="body-md-mid">Note</TableHead>
            <TableHead className="body-md-mid">Date</TableHead>
            <TableHead className="body-md-mid">Type</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <Show>
            <Show.When isTrue={!data.length}>
              <TableRow>
                <TableCell colSpan={5} className="h-80 text-center text-muted-foreground">
                  <div className="flex flex-col justify-center items-center gap-6">
                    <EmptyState />
                    <span className="body-lg-smbold text-text-black-400">
                      Belum ada transaksi pada periode ini.
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            </Show.When>

            <Show.Else>
              <div>test</div>
            </Show.Else>
          </Show>
        </TableBody>
      </Table>
    </div>
  );
};

export default TransactionTable;
