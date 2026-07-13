import vuexDefinitions from '@/modules/notification/store/enums';
import { NotificationState } from './store';

export default {
    [vuexDefinitions.enums.MUTATIONS.updateAllNotification](
        state: NotificationState, 
        payload: any
      ): void {
        state.notifications = payload;
      },
};
