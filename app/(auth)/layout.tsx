import { ReactNode } from 'react';

const AuthLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return <div className="w-full mobile:w-105 lg:w-full mx-auto h-svh">{children}</div>;
};

export default AuthLayout;
