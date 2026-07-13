import actions from '@/modules/profile/store/actions';
import getters from '@/modules/profile/store/getters';
import mutations from '@/modules/profile/store/mutations';
import { Position } from '@/modules/rides/index';
import { InjectionKey } from 'vue'
import { Store } from 'vuex'

export interface DriverDocument {
  idcard: File | null,
  licence: File | null,
}

export interface Area {
  diameter: number,
  position: Position,
}
export interface PersonalDocument {
  document_doc: string | null,
  document_name: string | null,
  licence_name: string | null,
  licence_doc: string | null,
}
export interface ProfileState {
  vehicles: Vehicle[] | null,
  brands: Brand[],
  brand: Brand | null,
  models: string[],
  name: string,
  phone: string,
  p_iva: string,
  sku: string,
  address: string,
  pec: string,
  isEnabled?: boolean,
  payload_create_driver: PayloadCreateDriver | null,
  loading: boolean,
}

export interface Vehicle {
  _id?: string,
  index?: number,
  year: string,
  make: string,
  model: string,
  type: string,
  seats: string,
  plate: string,
  isEnabled?: boolean,
  vehicle_document: string,
  book_document: string,
  book_document_name: string,
  vehicle_document_name: string,
  licenze_document: string,
  licenze_document_name: string,
  driver?: string,
  __v?: number,
}
export interface SearchModel {
  brand: string,
  model: string,
}

export interface Brand {
  brand: string,
  models: string[],
}

export interface PayloadCreateDriver {
  iban: string,
  vechicle: string[]
  documents: PersonalDocument
}

export const ProfileState = {
  brands: [],
  brand: null,
  vehicles: [],
  models: [],
  name: '',
  phone: '',
  p_iva: '',
  sku: '',
  address: '',
  pec: '',
  isEnabled: false,
  payload_create_driver: null,
  loading: false,
}

export const key: InjectionKey<Store<ProfileState>> = Symbol()

export default ({
  state: (): ProfileState => (ProfileState),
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
})
