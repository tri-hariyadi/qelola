'use client';

import * as React from 'react';

import {
  addDays,
  addMonths,
  endOfDay,
  endOfMonth,
  format,
  isAfter,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  subDays,
} from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Download, Filter } from 'lucide-react';
import { ChevronRight } from 'next/dist/next-devtools/dev-overlay/menu/dev-overlay-menu';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@client/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@uicomponents/table';

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

export type TransactionType =
  'expenses' | 'deposit' | 'subscriptions' | 'groceries' | 'income' | 'food';

export type TransactionStatus = 'processing' | 'success' | 'declined';

export interface Transaction {
  id: string;
  category: { name: string; avatarUrl?: string };
  /** Negative = money out, positive = money in */
  amount: number;
  note?: string;
  /** When present, the badge is shown in the Note column instead of the note */
  status?: TransactionStatus;
  date: Date | string;
  type: TransactionType;
}

export type DateFilter =
  | { mode: 'today' }
  | { mode: 'last7days' }
  | { mode: 'date'; date: Date }
  | { mode: 'month'; month: Date };

/* -------------------------------------------------------------------------- */
/*  Filter helpers                                                             */
/* -------------------------------------------------------------------------- */

function getRange(filter: DateFilter, now = new Date()) {
  switch (filter.mode) {
    case 'today':
      return { start: startOfDay(now), end: endOfDay(now) };
    case 'last7days':
      // today + the 6 days before it
      return { start: startOfDay(subDays(now, 6)), end: endOfDay(now) };
    case 'date':
      return { start: startOfDay(filter.date), end: endOfDay(filter.date) };
    case 'month':
      return { start: startOfMonth(filter.month), end: endOfMonth(filter.month) };
  }
}

function getFilterLabel(filter: DateFilter) {
  switch (filter.mode) {
    case 'today':
      return 'Hari ini';
    case 'last7days':
      return '7 hari terakhir';
    case 'date':
      return format(filter.date, 'd MMMM yyyy', { locale: idLocale });
    case 'month':
      return format(filter.month, 'LLLL yyyy', { locale: idLocale });
  }
}

/** Arrows in the header only make sense for a single date or a month. */
const isNavigable = (filter: DateFilter) => filter.mode === 'month' || filter.mode === 'date';

function shiftFilter(filter: DateFilter, direction: 1 | -1): DateFilter {
  if (filter.mode === 'month') {
    return { mode: 'month', month: addMonths(filter.month, direction) };
  }
  if (filter.mode === 'date') {
    return { mode: 'date', date: addDays(filter.date, direction) };
  }
  return filter;
}

const canGoNext = (filter: DateFilter) =>
  isNavigable(filter) && !isAfter(getRange(shiftFilter(filter, 1)).start, new Date());

/* -------------------------------------------------------------------------- */
/*  Pagination helpers                                                         */
/* -------------------------------------------------------------------------- */

/** 1 2 3 … 8 9 10 — always keeps first/last 3 pages and current ±1 */
function getPageItems(current: number, total: number): (number | 'ellipsis')[] {
  const wanted = new Set(
    [1, 2, 3, total - 2, total - 1, total, current - 1, current, current + 1].filter(
      (p) => p >= 1 && p <= total,
    ),
  );
  const sorted = Array.from(wanted).sort((a, b) => a - b);

  const items: (number | 'ellipsis')[] = [];
  sorted.forEach((page, index) => {
    const prev = sorted[index - 1];
    if (prev !== undefined) {
      const gap = page - prev;
      if (gap === 2)
        items.push(prev + 1); // a single hidden page: just show it
      else if (gap > 2) items.push('ellipsis');
    }
    items.push(page);
  });
  return items;
}

/* -------------------------------------------------------------------------- */
/*  Display helpers                                                            */
/* -------------------------------------------------------------------------- */

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const formatAmount = (amount: number) =>
  `${amount < 0 ? '-' : '+'} ${currency.format(Math.abs(amount))}`;

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');

const TYPE_STYLES: Record<TransactionType, { label: string; badge: string; dot: string }> = {
  expenses: {
    label: 'Expenses',
    badge: 'border-red-500 text-red-600',
    dot: 'bg-red-500',
  },
  deposit: {
    label: 'Deposit',
    badge: 'border-green-500 text-green-600',
    dot: 'bg-green-500',
  },
  subscriptions: {
    label: 'Subscriptions',
    badge: 'border-blue-500 text-blue-600',
    dot: 'bg-blue-500',
  },
  groceries: {
    label: 'Groceries',
    badge: 'border-indigo-500 text-indigo-600',
    dot: 'bg-indigo-500',
  },
  income: {
    label: 'Income',
    badge: 'border-emerald-600 text-emerald-700',
    dot: 'bg-emerald-600',
  },
  food: {
    label: 'Food and dining',
    badge: 'border-pink-500 text-pink-600',
    dot: 'bg-pink-500',
  },
};

const STATUS_STYLES: Record<TransactionStatus, { label: string; badge: string; dot: string }> = {
  processing: {
    label: 'Processing',
    badge: 'bg-slate-100 text-slate-600',
    dot: 'bg-slate-500',
  },
  success: {
    label: 'Success',
    badge: 'bg-green-50 text-green-600',
    dot: 'bg-green-500',
  },
  declined: {
    label: 'Declined',
    badge: 'bg-red-50 text-red-600',
    dot: 'bg-red-500',
  },
};

function getRowTint(t: Transaction) {
  if (t.amount > 0) return 'bg-green-50/60';
  if (t.status === 'declined' || t.type === 'expenses') return 'bg-red-50/60';
  return '';
}

function downloadCsv(rows: Transaction[]) {
  const escape = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;

  const header = ['Category', 'Amount', 'Note', 'Status', 'Date', 'Type'];
  const lines = rows.map((r) =>
    [
      r.category.name,
      r.amount,
      r.note ?? '',
      r.status ?? '',
      format(new Date(r.date), 'yyyy-MM-dd HH:mm'),
      r.type,
    ]
      .map(escape)
      .join(','),
  );

  const blob = new Blob([[header.join(','), ...lines].join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'transactions.csv';
  link.click();
  URL.revokeObjectURL(url);
}

/* -------------------------------------------------------------------------- */
/*  Filter popover ("Terapkan Filter")                                         */
/* -------------------------------------------------------------------------- */

const MODES = [
  { value: 'today', label: 'Hari ini' },
  { value: 'last7days', label: '7 hari terakhir' },
  { value: 'date', label: 'Tanggal' },
  { value: 'month', label: 'Bulan' },
] as const;

function MonthPicker({ value, onChange }: { value: Date; onChange: (month: Date) => void }) {
  const [year, setYear] = React.useState(value.getFullYear());
  const now = new Date();

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Tahun sebelumnya"
          onClick={() => setYear((y) => y - 1)}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <span className="text-sm font-semibold">{year}</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Tahun berikutnya"
          disabled={year >= now.getFullYear()}
          onClick={() => setYear((y) => y + 1)}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 12 }, (_, month) => {
          const date = new Date(year, month, 1);
          const selected = value.getFullYear() === year && value.getMonth() === month;

          return (
            <Button
              key={month}
              type="button"
              size="sm"
              variant={selected ? 'default' : 'outline'}
              disabled={isAfter(date, now)}
              onClick={() => onChange(date)}
            >
              {format(date, 'MMM', { locale: idLocale })}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

function FilterPopover({
  value,
  onApply,
}: {
  value: DateFilter;
  onApply: (filter: DateFilter) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<DateFilter>(value);

  const handleOpenChange = (next: boolean) => {
    if (next) setDraft(value); // start from the applied filter each time
    setOpen(next);
  };

  const changeMode = (mode: DateFilter['mode']) => {
    const now = new Date();
    if (mode === 'date') {
      setDraft({ mode, date: draft.mode === 'date' ? draft.date : now });
    } else if (mode === 'month') {
      setDraft({ mode, month: draft.mode === 'month' ? draft.month : now });
    } else {
      setDraft({ mode });
    }
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="h-12 gap-3 rounded-lg px-5 text-base font-semibold text-slate-700 shadow-sm"
        >
          <Filter className="size-5" />
          Terapkan Filter
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-auto space-y-4 p-4">
        <div className="grid min-w-[17rem] grid-cols-2 gap-2">
          {MODES.map((mode) => (
            <Button
              key={mode.value}
              type="button"
              size="sm"
              aria-pressed={draft.mode === mode.value}
              variant={draft.mode === mode.value ? 'default' : 'outline'}
              onClick={() => changeMode(mode.value)}
            >
              {mode.label}
            </Button>
          ))}
        </div>

        {draft.mode === 'date' && (
          <Calendar
            mode="single"
            locale={idLocale}
            selected={draft.date}
            defaultMonth={draft.date}
            onSelect={(date) => date && setDraft({ mode: 'date', date })}
            disabled={{ after: new Date() }}
          />
        )}

        {draft.mode === 'month' && (
          <MonthPicker
            value={draft.month}
            onChange={(month) => setDraft({ mode: 'month', month })}
          />
        )}

        <Button
          className="w-full"
          onClick={() => {
            onApply(draft);
            setOpen(false);
          }}
        >
          Terapkan
        </Button>
      </PopoverContent>
    </Popover>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pagination bar                                                             */
/* -------------------------------------------------------------------------- */

function PaginationBar({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  const items = getPageItems(page, totalPages);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between border-t px-4 py-4">
      <Button
        variant="ghost"
        className="gap-2 font-semibold text-slate-700"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <ArrowLeft className="size-4" />
        Previous
      </Button>

      {/* Compact indicator on mobile */}
      <span className="text-sm text-muted-foreground sm:hidden">
        {page} / {totalPages}
      </span>

      <div className="hidden items-center gap-1 sm:flex">
        {items.map((item, index) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden
              className="w-10 text-center text-muted-foreground"
            >
              …
            </span>
          ) : (
            <Button
              key={item}
              variant="ghost"
              size="icon"
              aria-label={`Halaman ${item}`}
              aria-current={item === page ? 'page' : undefined}
              className={cn(
                'size-11 rounded-lg text-base',
                item === page ? 'bg-muted font-semibold text-slate-900' : 'text-slate-500',
              )}
              onClick={() => onChange(item)}
            >
              {item}
            </Button>
          ),
        )}
      </div>

      <Button
        variant="ghost"
        className="gap-2 font-semibold text-slate-700"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
        <ArrowRight className="size-4" />
      </Button>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main component                                                             */
/* -------------------------------------------------------------------------- */

interface TransactionsTableProps {
  transactions: Transaction[];
  pageSize?: number;
  defaultFilter?: DateFilter;
}

export function TransactionsTable({
  transactions,
  pageSize = 6,
  defaultFilter,
}: TransactionsTableProps) {
  const [filter, setFilter] = React.useState<DateFilter>(
    defaultFilter ?? { mode: 'month', month: new Date() },
  );
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const { start, end } = getRange(filter);
    return transactions
      .filter((t) => isWithinInterval(new Date(t.date), { start, end }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const applyFilter = (next: DateFilter) => {
    setFilter(next);
    setPage(1); // a new filter always starts from the first page
  };

  const navigable = isNavigable(filter);

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <Button
            variant="outline"
            size="icon"
            aria-label="Periode sebelumnya"
            className="size-10 rounded-full border-2 border-slate-400 text-slate-500"
            disabled={!navigable}
            onClick={() => applyFilter(shiftFilter(filter, -1))}
          >
            <ChevronLeft className="size-5" />
          </Button>

          <h2 className="min-w-[8rem] text-xl font-semibold text-slate-700 sm:text-2xl">
            {getFilterLabel(filter)}
          </h2>

          <Button
            variant="outline"
            size="icon"
            aria-label="Periode berikutnya"
            className="size-10 rounded-full border-2 border-slate-400 text-slate-500"
            disabled={!canGoNext(filter)}
            onClick={() => applyFilter(shiftFilter(filter, 1))}
          >
            <ChevronRight className="size-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            aria-label="Unduh CSV"
            className="size-10 rounded-full border-2 border-blue-500 text-blue-500 hover:text-blue-600"
            disabled={filtered.length === 0}
            onClick={() => downloadCsv(filtered)}
          >
            <Download className="size-5" />
          </Button>
        </div>

        <FilterPopover value={filter} onApply={applyFilter} />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-white">
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow className="border-0 bg-slate-50 hover:bg-slate-50">
              <TableHead className="px-5 py-4 font-medium text-slate-600">Category</TableHead>
              <TableHead className="font-medium text-slate-600">Amount</TableHead>
              <TableHead className="font-medium text-slate-600">Note</TableHead>
              <TableHead className="font-medium text-slate-600">Date</TableHead>
              <TableHead className="font-medium text-slate-600">Type</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-40 text-center text-muted-foreground">
                  Tidak ada transaksi pada periode ini. Coba pilih periode lain.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((t) => {
                const typeStyle = TYPE_STYLES[t.type];
                const statusStyle = t.status ? STATUS_STYLES[t.status] : null;
                const date = new Date(t.date);

                return (
                  <TableRow key={t.id} className={cn('h-24', getRowTint(t))}>
                    <TableCell className="px-5">
                      <div className="flex items-center gap-4">
                        <Avatar className="size-14">
                          {t.category.avatarUrl && (
                            <AvatarImage src={t.category.avatarUrl} alt={t.category.name} />
                          )}
                          <AvatarFallback className="bg-slate-100 font-medium text-slate-600">
                            {getInitials(t.category.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-semibold text-slate-800">{t.category.name}</span>
                      </div>
                    </TableCell>

                    <TableCell
                      className={cn(
                        'whitespace-nowrap font-semibold',
                        t.amount < 0 ? 'text-red-500' : 'text-green-500',
                      )}
                    >
                      {formatAmount(t.amount)}
                    </TableCell>

                    <TableCell>
                      {statusStyle ? (
                        <Badge
                          variant="secondary"
                          className={cn(
                            'gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium shadow-none',
                            statusStyle.badge,
                          )}
                        >
                          <span className={cn('size-1.5 rounded-full', statusStyle.dot)} />
                          {statusStyle.label}
                        </Badge>
                      ) : (
                        <p className="line-clamp-3 max-w-[220px] whitespace-normal text-sm text-slate-600">
                          {t.note}
                        </p>
                      )}
                    </TableCell>

                    <TableCell
                      className="whitespace-nowrap text-slate-600"
                      title={format(date, 'd MMMM yyyy, HH:mm', { locale: idLocale })}
                    >
                      {format(date, 'EEE h:mmaaa')}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          'gap-1.5 rounded-full border-[1.5px] bg-transparent px-2.5 py-0.5 text-sm font-medium',
                          typeStyle.badge,
                        )}
                      >
                        <span className={cn('size-1.5 rounded-full', typeStyle.dot)} />
                        {typeStyle.label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        {filtered.length > 0 && (
          <PaginationBar page={currentPage} totalPages={totalPages} onChange={setPage} />
        )}
      </div>
    </section>
  );
}
