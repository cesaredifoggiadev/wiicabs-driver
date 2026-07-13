import AuthClient from '@/modules/auth/services/auth-client';
import router from '@/router';
import storeDefs from '@/modules/auth/store/enums';
import { AuthUser } from '@/modules/auth/store/store';
import { useStore } from 'vuex';

export async function authGuard() {
  const store = useStore();
  const authUser: AuthUser = store.getters[storeDefs.namespaced.GETTERS.GetAuthUser]
  try {
    console.log('authGuard', authUser);
    console.log('authGuard', sessionStorage.getItem('token'));
    if(!authUser) {
      const result = await AuthClient.checkUsertoken();
      if(!!result && result?.data?.success && result?.data?.data.user)
      {
        store.dispatch(storeDefs.namespaced.ACTIONS.SetProfile, { ...result?.data?.data.user });
        return true;
      }
      return false;
    }
    if(sessionStorage.getItem('token') && authUser) {
      console.log('authGuard', 'true')
      return true;
    } else {
      return false;
    }
  } catch (error) {
    sessionStorage.setItem('token', '')
    router.push('/login');
    console.error(error);
    // TODO: aggiungere tooltip messaggio di errore
  }
}