import { ActionContext } from "vuex";
import { StoreItemType, StoreStructureInputType, StoreStructureType, StoreSystemSchema } from "./schemas/StoreSystem.schema";
// Importa Moment.js
import environment from "../environment";
import moment from 'moment';

// Funzione per sommare i minuti a una data locale
export const addSecondsToDate = (seconds: any, date: any) => {
  // Clona la data per evitare di modificarla direttamente
  let clonedDate;
  if(date) {
    clonedDate = moment(date).clone();
  } else {
    clonedDate = moment().clone();
  }
  // Aggiungi i minuti alla data clonata
  const newDate = clonedDate.add(seconds, 'seconds');

  return newDate;
}

/**
 * Funzione per rendere la prima lettera di un testo maiuscola (operazione capitalize)
 * @param str testo da modificare
 * @returns testo modificato
 */
export const capitalizeFirstLetter
  : (str: string) => string
  = str => {
  if (str.length === 0) {
    return str;
  }
  
  const firstLetter = str.charAt(0).toUpperCase();
  const restOfString = str.slice(1);
  
  return firstLetter + restOfString;
}

export const getEnvData = (key: keyof typeof environment) => {
  if(Object.keys(process.env).length > 0) {
    return process.env[key];
  }

  return environment[key as keyof typeof environment];
};

export const getFormattedDate = () => {
  const currentDate = new Date();

  // Estrai le informazioni dalla data attuale
  const year = currentDate.getFullYear(); // Ottieni l'anno corrente (ad esempio, 2023)
  const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Ottieni il mese corrente (da 01 a 12)
  const day = String(currentDate.getDate()).padStart(2, '0'); // Ottieni il giorno corrente (da 01 a 31)
  const hours = String(currentDate.getHours()).padStart(2, '0'); // Ottieni le ore correnti (da 00 a 23)
  const minutes = String(currentDate.getMinutes()).padStart(2, '0'); // Ottieni i minuti correnti (da 00 a 59)
  const seconds = String(currentDate.getSeconds()).padStart(2, '0'); // Ottieni i secondi correnti (da 00 a 59)

  // Formatta la data nel formato richiesto "0002-11-30 00:00:00.0"
  const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.0`;

  return formattedDate;
};