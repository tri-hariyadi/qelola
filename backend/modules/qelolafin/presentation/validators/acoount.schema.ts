import { z } from 'zod';

import { t } from '@lib/i18n';

export function createAccountSchema() {
  return z.object({
    name: z.string().min(1, t('fin_account_name_empty')),
    balance: z.number().min(1, t('fin_account_balance_empty')),
    account_name: z.string().min(1, t('fin_account_account_name_empty')).nullable(),
    account_number: z.string().min(1, t('fin_account_account_number_empty')).nullable(),
    hex_color: z.string().min(1, t('fin_account_hex_color_empty')),
  });
}

export function updateAccountSchema() {
  return z.object({
    id: z.string(t('fin_account_id_empty')).min(1, t('fin_account_id_empty')),
    name: z.string().min(1, t('fin_account_name_empty')).optional(),
    balance: z.number().min(1, t('fin_account_balance_empty')).optional(),
    account_name: z.string().min(1, t('fin_account_account_name_empty')).nullable().optional(),
    account_number: z.string().min(1, t('fin_account_account_number_empty')).nullable().optional(),
    hex_color: z.string().min(1, t('fin_account_hex_color_empty')).optional(),
  });
}
