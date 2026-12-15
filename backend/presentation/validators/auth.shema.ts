import { z } from 'zod';

import { t } from '@lib/i18n';

export const registerSchema = () =>
  z.object({
    email: z.email(t('invalid_email')),
    password: z.string().min(8, t('pass_min_length')),
    firstName: z.string(t('required_first_name')).min(1, t('required_first_name')).max(80),
    lastName: z.string().max(80).optional(),
  });

export const loginSchema = () =>
  z.object({
    email: z.email(t('invalid_email')),
    password: z.string().min(8, t('pass_min_length')),
  });

export const refreshSchema = () =>
  z.object({
    refreshToken: z.string().min(1).optional(),
  });
