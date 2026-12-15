import { ReactNode } from 'react';

type ModalAction = 'refresh' | 'dismiss';
type ModalType = 'primary' | 'outline';

interface ResponsiveModalConfig {
  onOpenChange?: (open: boolean) => void;
  image_name?: 'unhappy' | 'warning' | 'maintenance';
  image_path?: string;
  title?: string;
  description?: string;
  is_dismissable?: boolean;
  buttons?: Array<{
    title: string;
    action: ModalAction;
    type: 'primary' | 'outline';
  }>;
  onAction?: (action: ModalAction, dismiss: () => void) => void;
  children?: ReactNode;
}

export interface ResponsiveModalRef {
  show(config?: ResponsiveModalConfig): void;
  dismiss(): void;
}

type ResponsiveModalProps = Readonly<{
  children?: ReactNode;
}>;
