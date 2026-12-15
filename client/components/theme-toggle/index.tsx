'use client';

import { CSSProperties, useMemo } from 'react';

import { useTheme } from '@client/components/theme-provider';
import { MODE } from '@client/constants';
import { cn } from '@client/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@uicomponents/dropdown-menu';

const ThemeToggle = ({ triggerClassName }: { triggerClassName?: string }) => {
  const { mode, setMode } = useTheme();
  const isDark = mode === 'dark';
  const isSystem = mode === 'system';
  const isLight = mode === 'light';

  const triggerStyle = useMemo<CSSProperties>(() => {
    if (isLight) {
      return { backgroundColor: '#0A0A0A' };
    }
    if (isDark) {
      return { backgroundColor: '#181818', borderWidth: 1, borderColor: 'oklch(0.556 0 0)' };
    }
    return { backgroundColor: '#F0A800' };
  }, [isDark, isLight, isSystem]);

  const modeIcon = useMemo(() => {
    if (isLight) {
      return 'bx-moon text-border-warning-default';
    }
    if (isDark) {
      return 'bx-sun text-border-warning-default';
    }
    return 'bx-computer text-text-black-400 mt-0.5';
  }, [isDark, isLight, isSystem]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        style={triggerStyle}
        className={cn(
          'flex justify-center items-center aspect-square h-8 w-8 rounded-full cursor-pointer',
          triggerClassName,
        )}
      >
        <i className={cn('bx text-xl', modeIcon)} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="mt-2 rounded-lg p-2 flex flex-col gap-2">
        {MODE.map((v) => (
          <DropdownMenuItem
            onClick={() => setMode(v.value)}
            key={`header-mode-${v.value}`}
            className={cn(
              'flex flex-1 gap-2 items-center',
              'py-2 px-3.5 rounded-sm cursor-pointer',
            )}
          >
            <i className={cn('bx text-lg', v.icon)} />
            <span className="body-lg-mid">{v.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThemeToggle;
