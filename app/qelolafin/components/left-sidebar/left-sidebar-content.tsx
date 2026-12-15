'use client';

import { useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import ProfileMenu from '@/app/qelolafin/components/left-sidebar/profile-menu';
import { Show } from '@client/components';
import { useIsMobile } from '@client/lib/hooks';
import { cn } from '@client/lib/utils';
import QelolafinLogo from '@client/qelolafin/components/logo';
import { Button } from '@uicomponents/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@uicomponents/tooltip';

const MENU_ITEMS = [
  { label: 'Home', to: '/qelolafin/dashboard', icon: 'bx-home-smile' },
  { label: 'Statistic', to: '/qelolafin/statistic', icon: 'bx-pie-chart' },
  { label: 'My Accounts', to: '/qelolafin/accounts', icon: 'bx-dollar-circle' },
  { label: 'Transaction History', to: '/qelolafin/transactions', icon: 'bx-receipt' },
  { label: 'Savings', to: '/qelolafin/savings', icon: 'bx-wallet-alt' },
  { label: 'Budgeting', to: '/qelolafin/budgeting', icon: 'bx-money-withdraw' },
  { label: 'Piutang', to: '/qelolafin/piutang', icon: 'bx-bookmark-alt-minus' },
];

const Header = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: (v: boolean) => boolean) => void;
}) => {
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        'flex h-20 shrink-0 items-center px-4',
        open ? 'justify-between' : 'justify-center',
      )}
    >
      <Show>
        <Show.When isTrue={open}>
          <QelolafinLogo />
        </Show.When>
        <Show.Else>
          <span
            className={cn(
              'font-bakbak-one text-5xl text-theme-txt-default',
              'bg-linear-45 from-theme-bg-default from-35% to-bg-white to-80% bg-clip-text text-transparent',
              !open && 'translate-x-[50%]',
            )}
          >
            Q
          </span>
        </Show.Else>
      </Show>

      <Show.When isTrue={!isMobile}>
        <Button
          size="icon"
          className={cn(
            'rounded-full cursor-pointer bg-muted hover:bg-muted hover:opacity-80 z-999',
            !open && 'translate-x-[60%]',
          )}
          aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <i
            className={cn(
              'bx bx-chevron-left text-xl text-muted-foreground',
              'transition-transform duration-300',
              !open && 'rotate-180',
            )}
          />
        </Button>
      </Show.When>
    </div>
  );
};

const Nav = ({ pathname, open }: { pathname: string; open: boolean }) => {
  return (
    <nav
      className={cn(
        'flex flex-col flex-1 gap-2',
        'px-3 min-h-0 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden',
      )}
    >
      {MENU_ITEMS.map(({ label, to, icon }) => (
        <Tooltip key={to}>
          <TooltipTrigger
            render={
              <Link
                href={to}
                className={cn(
                  'flex py-2.5 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
                  pathname === to
                    ? 'bg-theme-bg-gradient text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <i className={cn('shrink-0 text-2xl bx', icon, pathname === to && 'text-white')} />
                <span
                  className={cn(
                    'whitespace-nowrap body-lg-smbold',
                    pathname === to && 'text-white',
                    !open && 'sr-only',
                  )}
                >
                  {label}
                </span>
              </Link>
            }
          />

          <TooltipContent side="right" hidden={open}>
            {label}
          </TooltipContent>
        </Tooltip>
      ))}
    </nav>
  );
};

const LeftSidebarContent = () => {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();

  return (
    <TooltipProvider delay={100}>
      <aside
        className={cn(
          'sticky top-0 h-svh self-start flex shrink-0 flex-col',
          'border-r bg-card transition-[width] duration-300 ease-in-out z-20',
          open ? 'w-72' : 'w-18',
        )}
      >
        <Header open={open} setOpen={setOpen} />
        <Nav pathname={pathname} open={open} />
        <ProfileMenu open={open} />
      </aside>
    </TooltipProvider>
  );
};

export default LeftSidebarContent;
