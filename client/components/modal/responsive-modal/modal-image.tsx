import { cn } from '@/client/lib/utils';

import { ResponsiveModalConfig } from '../types';

const ModalImage = ({ imageName }: { imageName: ResponsiveModalConfig['image_name'] }) => {
  const defaultClassName = cn(
    'bg-linear-45 from-theme-bg-default from-35% to-bg-white to-80% bg-clip-text',
    'inline-block mb-3 text-[150px] text-transparent',
  );

  if (imageName === 'warning') {
    return <i className={cn('bx bx-alert-triangle', defaultClassName)}></i>;
  }

  return <i className={cn('bx bx-sad', defaultClassName)}></i>;
};

export default ModalImage;
