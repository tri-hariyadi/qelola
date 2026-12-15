import { ReactNode } from 'react';

import LeftSidebar from '@/app/qelolafin/components/left-sidebar';

import RightSidebar from './components/right-sidebar';

const QelolaFinLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    // <div className="flex h-svh overflow-hidden">
    //   <LeftSidebar />
    //   <main className="min-w-0 flex-1 overflow-y-auto">
    //     <div className="px-4 lg:px-6">{children}</div>
    //   </main>
    //   <RightSidebar />
    // </div>
    <div className="h-svh overflow-y-auto">
      <div className="flex min-h-svh">
        <LeftSidebar />
        <main className="min-w-0 flex-1">
          <div className="px-4 lg:px-6">{children}</div>
        </main>
        <RightSidebar />
      </div>
    </div>
  );
};

export default QelolaFinLayout;
