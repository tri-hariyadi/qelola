import { ModalMng } from '@/client/components';
import RemoteDataSource from '@/client/lib/data/RemoteDataSource';
import { languageStore } from '@client/lib/language-store';

import { TAuthResponse } from './response-schema';
import { IAuthRemoteDataSource, LoginPayload, RegisterPayload } from './types';

import { ApiResult } from '../../api/types';
import { RequestParams } from '../types';

class AuthRemoteDataSource extends RemoteDataSource implements IAuthRemoteDataSource {
  async register(params: RequestParams<RegisterPayload>): Promise<ApiResult<TAuthResponse>> {
    const resp = await this.post<TAuthResponse>({ url: 'register', payload: params.payload });

    if (!resp.success && resp.errors) {
      if (params.setError) {
        this.applyServerErrors(params.setError, resp.errors);
        return resp;
      }
    }

    return resp;
  }

  async login(params: RequestParams<LoginPayload>): Promise<ApiResult<TAuthResponse>> {
    const resp = await this.post<TAuthResponse>({ url: 'login', payload: params.payload });
    if (!resp.success && resp.errors && params.setError) {
      this.applyServerErrors(params.setError, resp.errors);
      return resp;
    }

    if (!resp.success && resp.data?.error_type === 'bottom_sheet') {
      ModalMng.show({
        title: resp.data.title,
        description: resp.data.description,
        buttons: resp.data.buttons,
      });
    }

    return resp;
  }

  logout(): Promise<string> {
    throw new Error('Method not implemented.');
  }
}

export default new AuthRemoteDataSource(languageStore.get);
