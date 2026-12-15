import { z } from 'zod';

export function parseStartDate(value: string): Date {
  if (/^\d{4}-\d{2}$/.test(value)) {
    const [year, month] = value.split('-').map(Number);
    return new Date(year, month - 1, 1, 0, 0, 0, 0);
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day, 0, 0, 0, 0);
  }

  throw new Error(`Invalid startDate: ${value}`);
}

export function parseEndDate(value: string): Date {
  if (/^\d{4}-\d{2}$/.test(value)) {
    const [year, month] = value.split('-').map(Number);
    return new Date(year, month, 0, 23, 59, 59, 999);
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day, 23, 59, 59, 999);
  }

  throw new Error(`Invalid endDate: ${value}`);
}

export function parseDate(isoString: string): Date {
  const [date, time] = isoString.split('T');
  const [hours, minutes] = time.split(':').map(Number);
  const [year, month, day] = date.split('-').map(Number);

  return new Date(year, month - 1, day, hours + 7, minutes, 0);
}

export function getDateFilterSchema(message = 'Field date is not valid') {
  return z.string().refine(
    (value) => {
      // YYYY-MM
      if (/^\d{4}-\d{2}$/.test(value)) {
        const [, month] = value.split('-').map(Number);
        return month >= 1 && month <= 12;
      }

      // YYYY-MM-DD
      if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const [year, month, day] = value.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
      }

      // ISO 8601 UTC
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) {
        const date = new Date(value);
        return !Number.isNaN(date.getTime());
      }

      return false;
    },
    { message },
  );
}
