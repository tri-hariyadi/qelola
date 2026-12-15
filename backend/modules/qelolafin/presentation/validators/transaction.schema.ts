import { z } from 'zod';

import { getDateFilterSchema } from '@lib/helper';
import { t } from '@lib/i18n';

export function createTransactionSchema() {
  return z.object({
    accountId: z.string(t('fin_trx_account_empty')).min(1, t('fin_trx_account_empty')),
    categoryId: z.string(t('fin_trx_cat_empty')).min(1, t('fin_trx_cat_empty')),
    type: z.enum(['income', 'expense', 'transfer'], t('fin_trx_type_not_valid')),
    date: getDateFilterSchema(t('fin_trx_date_not_valid')),
    amount: z.number(t('fin_trx_amount_empty')).min(1, t('fin_trx_amount_empty')),
    purpose: z.string().nullable().optional(),
    note: z.string().nullable().optional(),
  });
}

export function createTransactionFilter() {
  return z.object({
    startDate: getDateFilterSchema(t('fin_trx_date_not_valid')).optional(),
    endDate: getDateFilterSchema(t('fin_trx_date_not_valid')).optional(),
    accountId: z.string().optional().nullable(),
  });
}

export function updateTransactionSchema() {
  return z.object({
    accountId: z.string(t('fin_trx_account_empty')).min(1, t('fin_trx_account_empty')).optional(),
    categoryId: z.string(t('fin_trx_cat_empty')).min(1, t('fin_trx_cat_empty')).optional(),
    type: z.enum(['income', 'expense', 'transfer'], t('fin_trx_type_not_valid')).optional(),
    date: getDateFilterSchema(t('fin_trx_date_not_valid')).optional(),
    amount: z.number(t('fin_trx_amount_empty')).min(1, t('fin_trx_amount_empty')).optional(),
    purpose: z.string().nullable().optional(),
    note: z.string().nullable().optional(),
  });
}
