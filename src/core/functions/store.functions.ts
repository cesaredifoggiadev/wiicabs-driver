import { StoreStructureInputType, StoreStructureType, StoreSystemSchema } from "../schemas/StoreSystem.schema";
import { capitalizeFirstLetter } from "../helpers";
import { ActionContext } from "vuex";
/**
 * Funzione / Hook utile per destrutturare la struttura interna
 * utilizzata per gestire lo store vuex all'interno dell'applicativo.
 * 
 * Con questa funzione è possibile estrapolare in un secondo momento
 * tutte quelle proprietà che corrisponderanno a getters, mutations, actions
 * senza dover dichiarare tutto l'object path non necessario e verboso
 * @param data oggetto enums usato dal sistema di libreria per intercettare i valori per store vuex
 * @param key chiave "GETTERS" | "MUTATIONS" | "ACTIONS", default "GETTERS"
 * @returns Oggetto da destrutturare
 */
export const useDestructStore = (data: StoreSystemSchema, key: keyof StoreStructureType = "GETTERS") => {

  const {
    "enums" : { [key] : result }
  } = data;

  return result;
};

/**
 * Funzione / Hook da utilizzare per generare tutto l'oggetto utile
 * per la libreria interna da utilizzare con vuex / store management 
 * @param data oggetto di input Store con getters mutations e actions
 * @param moduleName nome del modulo
 * @returns oggetto utile per libreria interna usata per gestire lo store
 */
export const useStoreEnums
  : (data: StoreStructureInputType, moduleName: string) => StoreSystemSchema
  = (data, moduleName) => {

  const enums : StoreStructureType = {
    GETTERS: {},
    MUTATIONS: {},
    ACTIONS: {}
  };

  const namespaced : StoreStructureType = {
    GETTERS: {},
    MUTATIONS: {},
    ACTIONS: {}
  }
  
  for(const key in data) {
    for (const value of data[key as keyof StoreStructureType]) {
      enums[key as keyof StoreStructureType][value] = value;
      namespaced[key as keyof StoreStructureType][value] = `${moduleName}/${value}`;
    }
  }

  return {
    enums,
    namespaced
  } as StoreSystemSchema;
};

// ------------------
// GENERATORS
// ------------------

type GenerateGettersReturnType<T> = {
  [key: string] : (state: T) => any
}

/**
 * Funzione / Hook per la generazione dei getters dello store globale o modulo
 * @param stateData state del modulo o dello store globale da analizzare
 * @returns Ritorna un oggetto da integrare tra i getters dello store
 */
export const useGenerateGetters
  : <T>(stateData: T) => GenerateGettersReturnType<T>
  = <T>(stateData : T) => {

    const returnData : GenerateGettersReturnType<T> = {};

    for (const key in stateData) {
      type ValueType = T[typeof key];
      const keyFunction = `Get${capitalizeFirstLetter(key)}`;
      const cb : (state : T) => ValueType = state => state[key]
      returnData[keyFunction] = cb;
    }

    return returnData;
}

type GenerateMutationsReturnType<T> = {
  [key: string] : (state: T, value: any) => void
}

/**
 * Funzione / Hook per generare i mutations da utilizzare per lo store del modulo o globale
 * @param stateData state del modulo o store globale da analizzare
 * @returns Ritorna un oggetto da utilizzare come dato per i mutations dello store
 */
export const useGenerateMutations
: <T>(stateData: T) => GenerateMutationsReturnType<T>
= <T>(stateData : T) => {
  
  const returnData : GenerateMutationsReturnType<T> = {};
  
  for (const key in stateData) {
    type ValueType = T[typeof key];
    const keyFunction = `Update${capitalizeFirstLetter(key)}`;
    const cb : (state : T, value : ValueType) => void = (state, value) => { state[key] = value; }
    returnData[keyFunction] = cb;
  }
  
  return returnData;
};

type GenerateActionsReturnType<T, R> = {
  [key: string] : (context: ActionContext<T, R>, value: any) => void
}

/**
 * Funzione / Hook per generare le actions da usare per lo store modulo o globale
 * @param stateData state del modulo o store globale da analizzare
 * @returns Ritorna un oggetto utile per lo store da usare per actions
 */
export const useGenerateActions
  : <T, R>(stateData: T) => GenerateActionsReturnType<T, R>
  = <T, R = any>(stateData : T) => {

    type CustomActionContext = ActionContext<T, R>;

    const returnData : GenerateActionsReturnType<T, R> = {};

    for (const key in stateData) {
      type ValueType = T[typeof key];
      const keyFunction = `Set${capitalizeFirstLetter(key)}`;
      const keyFunctionMutation = `Update${capitalizeFirstLetter(key)}`;
      const cb : (context : CustomActionContext, value?: ValueType) => void = (context, value) => {
        if(value) context.commit(keyFunctionMutation, value);
        else context.commit(keyFunctionMutation);
      }
      returnData[keyFunction] = cb;
    }

    return returnData;
};

/**
 * Funzione / Hook che ha lo scopo di generare uno store utile per il modulo o globale
 * @param data state da analizzare e usare come dato per lo store
 * @param extra dati aggiuntivi non obbligatori
 * @returns ritorna uno store
 */
export const useGenerateStore
  : <T, R>(data: T, extra?: any) => any
  = <T, R>(data: T, extra: any) => ({
    state: (): T => (data),
    namespaced: true,
    getters: {
      ...useGenerateGetters<T>(data),
      ...extra?.getters
    },
    mutations: {
      ...useGenerateMutations<T>(data),
      ...extra?.mutations
    },
    actions: {
      ...useGenerateActions<T, R>(data),
      ...extra?.actions
    }
});

/**
 * Funzione / Hook che genera gli enums e namespaced utile per la gestione store dell'applicativo
 * @param data state del modulo o globale da analizzare
 * @param moduleName nome del modulo corrente
 * @returns ritorna l'oggetto StoreSystemSchema utile per il modulo
 */
export const useGenerateEnums
  : <T>(data: T, moduleName: string) => StoreSystemSchema 
  = <T>(data: T, moduleName: string) => {

  const result: StoreStructureInputType = {
    GETTERS: [],
    MUTATIONS: [],
    ACTIONS: []
  };

  for(const key in data) {
    const keyFunctionGetter = `Get${capitalizeFirstLetter(key)}`;
    const keyFunctionMutation = `Update${capitalizeFirstLetter(key)}`;
    const keyFunctionAction = `Set${capitalizeFirstLetter(key)}`;
    result.GETTERS.push(keyFunctionGetter);
    result.MUTATIONS.push(keyFunctionMutation);
    result.ACTIONS.push(keyFunctionAction);
  }

  return useStoreEnums(result, moduleName);
};