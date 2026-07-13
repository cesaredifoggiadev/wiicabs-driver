import actions from '@/modules/notification/store/actions';
import getters from '@/modules/notification/store/getters';
import mutations from '@/modules/notification/store/mutations';
import { InjectionKey } from 'vue'
import { Store } from 'vuex'

export interface Notification {
  title: string | null,
  message: string | null,
  reciver: string | null
}
export interface NotificationState {
  notifications: Notification[]
  loading: boolean 
}
export const notificationState = {
    notifications: [],
    loading: false
  }
  

export const key: InjectionKey<Store<NotificationState>> = Symbol()

export default ({
  state: (): NotificationState => (notificationState),
  namespaced: true,
  getters: {
    ...getters,
  },
  mutations: {
    ...mutations,
  },
  actions: {
    ...actions,
  },
});
