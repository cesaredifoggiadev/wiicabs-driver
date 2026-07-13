<template>
  <ion-page>
    <ion-content class="wi-page-home" :force-overscroll="true" model-value="boolean">
      <div class="wi-page-map">
        <MapViewer :center="center" :icon="arrowBackOutline" :my-position="coordinates" map-height="65vh"
          :origin="currentRide?.pickup_address?.position" map-id="accept-ride" :has-route-line="true"
          :destination="currentRide?.dropoff_address?.position" @action:header="goToHome()">
          <template v-slot:header>
            <div class="wi-box-maps wi-box-maps-timer">
              <p class="wi-m-0">Richiesta di corsa ricevuta.</p>
              <h1 class="wi-font-bold wi-m-t-1">{{ formatArrivalTime(endSeconds ?? 0) }}</h1>
              <div class="wi-box-container">
                {{ pro }}
                <div class="progress-bar" :style="{ width: `${progressBar}%` }"></div>
              </div>
            </div>
          </template>
        </MapViewer>
      </div>
      <div class="wi-page-content">
        <div class="wi-ride-status-driver">
          <div class="wi-ride-status-driver-info">
            <div class="wi-flex wi-justify-between wi-w-100">
              <div class="wi-flex wi-m-b-1 wi-align-center wi-w-100 wi-justify-between">
                <div class="wi-flex wi-m-b-1 wi-align-center">
                  <div class="wi-photo wi-flex wi-align-e"
                    :style="`background-image: url('${profilePickBaseURL}${currentRide?.customer?.profile_pic ?? ''}');`">
                  </div>
                  <div class="wi-flex wi-flex-column wi-align-start wi-justify-center wi-m-y-1">
                    <p class="wi-text-xs wi-font-lato wi-text-bold wi-m-0">{{ currentRide?.customer?.name }} {{
                      currentRide?.customer?.surname }}</p>
                    <p class="wi-text-xs wi-color-primary wi-m-b-1 wi-m-t-1">Arrivo {{ formatReceiverTime(currentRide.start_time) }}</p>
                    <a :href="mapsUrl" class="wi-flex wi-align-center">
                      <ion-icon :icon="navigateOutline"></ion-icon>
                      <p class="wi-text-xs wi-font-lato wi-text-bold wi-color-primary wi-m-0">Apri indicazioni stradali</p>
                    </a>
                  </div>
                </div>
                <a v-if="profile.userDriver?.has_vip" :href="'tel:' + currentRide?.customer?.phone">
                  <ion-icon class="icon-phone" :icon="callOutline"></ion-icon>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="wi-flex wi-flex-row wi-m-b-1 wi-justify-between">
          <div class="wi-flex wi-flex-column">
            <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-normal wi-color-secondary wi-m-b-1">Distanza</p>
            <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-bold wi-color-primary">{{ currentRide?.route_line?.distance
            }} km</p>
          </div>
          <div class="wi-flex wi-flex-column">
            <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-normal wi-color-secondary wi-m-b-1">Pagamento</p>
            <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-bold wi-color-primary">{{
              currentRide?.payments_methods?.type ?? 'Pagamento' + (currentRide?.company?.name ?? ' Company') }}</p>
          </div>
          <div class="wi-flex wi-flex-column">
            <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-normal wi-color-secondary wi-m-b-1">Tariffa corsa</p>
            <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-bold wi-color-primary">{{ currentRide?.amount }} €</p>
          </div>
        </div>
        <div class="wi-flex wi-flex-column wi-m-y-1">
          <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-normal wi-color-secondary wi-m-b-1">Cartellone</p>
          <p class="wi-m-0 wi-text-xs wi-font-lato wi-text-bold wi-color-primary wi-text-ellipsis">{{ currentRide?.notes ?? '--' }}</p>
        </div>
        <ion-button class="wi-w-100 wi-text-bold wi-text-xs" @click="showModal = true">Accetta la corsa</ion-button>
      </div>
    </ion-content>
    <app-modal :show-modal="showModal" title="Seleziona il veicolo" @close:modal="showModal = false">
      <div class="wi-card-vehicle wi-flex wi-flex-column wi-align-s wi-m-t-2" v-for="(vehicle, index) in vehicles"
        :key="index" @click="selected = vehicle" :class="{ 'selected': selected?._id == vehicle._id }">
        <h1 class="wi-text-xs wi-font-lato wi-m-t-0 wi-m-b-1 wi-color-primary"><strong>Veicolo:</strong> {{ vehicle.make
        }} {{ vehicle.model }}</h1>
        <p class="wi-text-xs wi-font-lato wi-m-0 wi-color-primary"><strong>Targa:</strong> {{ vehicle.plate }}</p>
      </div>
      <ion-button class="wi-w-100 wi-text-bold wi-text-xs wi-m-t-2" :disabled="!selected" @click="setDriver">Conferma
        veicolo</ion-button>
    </app-modal>
  </ion-page>
</template>
  

<script lang="ts" setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import { IonContent, IonPage, isPlatform, IonButton } from '@ionic/vue';
import { Geolocation, Position } from '@capacitor/geolocation';
import { toastController } from '@ionic/vue';
import { alertCircleOutline, arrowBackOutline, informationCircle, callOutline, navigateOutline } from 'ionicons/icons';
import { Keyboard } from '@capacitor/keyboard';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import { RootState } from '@/core/store';
import MapViewer from '@/modules/maps/views/MapViewer.vue';
import AppModal from '@/core/components/AppModal.vue';
import DriverClient from '@/modules/profile/services/driver-client';
import { useRoute, useRouter } from 'vue-router';
import moment from 'moment';
import { CurrentRide } from '../store/store';
import RideClient from '@/modules/rides/services/rides-client'
import { getEnvData } from '@/core/helpers';
import { Vehicle } from '@/modules/profile/store/store';
import ChatClient from '@/modules/chat/services/chat-client';
const store = useStore<RootState>();
const router = useRouter();
const route = useRoute();
const profilePickBaseURL = computed(() => getEnvData('VUE_APP_API_PHOTO'));
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
const currentRide = ref<CurrentRide>({})
const center = ref<Position | null>();
const showModal = ref(false);
const intervalId = ref(10);
const mapsUrl = ref('https://www.google.com/maps/dir/?api=1&')

const vehicles = ref<Vehicle[]>([]);
let coordinates = ref<{
  lat: number,
  lng: number
}>({
  lat: 0,
  lng: 0,
});
const start_time = computed(() => currentRide.value?.start_time);
const endSeconds = ref(10);
const endTime = computed(() => {
  const startTime = moment(start_time.value).add(1800, 'seconds');
  console.log('start_time.value', startTime.isValid() && !startTime.isBefore(moment()))
  if (startTime.isValid() && !startTime.isBefore(moment())) {
    const now = moment();
    const secondsDifference = startTime.diff(now, 'seconds');
    console.log('secondsDifference', secondsDifference);
    return Math.max(0, secondsDifference); // Make sure the endTime is not negative
  } else {
    return 0; // Or handle the case when start_time is not a valid date
  }
});
const formatReceiverTime = (createdAt: string) => {
    const now = moment();
    const createdAtMoment = moment(createdAt).tz('Europe/Rome').add(currentRide.value?.route_line?.duration, 'seconds');

    if (createdAtMoment.isSame(now, 'day')) {
        return createdAtMoment.tz('Europe/Rome').format('HH:mm');
    } else {
        return createdAtMoment.tz('Europe/Rome').format('DD-MM-YYYY:HH:mm');
    }
};
const secondsToEndTime = computed(() => {
  return moment(currentRide.value.start_time).add(1800, 'seconds').diff(moment(), 'seconds');
});
const progressBar = computed(() => {
  console.log('endTime.value', secondsToEndTime.value);
  console.log('progress.value', (progress.value / endTime.value) * 100);
  return (endSeconds.value / secondsToEndTime.value) * 100;
});
// Funzione per ottenere la durata come differenza in minuti tra il momento attuale e start_time + 30 minuti

const callbackId = ref<string>('');
const selected = ref<Vehicle>();
const progress = ref(1800);

onMounted(async () => {
  try {
    if (!isPlatform('mobileweb')) {
      Keyboard.hide();
    }
    endSeconds.value = endTime.value;
    await getCurrentPosition();
    const response = await RideClient.getSingleRide(route.params.id.toString());
    currentRide.value = response.data.data;
    if(currentRide.value.start_time) {
      endSeconds.value = moment(currentRide.value.start_time).add(1800, 'seconds').diff(moment(), 'seconds');
    }
    if (currentRide.value.status !== 'NOT ASSIGNED') {
      showModal.value = false
      stopTimer();
      router.back();
    }
    center.value = currentRide.value?.pickup_address?.position;
    vehicles.value = profile.value?.userDriver?.vehicles.filter((el: any) => el?.type === currentRide.value?.request_type);
    mapsUrl.value = 'https://www.google.com/maps/dir/?api=1&' + 
      'origin=' + encodeURIComponent(currentRide.value?.pickup_address?.address) + 
      '&destination=' + encodeURIComponent(currentRide.value?.dropoff_address?.address);
    startTimer();
  } catch (error: any) {
    console.log(error);
    const toast = await toastController
      .create({
        message: 'Errore recupero corsa',
        duration: 3000,
        icon: alertCircleOutline,
        position: 'top',
        color: 'danger'
      });
    toast.present();
    router.replace('/home');
  }
});

onBeforeUnmount(() => {
  showModal.value = false;
  stopTimer();
});

const formatArrivalTime = (seconds: number) => {
  const duration = moment.duration(seconds, 'seconds');
  let formattedTime;

  const hours = Math.floor(duration.asHours());
  const minutes = Math.floor(duration.minutes());
  const secondsRemaining = duration.seconds();
  const formattedHours = hours > 0 ? `${hours}:` : '';
  const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
  const formattedSeconds = secondsRemaining < 10 ? `0${secondsRemaining}` : `${secondsRemaining}`;

  formattedTime = `${formattedHours}${formattedMinutes}:${formattedSeconds}`;


  return formattedTime;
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
          } catch (error) {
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

const startTimer = () => {
  // Check if the ride has expired by at least 30 minutes
  if (endTime.value <= 1800) {
    // If so, add 30 minutes to the timer
    progress.value = 1800;
  } else {
    progress.value = endSeconds.value;
  }
  console.log('progress', progress.value);

  intervalId.value = setInterval(async () => {
    progress.value -= 1;
    console.log('progress', progress.value);
    endSeconds.value -= 1;
    if(endSeconds.value < 0) {
      const toast = await toastController
        .create({
          message: 'Tempo scaduto: non potrai più accettare questa corsa',
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
      stopTimer();
      router.go(-1);
    }
    if (progress.value == 0) {
      const toast = await toastController
        .create({
          message: 'Tempo scaduto: non potrai più accettare questa corsa',
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
      stopTimer();
      router.go(-1);
    }
  }, 1000);
};

const stopTimer = () => {
  // Ferma il timer quando il componente viene distrutto
  clearInterval(intervalId.value);
};

const goToHome = async () => {
  stopTimer();
  router.back();
};

const setDriver = async () => {
  try {
    stopTimer();
    const response = await RideClient.acceptRide(route.params.id.toString(), selected.value?._id ?? '', profile.value.userDriver?.last_position?.position);
    const chat = await ChatClient.createChat(response.data.data._id);
    if (response.data.success) {
      showModal.value = false;
      router.push('/ride-status/' + response.data.data._id);
    }
  } catch (error: any) {
    if (error.response.data.message === 'RIDE.ERROR' && error.response.data.errorMessage) {
      const toast = await toastController
        .create({
          message: error.response.data.errorMessage,
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
    }
  }
};


</script>

<style lang="scss" scoped>
.progress-bar {
  height: 2px;
  background-color: #ffffff;
  /* Colore di sfondo della progress bar */
  transition: width 1s;
  /* Animazione del cambiamento di larghezza */
}

ion-icon.icon-phone {
  font-size: 25px;
  color: #121212;
  margin-left: 10px;
}
.selected {
  background-color: #12121231 !important;
}

.wi-card-vehicle {
  margin-top: 15px;
  padding: 8px 14px;
  border: 1px solid #E9E9E9;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  box-shadow: inset 0 0 1px rgba(0, 0, 0, 0.3);
}

.wi-box-container {
  width: 100%;
}
.wi-box-maps {
  margin-top: 11px;
  background-color: #121212;
  width: 100%;
  text-align: left;
  padding: 16px;
  color: white;
  font-size: 15px;

  &-timer {
    display: flex;
    flex-direction: column;
    width: 100%;
    align-content: flex-start;

    h1 {
      font-size: 20px;
      font-weight: 600;
    }
  }
}

.wi-page-content {
  padding: 13px 35px;
}

.wi-photo {
  width: 66px;
  height: 66px;
  background: grey;
  border-radius: 9px;
  background-size: cover;
  margin-right: 15px;
}</style>