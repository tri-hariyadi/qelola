'use client';

import { createRef, forwardRef, useImperativeHandle, useState } from 'react';

import { useEdgeSwipe, useIsMobile } from '@client/lib/hooks';
import { Drawer, DrawerContent } from '@uicomponents/drawer';

import RightSidebarContent from './right-sidebar-content';
import { RightSidebarRef } from './types';

const RightSidebarComponent = forwardRef<RightSidebarRef>((_, ref) => {
  const isMobile = useIsMobile();
  const [rightDrawer, setRightDrawer] = useState(false);

  useEdgeSwipe({
    enabled: isMobile && !rightDrawer,
    onSwipeFromRight: () => setRightDrawer(true),
  });

  useImperativeHandle(ref, () => ({
    show() {
      setRightDrawer(true);
    },
    hide() {
      setRightDrawer(false);
    },
  }));

  return (
    <>
      <div className="block lg:hidden">
        <Drawer swipeDirection="right" open={rightDrawer} onOpenChange={setRightDrawer}>
          <DrawerContent className="w-72 p-0 h-dvh">
            <div className="flex h-full min-h-0">
              <RightSidebarContent />
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="hidden 2xl:flex 2xl:shrink-0">
        <RightSidebarContent />
      </div>
    </>
  );
});

RightSidebarComponent.displayName = 'RightSidebarComponent';

const RightSidebarReference = createRef<RightSidebarRef>();

const RightSidebar = () => {
  return <RightSidebarComponent ref={RightSidebarReference} />;
};

export class RightSidebarMng {
  public static hide(): void {
    RightSidebarReference.current?.hide();
  }

  public static show(): void {
    RightSidebarReference.current?.show();
  }
}

export default RightSidebar;
