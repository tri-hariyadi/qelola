'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { LanguageSwitcher } from '@client/components';
import FormInput from '@client/components/form-input';
import AuthRemoteDataSource from '@client/data/auth';
import { t } from '@client/lib/i18n';
import { Button } from '@uicomponents/button';
import { Spinner } from '@uicomponents/spinner';

const registerSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  password: z.string(),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const { register, formState, control, handleSubmit, reset, setError } =
    useForm<RegisterFormValues>({
      resolver: zodResolver(registerSchema),
      defaultValues: {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
      },
    });

  const onSubmit = async (values: RegisterFormValues) => {
    const result = await AuthRemoteDataSource.register({
      payload: values,
      setError,
    });

    if (result.success) {
      reset();
    }
  };

  return (
    <div className="grid grid-cols-12 h-full">
      <div className="col-span-12 lg:col-span-6 flex flex-col justify-center">
        <div className="w-full xl:w-[65%] mx-auto px-4 xl:px-0">
          <div className="flex justify-end mb-16">
            <LanguageSwitcher />
          </div>

          <Image
            src="/assets/image/qelola_fin_logo.webp"
            alt="qelola_fin_logo"
            width={117}
            height={41}
            className="object-fill mb-8"
          />
          <h2 className="mb-3 headline-md-smbold">{t('register_title')}</h2>
          <p className="mb-8 title-sm-reg text-text-black-200">{t('register_desc')}</p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 mb-8">
            <div className="flex flex-row gap-4">
              <FormInput
                id="firstName"
                {...register('firstName')}
                control={control}
                required
                label={t('register_form_first_name')}
                placeholder={t('register_form_first_name_hint')}
                error={formState.errors.firstName?.message}
              />
              <FormInput
                id="lastName"
                {...register('lastName')}
                control={control}
                label={t('register_form_last_name')}
                placeholder={t('register_form_last_name_hint')}
              />
            </div>
            <FormInput
              id="email"
              {...register('email')}
              control={control}
              required
              label={t('auth_form_email')}
              placeholder={t('auth_form_email_hint')}
              type="email"
              error={formState.errors.email?.message}
            />
            <FormInput
              id="password"
              {...register('password')}
              required
              control={control}
              label={t('auth_form_password')}
              placeholder={t('auth_form_password_hint')}
              type="password"
              error={formState.errors.password?.message}
            />
            <Button
              className="rounded-lg h-14 mt-4 bg-theme-bg-gradient cursor-pointer hover:bg-theme-bg-pressed"
              type="submit"
              disabled={formState.isSubmitting}
            >
              {formState.isSubmitting && (
                <Spinner data-icon="inline-start" className="text-white size-5" />
              )}
              <span className="title-sm-smbold text-white">{t('login_footer_btn')}</span>
            </Button>
          </form>

          <span className="body-lg-reg text-text-black-200 block text-center">
            {t('register_footer')}{' '}
            <Link href="/login" className="body-lg-smbold text-theme-txt-default">
              {t('register_footer_btn')}
            </Link>
          </span>
        </div>
      </div>

      <div className="relative hidden lg:block lg:col-span-6 bg-[#F3F9FF] overflow-hidden dark:bg-bg-dark-secondary">
        <div className="absolute w-234.5 h-170.5 outline-[6px] outline-black dark:outline-theme-bg-default rounded-lg left-1/5 top-1/2 -translate-y-1/2">
          <Image
            src="/assets/image/dashboard.webp"
            alt="dashboard_login"
            fill
            loading="eager"
            className="object-fill"
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
