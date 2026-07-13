import vuexDefinitions from '@/core/store/config/enums';
import { ConfigState } from '@/core/store/config/store';

export default {
  [vuexDefinitions.enums.GETTERS.GetConfig]:
    (state: ConfigState) => state,
};
