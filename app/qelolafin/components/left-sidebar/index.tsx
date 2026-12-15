'use client';

import { createRef, forwardRef, useImperativeHandle, useState } from 'react';

import LeftSidebarContent from '@/app/qelolafin/components/left-sidebar/left-sidebar-content';
import { useEdgeSwipe, useIsMobile } from '@client/lib/hooks';
import { Drawer, DrawerContent } from '@uicomponents/drawer';

export interface LeftSidebarRef {
  show(): void;
  dismiss(): void;
}

const LeftSidebarComponent = forwardRef<LeftSidebarRef>((_, ref) => {
  const isMobile = useIsMobile();
  const [leftDrawer, setLeftDrawer] = useState(false);

  useEdgeSwipe({
    enabled: isMobile && !leftDrawer,
    onSwipeFromLeft: () => setLeftDrawer(true),
  });

  useImperativeHandle(ref, () => ({
    show() {
      setLeftDrawer(true);
    },
    dismiss() {
      setLeftDrawer(false);
    },
  }));

  return (
    <>
      <div className="block lg:hidden">
        <Drawer swipeDirection="left" open={leftDrawer} onOpenChange={setLeftDrawer}>
          <DrawerContent className="w-72 p-0 h-dvh">
            <div className="flex h-full min-h-0">
              <LeftSidebarContent />
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="hidden lg:flex lg:shrink-0">
        <LeftSidebarContent />
      </div>
    </>
  );
});

LeftSidebarComponent.displayName = 'LeftSidebarComponent';

const LeftSidebarRef = createRef<LeftSidebarRef>();

const LeftSidebar = () => {
  return <LeftSidebarComponent ref={LeftSidebarRef} />;
};

export class LeftSidebarMng {
  public static dismiss(): void {
    LeftSidebarRef.current?.dismiss();
  }

  public static show(): void {
    LeftSidebarRef.current?.show();
  }
}

export default LeftSidebar;
