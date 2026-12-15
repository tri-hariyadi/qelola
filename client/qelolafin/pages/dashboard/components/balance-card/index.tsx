'use client';

import { Fragment, useState } from 'react';

import { cn } from '@client/lib/utils';
import { Button } from '@uicomponents/button';

const BalanceCard = () => {
  const [items, setItems] = useState([
    { type: 'rest', label: 'Sisa Saldo', icon: 'bx-info-circle', value: 'Rp0' },
    { type: 'in', label: 'Pemasukan', icon: 'bx-up-arrow-alt', value: 'Rp0' },
    { type: 'out', label: 'Pengeluaran', icon: 'bx-down-arrow-alt', value: 'Rp0' },
  ]);

  return (
    <div className="border border-border-gray-soft rounded-[16px] py-6 px-8 flex flex-col gap-8 shadow-sm">
      <div className="flex items-center border-b border-border-gray-soft pb-6">
        <div className="flex flex-1 gap-4.5 items-center">
          <button className="border-2 border-text-gray-default w-8 h-8 aspect-square rounded-full flex justify-center items-center cursor-pointer hover:bg-muted">
            <i className="bx bx-chevron-left text-2xl text-text-gray-default" />
          </button>
          <span className="title-md-smbold text-text-black-500 mx-6 whitespace-nowrap">
            Agustus 2026
          </span>
          <button className="border-2 border-text-gray-default w-8 h-8 aspect-square rounded-full flex justify-center items-center cursor-pointer hover:bg-muted">
            <i className="bx bx-chevron-right text-2xl text-text-gray-default" />
          </button>
          <button className="border-2 border-theme-border-default w-8 h-8 aspect-square rounded-full flex justify-center items-center cursor-pointer hover:bg-theme-primitive-100">
            <i className="bx bxs-download text-lg text-theme-txt-default" />
          </button>
        </div>

        <Button className="flex gap-1 items-center cursor-pointer rounded-[8px] px-4 py-5.5">
          <i className="bx bx-filter-alt text-lg text-theme-txt-default" />
          <span className="body-lg-smbold text-theme-txt-default">Terapkan Filter</span>
        </Button>
      </div>

      <div className="flex items-center gap-16">
        {items.map(({ type, label, value, icon }, index) => {
          let color;
          let background;

          if (type === 'rest') {
            color = '';
            background = 'bg-border-form-default';
          } else if (type === 'in') {
            color = 'text-text-success-default';
            background = 'bg-bg-success-default';
          } else {
            color = 'text-text-error-default';
            background = 'bg-bg-error-default';
          }

          return (
            <Fragment key={`balance-${type}`}>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={cn(
                      'flex justify-center items-center w-7 h-7 aspect-square rounded-full',
                      background,
                    )}
                  >
                    <i className={cn('bx text-lg text-white', icon)} />
                  </span>
                  <span className={cn('body-lg-mid', color)}>{label}</span>
                </div>
                <span className={cn('title-lg-smbold', color)}>{value}</span>
              </div>
              {index < items.length - 1 && (
                <div key={`balance-divider-${type}`} className="w-0.5 h-12.5 bg-border-gray-soft" />
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default BalanceCard;
