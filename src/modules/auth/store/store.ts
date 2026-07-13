import actions from '@/modules/auth/store/actions';
import getters from '@/modules/auth/store/getters';
import mutations from '@/modules/auth/store/mutations';
import { Vehicle } from '@/modules/profile/store/store';
import { InjectionKey } from 'vue'
import { Store } from 'vuex'


export interface AuthState {
  phone: string | null,
  username: string | null,
  authUser: AuthUser | null,
  loading: boolean,
  disabledNext: boolean
}

export interface AuthUser {
  name: string
  surname: string
  email: string
  role: string
  phone: string
  terms: boolean
  profile_pic: string
  stripe_id: string
  userDriver: UserDriver
}

export interface Place {
  address: string;

  position: {
    lat: number
    lng: number
  };
}

export interface Area {
  position: {
    lat: number
    lng: number
  };

  diameter: number;
}

interface DriverDocuments {
  idcard: string;
  driving_license: string;
  kb: string;
}

export interface UserDriver {
  documents: DriverDocuments;
  vehicles: Vehicle[];
  has_vip: boolean;
  iban: string;
  last_connection: Date | null;
  last_position: Place | null;
  area: Area;
}
export interface Customer {
  name: string
  surname: string
  email: string
  role: string
  phone: string
  terms: boolean
  profile_pic: string
  stripe_id: string
}

export interface CreateAuthUser {
  name: string
  surname: string
  email: string
  role: string
  password: string,
  passwordConfirm: string,
  terms: boolean
}

export interface UpdateAuthUser {
  name: string
  surname: string
}

export const authState = {
  token: '',
  phone: null,
  username: null,
  authUser: null,
  loading: false,
  disabledNext: true,
}

export const key: InjectionKey<Store<AuthState>> = Symbol()

export default ({
  state: (): AuthState => (authState),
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
