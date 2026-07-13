import { VehicleConfig } from '@/core/store/config/enums';
import { InjectionKey } from 'vue';
import { Store } from 'vuex';
import actions from './actions';
import getters from './getters';
import mutations from './mutations';

export const configState = {
  modules: {
    vehicle: {
      columns: [],
      orderBy: [],
      filter: [],
      label: ''
    }
  }
};

export interface ConfigState {
  modules: {
    vehicle: VehicleConfig
  }
}

export const key: InjectionKey<Store<ConfigState>> = Symbol("Config");
export default ({
  state: (): ConfigState => (configState),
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
