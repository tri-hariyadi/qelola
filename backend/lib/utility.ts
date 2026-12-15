import type { Timestamp } from 'firebase-admin/firestore';

import { parseEndDate, parseStartDate } from '@lib/helper';

interface ZonedDate {
  isoString: string;
  timezone?: string;
  locale?: 'id' | 'en';
}

class Utility {
  static toDate(value: Timestamp | Date | string): Date {
    if (value instanceof Date) return value;
    if (typeof value === 'string') return new Date(value);
    return value.toDate();
  }

  static resolveDateFilter(startDate?: string, endDate?: string, now = new Date()) {
    const year = now.getFullYear();
    const month = now.getMonth();

    // Default: current month
    const start = startDate ? parseStartDate(startDate) : new Date(year, month, 1, 0, 0, 0, 0);

    const end = endDate ? parseEndDate(endDate) : new Date(year, month + 1, 0, 23, 59, 59, 999);

    return {
      startDate: start,
      endDate: end,
    };
  }

  static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  static currencyMask({
    nominal = 0,
    currency = 'Rp',
    suffix = '',
  }: {
    nominal: number;
    currency?: string;
    suffix?: string;
  }) {
    let rupiah = '';
    const isNegative = nominal < 0;
    const nominalRef = Math.abs(nominal)?.toString().split('').reverse().join('');
    for (let i = 0; i < nominalRef?.length; i++) {
      if (i % 3 === 0) {
        rupiah += nominalRef?.substring(i, i + 3) + '.';
      }
    }
    return `${isNegative ? '-' : ''}${currency}${rupiah
      .split('', rupiah.length - 1)
      .reverse()
      .join('')}${suffix}`;
  }

  static formatDate({ isoString, timezone = 'Asia/Jakarta', locale = 'id' }: ZonedDate): string {
    const formattedDate = new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone: timezone,
    }).format(new Date(isoString));

    const timezoneLabel: Record<string, string> = {
      'Asia/Jakarta': 'WIB',
      'Asia/Makassar': 'WITA',
      'Asia/Jayapura': 'WIT',
    };

    return `${formattedDate} ${timezoneLabel[timezone] ?? timezone}`;
  }
}

export default Utility;
