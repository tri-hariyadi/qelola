'use client';

import Image from 'next/image';

import { useTheme } from '@/client/components/theme-provider';
import { cn } from '@/client/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const LanguageSwitcher = ({
  triggerClassName,
  showLabel = false,
}: {
  triggerClassName?: string;
  showLabel?: boolean;
}) => {
  const { lang, setLang } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={triggerClassName}>
        <div className="flex items-center gap-1.5 cursor-pointer">
          <div
            className={cn(
              'relative flex justify-center items-center h-6.5 w-6.5',
              'overflow-hidden rounded-full ring-1 ring-text-gray-default',
            )}
          >
            <Image
              src={`/assets/icons/${lang === 'id' ? 'indonesia.png' : 'united-kingdom.png'}`}
              alt="language flag"
              width={40}
              height={40}
              className={cn(lang === 'id' ? 'h-20 w-20' : 'h-9 w-9', 'object-cover')}
            />
          </div>
          {showLabel && (
            <span className="body-lg-mid">{lang === 'id' ? 'Indonesia' : 'English'}</span>
          )}
          <i className="bx bx-caret-down text-16" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="mt-2 rounded-lg">
        <DropdownMenuItem onClick={() => setLang('id')}>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'relative flex justify-center items-center h-6 w-6',
                'overflow-hidden rounded-full ring-1 ring-text-gray-default',
              )}
            >
              <Image
                src="/assets/icons/indonesia.png"
                alt="language flag"
                width={40}
                height={40}
                className="h-20 w-20 object-cover"
              />
            </div>
            <span>Indonesia</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLang('en')}>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'relative flex justify-center items-center h-6 w-6',
                'overflow-hidden rounded-full ring-1 ring-text-gray-default',
              )}
            >
              <Image
                src="/assets/icons/united-kingdom.png"
                alt="language flag"
                width={36}
                height={36}
                className="h-9 w-9 object-cover"
              />
            </div>
            <span>English</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
