<template>
    <layout-tutorial
      title="Seleziona area di lavoro"
      :disabledAction="false"
      button="Avanti"
      :full-width="true"
      @event-tutorial="sendArea">
        <div class="wi-select-region">
            <h3 class="wi-text-xs wi-text-bold wi-font-lato wi-color-primary wi-m-0 wi-m-b-1">Seleziona la tua zona di lavoro</h3>
            <p class="wi-text-xs wi-font-lato wi-color-primary wi-text wi-m-0">Premi sulla mappa per selezionare il centro della tua zona di lavoro</p>
            <div id="selectRegion" class="mapSelectRegione wi-m-y-2" ref="selectRegion"></div>
            <p class="wi-text-xs wi-text-normal wi-font-lato wi-color-secondary wi-m-0">Seleziona quanto la tua zona debba essere grande</p>
            <ion-range :pin="true" :pin-formatter="pinFormatter" :value="pinValue" @ionChange="changeCircle"></ion-range>
        </div>
    </layout-tutorial>
  </template>
  
<script setup lang="ts">
/* eslint-disable */
import { computed, ref, watch, onMounted } from 'vue';
import { IonRange, toastController } from '@ionic/vue';
import { Position } from '@/modules/rides/index';
import { Loader } from "@googlemaps/js-api-loader";
import environment from "@/environment";
import { Geolocation } from '@capacitor/geolocation';
import markerPosition from "@/assets/wicon/person.png"; 
import DriverClient from '../services/driver-client';
import { useRouter } from 'vue-router';
import { informationCircle } from 'ionicons/icons';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';

const store = useStore();
const router = useRouter();
const coordinates = ref<Position | undefined>({
  lat: 0,
  lng: 0
});
const selectRegion = ref<HTMLElement | null>();
const selectRegionMap = ref<google.maps.Map>();
const myPositionMarker = ref();
const pinFormatter = (value: number) => `${value} km`;
const area = ref<google.maps.Circle>();
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
const pinValue = ref(profile.value?.userDriver?.area?.diameter ?? 0);
const callbackId = ref<string>('');

const markerCIcon = {
  url: markerPosition,
  // eslint-disable-next-line no-undef
  scaledSize: new google.maps.Size(25, 25),
};

const makeMarker = ( position: any, icon: any, title: string, map: any ) => {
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
  await loader.load();
  console.log(coordinates.value);
    // eslint-disable-next-line no-undef
  selectRegionMap.value = new google.maps.Map(
    document.getElementById('selectRegion'),
    {
      center: coordinates.value,
      zoom: 8,
      mapTypeControl: false,
      streetViewControl: false,
      zoomControl: false,
      fullscreenControl: false,
    })
    myPositionMarker.value = makeMarker( coordinates.value, markerCIcon, "title", selectRegionMap.value);
    const raggioCerchio = pinValue.value * 1000; // Ad esempio, 1000 metri (1 km)

    // Opzioni del cerchio
    const opzioniCerchio = {
      strokeColor: '#FF0000',
      strokeOpacity: 0.8,     
      strokeWeight: 2,        
      fillColor: '#FF0000',   
      fillOpacity: 0.35,      
      map: selectRegionMap.value,             
      center: coordinates.value,  
      radius: raggioCerchio,  
    };

    area.value = new google.maps.Circle(opzioniCerchio);

    area.value.setMap(selectRegionMap.value);

    selectRegionMap.value.addListener('click', (event) => {
        coordinates.value = {
            lat: event.latLng.lat(),
            lng: event.latLng.lng()
        }
    });
};


const getCurrentPosition = async () => {
  try {
    const permissions = await Geolocation.requestPermissions();
    if (permissions?.coarseLocation === 'granted') {
      callbackId.value = await Geolocation.watchPosition(
        {
          enableHighAccuracy: false,
          timeout: 0,
        },
        async (items) => {
          try {
            console.log(items);
            const driver = await DriverClient.sendPosition({
              address: '',
              position: {
                lng: items?.coords?.longitude ?? 0,
                lat: items?.coords?.latitude ?? 0,
              }
            });
            coordinates.value = {
              lng: items?.coords?.longitude ?? 0,
              lat: items?.coords?.latitude ?? 0,
            }
          } catch(error) {
            const toast = await toastController
              .create({
                message: 'Problema nella comunicazione della posizione.',
                duration: 3000,
                icon: informationCircle,
                position: 'top',
              });
            toast.present();
          }
        },
      );
    } else {
      const toast = await toastController
        .create({
          message: 'Per utilizzare il servizio al meglio ti consigliamo di attivare il Gps.',
          duration: 3000,
          icon: informationCircle,
          position: 'top',
        });
      toast.present();
    }
    return center;
  } catch (error) {
    const toast = await toastController
      .create({
        message: 'Per utilizzare il servizio al meglio ti consigliamo di attivare il Gps.',
        duration: 3000,
        icon: informationCircle,
        position: 'top',
      })
    toast.present();
  }
}

const changeCircle = (event: string) => {
  pinValue.value = event.detail.value;
  area.value.setRadius(event.detail.value * 1000);
  area.value.setCenter(coordinates.value);
}

const sendArea = async () => {
  try {
    await DriverClient.sendArea({
      diameter: pinValue.value,
      position: coordinates.value ?? { lat: 41.57134987654519, lng: 13.770063773487133 }
    });
    const toast = await toastController
      .create({
        message: 'Area di lavoro inserita correttamente.',
        duration: 3000,
        icon: informationCircle,
        position: 'top',
      })
    toast.present();
    console.log(router.currentRoute.value.params.hasTutorial)
    if(router.currentRoute.value.params.hasTutorial === 'true') {
      router.push('/profile-vehicle');
    } else {
     router.go(-1);
    }
  } catch (error) {
    const toast = await toastController
      .create({
        message: 'Per utilizzare il servizio al meglio ti consigliamo di attivare il Gps.',
        duration: 3000,
        icon: informationCircle,
        position: 'top',
      })
    toast.present();
  }
}

watch(() => coordinates.value, async (newMyPosition) => {
  // Nuova posizione
  // Aggiorna la posizione del marker
  if (selectRegionMap.value) {
    selectRegionMap.value.setCenter({ lat: newMyPosition?.lat, lng: newMyPosition?.lng });
    area.value.setCenter({ lat: newMyPosition?.lat, lng: newMyPosition?.lng });
  }
  myPositionMarker.value?.setPosition({ lat: newMyPosition?.lat, lng: newMyPosition?.lng });
});

onMounted(async () => {
  try {
    if(profile.value?.userDriver?.area) {
      coordinates.value = profile.value?.userDriver?.area?.position;
      pinValue.value = parseInt(profile.value?.userDriver?.area?.diameter)
    } else {
      await getCurrentPosition();
    }
    createMapIstance();
  } catch(error) {
    console.log(error);
    Geolocation.clearWatch({ id: callbackId.value });
  }
})
</script>
  
<style scoped lang="scss">
.mapSelectRegione {
  height: 47vh;
  width: 100%;
  position: relative;
}

ion-range {
    --bar-background: #8D8D8D;
    --bar-background-active: #121212;
    --bar-height: 5px;
    --bar-border-radius: 8px;
    --knob-background: #121212;
    --knob-size: 30px;
    --pin-background: #ffafcc;
    --pin-color: #fff;
}
</style>