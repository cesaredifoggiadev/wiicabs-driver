import { RootState } from '@/core/store';
import vuexDefinitions from '@/modules/notification/store/enums';
import { ActionContext } from 'vuex'
import { NotificationState } from './store';
import { toastController } from '@ionic/core';
import { alertCircleOutline } from 'ionicons/icons';
import NotificationClient from '../services/notification-client';

type NotificationActionContext = ActionContext<NotificationState, RootState>

export default {
    [vuexDefinitions.enums.ACTIONS.setAllNotification]: async (context: NotificationActionContext): Promise<void> => {
        context.state.loading = true;
        try {
            const response = await NotificationClient.getAllNotification();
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
                toast.present();
            } else {
                context.commit(vuexDefinitions.enums.MUTATIONS.updateAllNotification, response.data.data);
                context.state.loading = false;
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
        }
    },  
    [vuexDefinitions.enums.ACTIONS.readAllNotification]: async (context: NotificationActionContext): Promise<void> => {
        context.state.loading = true;
        try {
            const response = await NotificationClient.readAllNotification();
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
                toast.present();
            } else {
                context.commit(vuexDefinitions.enums.MUTATIONS.updateAllNotification, response.data.data);
                context.state.loading = false;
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
        }
    },  
};