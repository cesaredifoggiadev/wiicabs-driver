
import vuexDefinitions from '@/modules/notification/store/enums';
import { NotificationState } from './store';

export default {
[vuexDefinitions.enums.GETTERS.getAllNotification]:
    (state: NotificationState | null) => state?.notifications || null,
  
};
