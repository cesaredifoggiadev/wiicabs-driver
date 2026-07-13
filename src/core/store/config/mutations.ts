import vuexDefinitions from '@/core/store/config/enums';
import { ConfigState } from '@/core/store/config/store';
import { nextTick } from 'vue';

export default {
  [vuexDefinitions.enums.MUTATIONS.UpdateConfig](
    state: ConfigState,
    configs: ConfigState
  ): void {
    console.log(configs)
    state.modules = configs.modules;
  },
};
