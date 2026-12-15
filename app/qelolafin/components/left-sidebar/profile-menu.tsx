'use client';

import { useMemo, useState } from 'react';

import { LanguageSwitcher } from '@client/components';
import { useTheme } from '@client/components/theme-provider';
import { ACCENTS, MODE } from '@client/constants';
import { cn } from '@client/lib/utils';

type ProfileMenuProps = Readonly<{
  open: boolean;
}>;

const ProfileMenu = ({ open }: ProfileMenuProps) => {
  const { mode, setMode, accent, setAccent } = useTheme();
  const isDark = mode === 'dark';
  const isSystem = mode === 'system';

  const activeModeIcon = useMemo(() => {
    if (isDark) return 'bx-moon';
    if (isSystem) return 'bx-computer';
    return 'bx-sun';
  }, [mode]);

  const [isMenuCollapsed, setMenuCollapsed] = useState(true);

  return (
    <div className={cn('mb-4 bg-muted rounded-lg overflow-hidden', open ? 'mx-3 p-3' : 'mx-2 p-2')}>
      <button
        className="flex gap-3 items-center cursor-pointer"
        onClick={() => setMenuCollapsed((v) => !v)}
      >
        <div
          className={cn(
            'flex items-center justify-center',
            'aspect-square h-10 w-10',
            'bg-theme-bg-default body-lg-smbold rounded-md text-white',
          )}
        >
          TH
        </div>
        <div className="flex basis-full flex-wrap items-center truncate">
          <span className="flex items-center gap-1 mb-0.5 body-lg-smbold">
            Tri Hariyadi <i className="bx bx-badge-check text-lg text-[#0179FE]"></i>
          </span>
          <span className="body-sm-reg">trihariyadi24@gmail.com</span>
        </div>
      </button>

      <div
        style={{ gridTemplateRows: isMenuCollapsed ? '0fr' : '1fr' }}
        className={cn(
          'grid transition-all duration-300 ease-out',
          !isMenuCollapsed && 'border-t-2 border-border-gray-soft mt-3 pt-4',
        )}
      >
        <div className="flex flex-col gap-5 min-h-0 overflow-hidden">
          <div
            className={cn(
              'flex p-2 gap-2 items-center bg-bg-error-default',
              'rounded-sm cursor-pointer hover:bg-bg-error-badge',
              !open && 'self-center',
            )}
          >
            <i className={cn('bx bx-log-out text-white text-lg rotate-180', !open && 'text-xl')} />
            <span className={cn('whitespace-nowrap body-lg-mid text-white', !open && 'sr-only')}>
              Log Out
            </span>
          </div>

          {!open ? (
            <button className="self-center py-1">
              <i className={cn('bx text-xl', activeModeIcon)} />
            </button>
          ) : (
            <div className="flex">
              {MODE.map((v) => (
                <button
                  key={`mode-${v.value}`}
                  className={cn(
                    'flex flex-1 gap-1 items-center justify-center py-1 px-1 rounded-sm cursor-pointer',
                    open && mode === v.value && v.bg,
                    !open && 'sr-only',
                  )}
                  onClick={() => setMode(v.value)}
                >
                  <i className={cn('bx text-sm', v.icon)} />
                  <span className={cn('body-md-mid', isSystem && 'text-white')}>{v.label}</span>
                </button>
              ))}
            </div>
          )}

          {open ? (
            <div className="flex gap-2.5">
              {ACCENTS.map((v) => (
                <button
                  key={`accent-${v.value}`}
                  style={{ backgroundColor: v.bg }}
                  className="w-7 h-7 aspect-square rounded-full cursor-pointer"
                  onClick={() => setAccent(v.value)}
                />
              ))}
            </div>
          ) : (
            <button
              style={{ backgroundColor: ACCENTS.find((v) => v.value === accent)?.bg }}
              className="self-center w-7 h-7 aspect-square rounded-full cursor-pointer"
              onClick={() => setAccent(ACCENTS[Math.floor(Math.random() * 4)].value)}
            />
          )}
          {open && (
            <div className="pl-px">
              <LanguageSwitcher showLabel />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileMenu;
