import { z } from 'zod';

import { t } from '@lib/i18n';

export function createCategorySchema() {
  return z.object({
    name: z.string().min(1, t('fin_category_required_name')).max(80),
    image_url: z.string().min(1, t('fin_category_required_image_url')),
    description: z.string().min(1).max(120).optional(),
  });
}

export function updateCategorySchema() {
  return z.object({
    id: z.string().min(1, t('fin_category_required_id')),
    name: z.string().min(1, t('fin_category_required_name')).max(80).optional(),
    image_url: z.string().min(1, t('fin_category_required_image_url')).optional(),
    description: z.string().min(1).max(120).optional(),
  });
}
