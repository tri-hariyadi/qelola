'use client';

import { forwardRef } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';

import ModalImage from './modal-image';
import useData from './useData';

import { ResponsiveModalProps, ResponsiveModalRef } from '../types';

const ResponsiveModal = forwardRef<ResponsiveModalRef, ResponsiveModalProps>(
  ({ children }, ref) => {
    const data = useData({ ref });

    if (!data.config) return null;

    if (data.isDesktop) {
      return (
        <Dialog open={data.open} onOpenChange={data.handleOpenChange}>
          <DialogContent className="sm:max-w-md rounded-3xl pt-2" showCloseButton={false}>
            {children ?? (
              <>
                <DialogClose
                  type="button"
                  aria-label="Close"
                  className="absolute right-4 top-5 rounded-full p-1.5 text-muted-foreground transition-colors bg-muted w-8 h-8 flex justify-center items-center"
                >
                  <i className="bx bx-x text-xl"></i>
                </DialogClose>
                <DialogHeader className="flex flex-col justify-center items-center mb-8 mt-7">
                  <ModalImage imageName={data.config?.image_name} />
                  <DialogTitle className="title-sm-smbold text-center mb-2">
                    {data.config?.title}
                  </DialogTitle>
                  {data.config?.description && (
                    <DialogDescription className="body-lg-reg text-center">
                      {data.config.description}
                    </DialogDescription>
                  )}
                </DialogHeader>
                <DialogFooter className="pb-2 justify-center sm:justify-center items-center">
                  {data.config.buttons?.map((value, index) => (
                    <DrawerClose
                      key={`dialog-${index}`}
                      render={
                        <Button
                          className="rounded-3xl h-14 bg-theme-bg-gradient cursor-pointer hover:bg-theme-bg-pressed flex flex-1"
                          onClick={() =>
                            data.config?.onAction?.(value.action, () => data.setOpen(false))
                          }
                        >
                          <span className="title-sm-smbold text-white">{value.title}</span>
                        </Button>
                      }
                    />
                  ))}
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      );
    }

    return (
      <Drawer open={data.open} onOpenChange={data.handleOpenChange}>
        <DrawerContent className="data-[swipe-direction=down]:rounded-t-3xl">
          {children ? (
            <div className="px-4 pb-6">{children}</div>
          ) : (
            <>
              <DrawerClose
                type="button"
                aria-label="Close"
                className="absolute right-4 top-6 rounded-full p-1.5 text-muted-foreground transition-colors bg-muted w-8 h-8 flex justify-center items-center"
              >
                <i className="bx bx-x text-xl"></i>
              </DrawerClose>
              <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-bg-gray-default dark:bg-muted" />
              <DrawerHeader className="text-left mb-8 mt-4">
                <ModalImage imageName={data.config?.image_name} />
                <DrawerTitle className="title-sm-smbold mb-2">{data.config?.title}</DrawerTitle>
                {data.config?.description && (
                  <DrawerDescription className="body-lg-reg">
                    {data.config.description}
                  </DrawerDescription>
                )}
              </DrawerHeader>
              <DrawerFooter className="pb-6">
                {data.config.buttons?.map((value, index) => (
                  <DrawerClose
                    key={`drawer-${index}`}
                    render={
                      <Button
                        className="rounded-3xl h-14 bg-theme-bg-gradient cursor-pointer hover:bg-theme-bg-pressed"
                        onClick={() =>
                          data.config?.onAction?.(value.action, () => data.setOpen(false))
                        }
                      >
                        <span className="title-sm-smbold text-white">{value.title}</span>
                      </Button>
                    }
                  />
                ))}
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    );
  },
);

ResponsiveModal.displayName = 'ResponsiveModal';

export default ResponsiveModal;
