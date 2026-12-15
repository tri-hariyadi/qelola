'use client';

import { createRef } from 'react';

import ResponsiveModal from './responsive-modal';
import { ResponsiveModalConfig, ResponsiveModalProps, ResponsiveModalRef } from './types';

const ModalRef = createRef<ResponsiveModalRef>();

const Modal = (props: ResponsiveModalProps) => {
  return <ResponsiveModal ref={ModalRef} {...props} />;
};

export class ModalMng {
  public static dismiss(): void {
    ModalRef.current?.dismiss();
  }

  public static show(config?: ResponsiveModalConfig): void {
    ModalRef.current?.show(config);
  }
}

export default Modal;
