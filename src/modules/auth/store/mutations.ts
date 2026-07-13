import vuexDefinitions from '@/modules/auth/store/enums';
import { AuthState, AuthUser} from './store';

export default {
  [vuexDefinitions.enums.MUTATIONS.UpdatePhone](
    state: AuthState, 
    phone: string
  ): void {
    state.phone = phone;
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateUsername](
    state: AuthState, 
    username: string
  ): void {
    state.username = username;
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateToken](
    token: string
  ): void {
    sessionStorage.setItem('token', token)
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateProfile](
    state: AuthState,
    authState: AuthUser,
  ): void {
    state.authUser = authState;
  },
};
