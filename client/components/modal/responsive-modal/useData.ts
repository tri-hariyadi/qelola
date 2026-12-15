import { ForwardedRef, useCallback, useImperativeHandle, useRef, useState } from 'react';

import { useMediaQuery, useUpdateEffect } from '@/client/lib/hooks';

import { ResponsiveModalConfig, ResponsiveModalRef } from '../types';

interface IUseDataParams {
  ref: ForwardedRef<ResponsiveModalRef>;
}

const useData = ({ ref }: IUseDataParams) => {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<ResponsiveModalConfig | undefined>(undefined);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const timeoutID = useRef<NodeJS.Timeout | null>(null);

  const clearTimeoutID = () => {
    if (timeoutID.current) {
      clearTimeout(timeoutID.current);
      timeoutID.current = null;
    }
  };

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      setOpen(nextOpen);
      config?.onOpenChange?.(nextOpen);
    },
    [config],
  );

  useImperativeHandle(ref, () => ({
    show(config) {
      setConfig({
        title: 'Terjadi Kesalahan',
        description:
          'Kami mengalami kendala saat memuat data. Silakan coba lagi untuk lanjutkan prosesmu.',
        ...config,
      });
    },
    dismiss() {
      setOpen(false);
    },
  }));

  useUpdateEffect(() => {
    if (config) {
      setOpen(true);
    }
  }, [config]);

  useUpdateEffect(() => {
    if (!open) {
      timeoutID.current = setTimeout(() => setConfig(undefined), 250);
    }

    return clearTimeoutID;
  }, [open]);

  return {
    isDesktop,
    open,
    setOpen,
    config,
    handleOpenChange,
  };
};

export default useData;
