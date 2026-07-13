import AuthClient from '@/modules/auth/services/auth-client';
import router from '@/router';
import store from '@/core/store/index';
import enums from '@/modules/auth/store/enums';
import { AuthUser } from '@/modules/auth/store/store';

export async function registerGuard() {
  AuthClient.checkUsertoken().then((result: any) => {
    const authUser: AuthUser = result?.data.data.user;
    store.dispatch(enums.namespaced.ACTIONS.SetProfile, { ...authUser });
    if(authUser) {
      router.replace('/home');
    }
  }).catch(error => {
    console.log(error);
  });
}