import authStore, { AuthState } from "@/modules/auth/store/store";
import notificationStore, { NotificationState } from "@/modules/notification/store/store";
import profileStore, { ProfileState } from "@/modules/profile/store/store";

import { createStore, Module } from 'vuex'
import configStore, { ConfigState } from "./config/store";

export interface RootState {
    auth: AuthState
    profile: ProfileState,
    notification: NotificationState,
    config: ConfigState
}

const store = createStore({
    modules: {
        auth: authStore as Module<AuthState, RootState>,
        profile: profileStore as Module<ProfileState, RootState>,
        notification: notificationStore as Module<NotificationState, RootState>,
        config: configStore as Module<ConfigState, RootState>
    }
})

export default store
