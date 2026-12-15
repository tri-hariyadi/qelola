'use client';

import { useState } from 'react';

import CardLines from '@/app/qelolafin/components/right-sidebar/card-lines';
import { cn } from '@client/lib/utils';
import { Progress } from '@uicomponents/progress';

const RightSidebarContent = () => {
  const [open, setOpen] = useState(true);

  return (
    <aside
      inert={!open}
      className={cn(
        'sticky top-0 h-svh self-start shrink-0 overflow-hidden bg-card transition-[width] duration-300 ease-in-out',
        open ? 'w-72 lg:w-98 lg:border-l' : 'w-0',
      )}
    >
      <div
        className={cn(
          'h-full w-72 lg:w-98 overflow-y-auto overscroll-contain',
          'scrollbar-none [&::-webkit-scrollbar]:hidden',
        )}
      >
        <div className="relative">
          <div className="relative w-full h-37.5 bg-[#FFC0CB] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(at_90%_0%,#B06AFF_0%,transparent_60%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(at_10%_15%,#C2E5FF_0%,transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(at_40%_60%,#FFB1C1_0%,transparent_60%)]"></div>
          </div>
          <div
            className={cn(
              'flex justify-center items-center',
              'w-24 h-24 border-[3px] border-theme-border-default bg-white rounded-full',
              'headline-sm-smbold text-theme-txt-default',
              'absolute -bottom-12 left-4 lg:left-6',
            )}
          >
            TH
          </div>
        </div>

        <div className="mt-18 px-4 lg:px-6">
          <span className="block title-md-smbold lg:title-lg-smbold mb-1">Tri Hariyadi</span>
          <span className="block body-lg-smbold lg:title-sm-reg text-text-black-300 dark:text-text-black-200">
            trihariyadi24@gmail.com
          </span>
        </div>

        <div className="mt-8 px-4 lg:px-6 border-b pb-18">
          <div className="flex items-center mb-4 lg:mb-6">
            <span className="flex-1 body-lg-smbold lg:title-sm-smbold">Rekening Saya</span>
            <button className="flex items-center gap-0.5 lg:gap-2 cursor-pointer">
              <i className="bx bx-plus text-sm lg:text-lg text-theme-txt-default" />
              <span className="body-sm-smbold lg:body-lg-smbold text-theme-txt-default">
                Tambah Rekening
              </span>
            </button>
          </div>

          <div className="relative scale-[0.95] origin-top-left">
            <div className="absolute top-0 left-0">
              <div className="flex h-35 w-60 lg:h-47.5 lg:w-79 rounded-2xl overflow-hidden relative">
                <div className="w-1/2 h-full bg-[#FFC0CB] overflow-hidden absolute right-0 -z-20">
                  <div className="absolute inset-0 bg-[radial-gradient(at_90%_0%,#B06AFF_0%,transparent_60%)]"></div>
                  <div className="absolute inset-0 bg-[radial-gradient(at_10%_15%,#C2E5FF_0%,transparent_50%)]"></div>
                  <div className="absolute inset-0 bg-[radial-gradient(at_40%_60%,#FFB1C1_0%,transparent_60%)]"></div>
                </div>
                <div className="w-[70%] bg-[#344054] p-4 h-full flex flex-col">
                  <span className="flex-1 body-lg-smbold lg:title-sm-smbold text-white">
                    Tri Hariyadi
                  </span>
                  <div>
                    <span className="block mb-2 body-sm-smbold lg:body-md-smbold text-white">
                      Gopay
                    </span>
                    <span className="block body-lg-smbold lg:title-sm-smbold text-white">
                      089660278554
                    </span>
                  </div>
                </div>
                <div className="absolute -z-10">
                  <CardLines />
                </div>
              </div>
            </div>

            <div
              className={cn(
                'h-32.5 w-60 lg:h-47.5 lg:w-79',
                'flex px-4 py-2 lg:p-4 rounded-2xl overflow-hidden bg-theme-bg-default',
                'relative left-6.25 lg:left-10.5 top-9.75 -z-30',
              )}
            >
              <div className="w-full h-full flex flex-col">
                <span className="flex-1 title-sm-smbold text-white">BCA</span>
                <div>
                  <span className="block mb-2 body-md-smbold text-white">Gopay</span>
                  <span className="block body-lg-smbold lg:title-sm-smbold text-white">
                    1234 1234 1234 1234
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-end items-center shrink-0">
                <div className="w-5 h-5 lg:w-6 lg:h-6 aspect-square mb-0.5 bg-[#ED7467] rounded-full" />
              </div>
              <div className="absolute -bottom-15 -left-7.5 lg:-bottom-6 lg:left-0 -z-10">
                <CardLines />
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 lg:px-6 pt-6">
          <div className="flex items-center mb-6">
            <span className="flex-1 body-lg-smbold lg:title-sm-smbold">My Budget</span>
            <i className="bx bx-dots-vertical-rounded text-lg lg:text-2xl" />
          </div>

          <div className="flex items-center bg-[#F5FAFF] p-4 rounded-[12px] gap-4">
            <div className="h-10 w-10 aspect-square bg-[#D1E9FF] rounded-full flex justify-center items-center">
              <i className="bx bx-tv text-lg text-[#175CD3]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between w-full mb-2">
                <span className="body-md-mid text-[#194185]">Subcription</span>
                <span className="body-sm-reg text-[#175CD3]">Sisa Rp200.000</span>
              </div>
              <Progress
                value={70}
                className={cn(
                  'w-full',
                  '**:data-[slot=progress-indicator]:h-2 **:data-[slot=progress-indicator]:bg-[#175CD3] **:data-[slot=progress-indicator]:rounded-full',
                  '**:data-[slot=progress-track]:h-2 **:data-[slot=progress-track]:bg-[#BED9FF] **:data-[slot=progress-track]:rounded-full',
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default RightSidebarContent;
