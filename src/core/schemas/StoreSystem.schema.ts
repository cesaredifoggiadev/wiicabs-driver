export type StoreItemType = {
  [key: string]: string
};

export type StoreStructureType = {
  GETTERS: StoreItemType,
  MUTATIONS: StoreItemType,
  ACTIONS: StoreItemType
}

export type StoreStructureInputType = {
  [key in keyof StoreStructureType]: string[]
}

export interface StoreSystemSchema {
  namespaced: StoreStructureType,
  enums: StoreStructureType
}