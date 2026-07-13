import { RootState } from '@/core/store';
import vuexDefinitions from '@/modules/auth/store/enums';
import { ActionContext } from 'vuex'
import { AuthState, AuthUser } from './store';
import AuthClient from '@/modules/auth/services/auth-client'
import { toastController } from '@ionic/core';
import ProfileClient from '@/modules/profile/services/driver-client';
import { WiFile } from '@/core/interfaces';
import { alertCircleOutline } from 'ionicons/icons';
import router from '@/router';
import DriverClient from '@/modules/profile/services/driver-client';
import { loadingController } from '@ionic/vue';

type AuthActionContext = ActionContext<AuthState, RootState>

export default {
  [vuexDefinitions.enums.ACTIONS.SetToken]: (context: AuthActionContext, token: string): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateToken, token);
  },
  [vuexDefinitions.enums.ACTIONS.ClearToken]: (context: AuthActionContext): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateToken, null);
  },
  [vuexDefinitions.enums.ACTIONS.SetPhone]: (context: AuthActionContext, phone: string): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdatePhone, phone);
  },
  [vuexDefinitions.enums.ACTIONS.SetUsername]: (context: AuthActionContext, username: string): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateUsername, username);
  },
  [vuexDefinitions.enums.ACTIONS.ClearPhone]: (context: AuthActionContext): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdatePhone, null);
  },
  [vuexDefinitions.enums.ACTIONS.SetProfile]: (context: AuthActionContext, authUser: AuthUser): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateProfile, authUser);
  },
  [vuexDefinitions.enums.ACTIONS.CreateProfile]: async (context: AuthActionContext, user: any): Promise<void> => {
    context.state.loading = true;
    try {
      const loading = await loadingController.create({
        spinner: 'crescent'
      })
      await loading.present();
      const response = await AuthClient.createAuthUser(
        {
          name: user.name,
          surname: user.surname,
          email: user.email,
          terms: user.terms,
          password: user.password,
          passwordConfirm: user.confirmPassword,
          role: 'DRIVER'
        },
      );
      if(!context.state.authUser?.userDriver) {
        const response = await DriverClient.createUserDriver();
        if(response.data.success) {
          context.commit(vuexDefinitions.enums.MUTATIONS.UpdateProfile, response.data.data);
        }
      }
      if (response?.data.errorMessage) {
        const toast = await toastController
          .create({
            message: response.data.errorMessage,
            duration: 3000,
            icon: alertCircleOutline,
            position: 'top',
            color: 'danger'
          });
        context.state.loading = false;
        return toast.present();
      } else {
        context.commit(vuexDefinitions.enums.MUTATIONS.UpdateProfile, response?.data.data)
        router.push('/profile-payment');
      }
    } catch(e: any) {
      if(e.response.data.message === 'USER.ERROR' && ! e.response.data.errorMessage) {
        const toast = await toastController
          .create({
            message: e.response.data.data.terms.equals,
            duration: 3000,
            icon: alertCircleOutline,
            position: 'top',
            color: 'danger'
          });
        toast.present();
        context.state.loading = false;
      }
    } finally {
      await loadingController.dismiss();
    }
  },
  [vuexDefinitions.enums.ACTIONS.SetProfilePic]: async (context: AuthActionContext, profilePic: any): Promise<void> => {
    const result =  await ProfileClient.profilePic(profilePic)
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateProfile, {
        ...context.rootState.auth.authUser,
        profile_pic: result.data.data.profile_pic
    });
  },
};
