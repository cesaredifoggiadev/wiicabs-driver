import localEnv from "./local.environment";

// Creare un local.environment.ts nella stessa cartella del medesimo file
// e inserire queste chiavi:
// LIVE_RELOAD_URL: stringa corrispondente all'url per il live reload

export default {
  VUE_APP_API: "http://localhost:3000/api",
  VUE_APP_API_PHOTO: "http://54.38.243.77:8080",
  VUE_MAPS_API_KEY: "AIzaSyCcj8eDzKbXYyCESvcSqpryGyGY5Q5fBhU",
  BASE_URL: "/",
  ...localEnv
}