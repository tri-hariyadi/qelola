'use client';

import { ReactNode, useEffect, useState } from 'react';

const ViewportBoundary = ({
  children,
  placeholder = null,
}: {
  children: ReactNode;
  placeholder?: ReactNode;
}) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return <>{mounted ? children : placeholder}</>;
};

export default ViewportBoundary;
