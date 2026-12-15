'use client';

import { ReactNode } from 'react';

import { cn } from 'cn';

import { LeftSidebarMng } from '@/app/qelolafin/components/left-sidebar';
import { RightSidebarMng } from '@/app/qelolafin/components/right-sidebar';
import { LanguageSwitcher, Show, ThemeToggle } from '@client/components';
import { useTheme } from '@client/components/theme-provider';
import { ACCENTS } from '@client/constants';

type LayoutHeaderProps = Readonly<{
  title?: string | ReactNode;
  description?: string | ReactNode;
}>;

const isPlainText = (v: unknown): v is string | number =>
  typeof v === 'string' || typeof v === 'number';

const LayoutHeader = ({
  title = 'Header Title',
  description = 'Header Description',
}: LayoutHeaderProps) => {
  const { accent } = useTheme();

  return (
    <>
      <div className="sticky top-0 flex lg:hidden items-center pt-4 pb-2 bg-bg-main -mx-4 px-4 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
        <button className="flex flex-1 cursor-pointer" onClick={LeftSidebarMng.show}>
          <i className="bx bx-menu-alt-left text-3xl self-start -ml-1" />
        </button>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            style={{ borderColor: ACCENTS.find((v) => v.value === accent)?.bg }}
            className="flex justify-center items-center aspect-square h-8 w-8 rounded-full border-2 cursor-pointer"
            onClick={RightSidebarMng.show}
          >
            <span className="body-md-smbold text-theme-txt-default">TH</span>
          </button>
        </div>
      </div>

      <div className="lg:sticky lg:top-0 z-10 bg-bg-main pt-5.5 pb-8 w-full">
        <div className="flex items-center">
          <div className="flex flex-1 flex-col">
            <Show>
              <Show.When isTrue={isPlainText(description)}>
                <span className="headline-sm-smbold">{title}</span>
              </Show.When>
              <Show.Else>{title}</Show.Else>
            </Show>
            <Show>
              <Show.When isTrue={isPlainText(description)}>
                <span className="title-sm-reg text-text-black-200">{description}</span>
              </Show.When>
              <Show.Else>{description}</Show.Else>
            </Show>
          </div>

          <ThemeToggle triggerClassName={cn('hidden lg:flex')} />
          <div className="w-3 hidden lg:block"></div>
          <LanguageSwitcher triggerClassName={cn('hidden lg:flex')} />
        </div>
      </div>
    </>
  );
};

export default LayoutHeader;
