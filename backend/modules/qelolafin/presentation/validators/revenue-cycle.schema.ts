import { z } from 'zod';

import { t } from '@lib/i18n';

export function createRevenueCycleSchema() {
  return z.object({
    type: z.enum(['monthly', 'weekly', 'custom']),
    date: z.string().min(1),
    startDate: z.string().min(1).optional(),
    endDate: z.string().min(1).optional(),
  });
}

export function updateRevenueCycleSchema() {
  return z.object({
    id: z.string().min(1, t('fin_category_required_id')),
    type: z.enum(['monthly', 'weekly', 'custom']).optional(),
    date: z.string().min(1).optional(),
    startDate: z.string().min(1).optional(),
    endDate: z.string().min(1).optional(),
  });
}
