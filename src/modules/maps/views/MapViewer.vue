<template>
  <div class="wi-maps">
    <map-viewer-header :fullHeight="true">
      <div class="wi-flex wi-flex-column wi-w-100">
        <div class="wi-flex wi-flex-row wi-justify-between wi-w-100">
          <ion-icon class="icon-menu" @click="$emit('action:header')" :icon="icon"></ion-icon>
          <ion-button class="btn-current-button" @click="$emit('action:position')" size="small">
            <ion-icon slot="icon-only" :icon="locateSharp"></ion-icon>
          </ion-button>
        </div>
        <slot name="header" />
      </div>
    </map-viewer-header>
    
    <div :id="mapId" :class="fullHeight ? 'map-full' : 'map'" ref="mapContainer" :style="'height: ' + mapHeight + ';'"></div>
    <map-viewer-footer>
      <slot name="footer" />
    </map-viewer-footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, PropType, onUpdated, onUnmounted, watch, defineProps } from "vue";
import { Position, Geolocation } from '@capacitor/geolocation';
import { menu, locateSharp, informationCircle } from 'ionicons/icons';
import MapViewerHeader from "./components/MapViewerHeader.vue";
import MapViewerFooter from "./components/MapViewerFooter.vue";
import StatusType from "@/core/schemas/StatusType.schema";
import mapstyle from "../mapstyle";
import { Loader } from "@googlemaps/js-api-loader";
import environment from "@/environment";
import markerStart from "@/assets/wicon/markerstart.png"; 
import markerEnd from "@/assets/wicon/marker-y.png"; 
import markerPosition from "@/assets/wicon/markercar.png"; 
import markerLoader from "@/assets/wicon/ripple.gif"; 
import { useStore } from "vuex";
import { RootState } from "@/core/store";
import { toastController } from "@ionic/core";
import { IonButton, IonIcon } from "@ionic/vue";

const store = useStore<RootState>();

const props = defineProps({
  mapId: {
    type: String,
    default: 'map',
  },
  icon: {
    type: Object,
    default: menu,
  },
  hasRouteLine: {
    type: Boolean,
    default: false,
  },
  loaderDriver: {
    type: Boolean,
    default: false,
  },
  center: {
    type: Object,
    default: () => ({}),
  },
  myPosition: {
    type: Object,
    default: () => ({}),
  },
  origin: {
    type: Object as PropType<{
      lat: number,
      lng: number
    }>,
    default: null,
  },
  fullHeight: {
    type: Boolean,
    default: false,
  },
  mapHeight: {
    type: String,
    default: '70vh',
  },
  destination: {
    type: Object as PropType<{
      lat: number,
      lng: number
    }>,
    default: null,
  }
});

// states
const status = ref<StatusType>("init");
// eslint-disable-next-line no-undef
const map = ref<google.maps.Map>();
const myPositionMarker = ref<any>();
const markerA = ref<any>(null);
const markerB = ref<any>(null);
const markerC = ref<any>(null);
const markerL = ref<any>(null);

const init = () => {
  status.value = "loading";
  status.value = "done";
};

// Definizione delle immagini dei marker personalizzati
const directionsRenderer = ref<any>(null);
const directionsService = ref<any>(null);
const markerAIcon = {
  url: markerStart,
  // eslint-disable-next-line no-undef
  scaledSize: new google.maps.Size(25, 25),
};

const markerBIcon = {
  url: markerEnd,
  // eslint-disable-next-line no-undef
  scaledSize: new google.maps.Size(25, 25),
};

const markerCIcon = {
  url: markerPosition,
  // eslint-disable-next-line no-undef
  scaledSize: new google.maps.Size(30, 54.97),
};

const markerLoaderInit = {
  url: markerLoader,
  // eslint-disable-next-line no-undef
  scaledSize: new google.maps.Size(140, 140),
};

const mapContainer = ref<HTMLElement | null>(null);
 
// eslint-disable-next-line no-undef
const makeMarker = ( position: any, icon: any, title: string, map: any ): google.maps.Marker => {
 // eslint-disable-next-line no-undef
  return new google.maps.Marker({
    position: position,
    map: map,
    icon: icon,
    title: title
  });
}

const createMapIstance = async () => {
  const loader = new Loader({
    apiKey: environment.VUE_MAPS_API_KEY, // Sostituisci con la tua chiave API di Google Maps
    version: 'weekly',
  });
  await loader.load()
    // eslint-disable-next-line no-undef
  map.value = new google.maps.Map(
    document.getElementById(props.mapId),
    {
      center: props.center,
      zoom: 13,
      mapTypeControl: false,
      streetViewControl: false,
      zoomControl: false,
      fullscreenControl: false,
    });
    myPositionMarker.value = makeMarker( props.myPosition, markerCIcon, "title", map.value);

    if (props.hasRouteLine && props.origin && props.destination) {
      // eslint-disable-next-line no-undef
      directionsService.value = new google.maps.DirectionsService();
      // eslint-disable-next-line no-undef
      directionsRenderer.value = new google.maps.DirectionsRenderer();
      directionsRenderer.value.setMap(map.value);
      const request = {
        origin: props.origin,
        destination: props.destination,
        // eslint-disable-next-line no-undef
        travelMode: google.maps.TravelMode.DRIVING,
      };

      directionsService.value.route(request, (result: any, status: any) => {
        const polylineOptions = {
          strokeColor: '#121212', // Sostituisci con il colore desiderato in formato esadecimale o nome colore
          strokeOpacity: 1,
          strokeWeight: 5,
        };

        // Imposta le opzioni della linea con il colore personalizzato
        directionsRenderer.value.setOptions({
          polylineOptions,
          suppressMarkers: true,
        });
        // eslint-disable-next-line no-undef
        if (status === google.maps.DirectionsStatus.OK) {
          directionsRenderer.value.setDirections(result);
          markerA.value = makeMarker( props.origin, markerAIcon, "title", map.value);
          markerB.value = makeMarker( props.destination, markerBIcon, 'title', map.value);

        } else {
          console.error('Impossibile creare il percorso. Errore:', status);
        }
      });
  }
};

const updateMapIstance = async () => {
  if (myPositionMarker.value && props.myPosition) {
    myPositionMarker.value?.setPosition({ lat: props.myPosition.lat, lng: props.myPosition.lng });
  }
  if (props.hasRouteLine && props.destination && props.origin) {
    
    // eslint-disable-next-line no-undef
    // eslint-disable-next-line no-undef
    directionsRenderer.value.setDirections(null);    
    directionsRenderer.value.setMap(map.value);

    const request = {
      origin: props.origin,
      destination: props.destination,
      // eslint-disable-next-line no-undef
      travelMode: google.maps.TravelMode.DRIVING,
    };
    directionsService.value.route(request, (result: any, status: string) => {

      const polylineOptions = {
        strokeColor: '#121212', // Sostituisci con il colore desiderato in formato esadecimale o nome colore
        strokeOpacity: 1,
        strokeWeight: 5,
      };

      // Imposta le opzioni della linea con il colore personalizzato
      directionsRenderer.value.setOptions({
        polylineOptions,
        suppressMarkers: true,
      });
      // eslint-disable-next-line no-undef
      if (status === google.maps.DirectionsStatus.OK) {
        directionsRenderer.value.setDirections(result);
        if(markerA.value === null) {
          markerA.value = makeMarker( props.origin, markerAIcon, "title", map.value);
        } else {
          markerA.value?.setPosition(props.origin);
        }
        if(markerB.value === null) {
          markerB.value = makeMarker( props.destination, markerBIcon, "title", map.value);
        } else {
          markerB.value?.setPosition(props.destination);
        }

      } else {
        console.error('Impossibile creare il percorso. Errore:', status);
      }
    });
  }
};

onMounted(() => {
  init();
  // eslint-disable-next-line no-undef
  directionsService.value = new google.maps.DirectionsService();
  // eslint-disable-next-line no-undef
  directionsRenderer.value = new google.maps.DirectionsRenderer();
  createMapIstance();
})
// lifecycle
onUpdated(() => {
  init();
  updateMapIstance();
});
// lifecycle
onUnmounted(() => {
  map.value = null;
});

watch(() => props.center, async (newCenter) => {
  if (map.value) {
    map.value.setCenter(newCenter);
  }
});

watch(() => props.myPosition, async (newCenter) => {
  if (myPositionMarker.value) {
    myPositionMarker.value?.setPosition({ lat: newCenter.lat, lng: newCenter.lng });
  }
});

</script>

<style scoped lang="scss">
.map {
  width: 100%;
  position: relative;
}
.map-full {
  height: 100vh;
  width: 100%;
}

.btn-current-button {
  bottom: 20px;
  right: 36px;
  --background: white;
  --border-radius: 100%;
  --color: #121212;
  margin: 0;
  padding: 0;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  ion-icon {
    color: #121212;
  }
}


.wi-maps {
  position: relative;
  &-header {
    position: fixed;
    top: 0;
    right: 0;
    ion-icon.icon-menu {
      font-size: 30px;
    }
  }
}
</style>