import { IDataError } from '@/types/api';
import { t } from '@lib/i18n';

class AppData {
  public static get processFailedRefresh(): IDataError {
    return this.createBtSheetProcessFailed();
  }

  public static get processFailedDismiss(): IDataError {
    return this.createBtSheetProcessFailed({ button: { action: 'dismiss' } });
  }

  public static get comingSoon(): IDataError {
    return {
      error_type: 'bottom_sheet',
      image_name: 'failed_sad',
      title: t('coming_soon_title'),
      description: t('coming_soon_desc'),
      is_dismissable: true,
      buttons: [
        {
          title: t('understand_btn_title'),
          action: 'dismiss',
          type: 'primary',
        },
      ],
    };
  }

  public static serverMaintenance(app: string = 'Qelola Financial'): IDataError {
    return {
      error_type: 'bottom_sheet',
      image_name: 'warning',
      title: t('failed_server_maintenance_title'),
      description: t('failed_server_maintenance_desc', { app }),
      is_dismissable: true,
      buttons: [
        {
          title: t('understand_btn_title'),
          action: 'dismiss',
          type: 'primary',
        },
      ],
    };
  }

  public static get apiLimit(): IDataError {
    return {
      error_type: 'bottom_sheet',
      image_name: 'warning',
      title: t('failed_api_limit_title'),
      description: t('failed_api_limit_desc'),
      is_dismissable: true,
      buttons: [
        {
          title: t('understand_btn_title'),
          action: 'dismiss',
          type: 'primary',
        },
      ],
    };
  }

  public static get internalSystemError(): IDataError {
    return {
      error_type: 'bottom_sheet',
      image_name: 'failed_sad',
      title: t('unhandled_error_title'),
      description: t('unhandled_error_desc'),
      is_dismissable: true,
      buttons: [
        {
          title: t('understand_btn_title'),
          action: 'dismiss',
          type: 'secondary',
        },
      ],
    };
  }

  public static createBtSheetProcessFailed({
    title = t('failed_process_title'),
    description = t('failed_process_desc'),
    button,
  }: Partial<Pick<IDataError, 'title' | 'description'>> & {
    button?: Partial<IDataError['buttons'][number]>;
  } = {}): IDataError {
    return {
      error_type: 'bottom_sheet',
      image_name: 'failed_sad',
      is_dismissable: true,
      title,
      description,
      buttons: [
        {
          title: button?.title || t('failed_btn_title'),
          action: button?.action || 'refresh',
          type: button?.type || 'primary',
        },
      ],
    };
  }
}

export default AppData;
