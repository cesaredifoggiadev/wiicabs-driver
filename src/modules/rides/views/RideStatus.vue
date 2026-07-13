<template>
  <ion-page>
    <ion-content class="wi-page-home" :force-overscroll="true" model-value="boolean">
      <div class="wi-page-map">
        <MapViewer :center="coordinates" :icon="arrowBackOutline" map-height="75vh" :my-position="driverPosition"
          :origin="origin" map-id="ride-status" :has-route-line="true" :destination="destination"
          @action:header="goToHome()" @action:position="getCurrentPosition">
          <template v-slot:header>
            <div class="wi-box-maps wi-box-maps-timer" :class="{ 'CANCELLED': currentRide?.status === 'CANCELLED' }">
              <p v-if="currentRide?.status === 'ASSIGNED'" class="wi-text-xxs wi-text-bold wi-text-lato wi-m-0">Vai al
                punto di ritiro.</p>
              <p v-if="currentRide?.status === 'ASSIGNED'"
                class="wi-text-xxs wi-text-normal wi-text-lato wi-m-b-0 wi-m-t-1">{{
                  currentRide?.driver_route_line?.distance.toFixed(2) }} km ({{
                  Math.floor(currentRide?.driver_route_line?.duration / 60) }} min).</p>
              <p v-if="currentRide?.status === 'CANCELLED'" class="wi-text-s wi-text-bold wi-text-lato wi-m-0">Corsa
                Cancellata</p>
              <div class="wi-flex wi-flex-row" v-if="currentRide?.status === 'STARTED'">
                <div class="wi-flex wi-flex-column wi-justify-between wi-m-e-2">
                  <ion-icon :icon="radioButtonOnOutline"></ion-icon>
                  <ion-icon class="wi-color-secondary" :icon="ellipsisVertical"></ion-icon>
                  <ion-icon :icon="locationOutline"></ion-icon>
                </div>
                <div class="wi-flex wi-flex-column wi-justify-between">
                  <p class="wi-m-0 wi-text-xs wi-text-bold wi-font-lato">{{ currentRide?.pickup_address?.address }}</p>
                  <p class="wi-m-0 wi-text-xs wi-text-bold wi-font-lato">{{ currentRide?.dropoff_address?.address }}</p>
                </div>
              </div>
              <p v-if="currentRide?.status === 'COMPLETED'" class="wi-text-s wi-text-bold wi-text-lato wi-m-0">Arrivati
                a destinazione</p>
            </div>
          </template>
        </MapViewer>
      </div>
      <div class="wi-page-content">
        <div class="wi-ride-status-driver">
          <div class="wi-ride-status-driver-info">
            <div class="wi-flex wi-justify-between wi-w-100">
              <div class="wi-flex wi-m-b-1 wi-align-center wi-flex-row wi-w-100 wi-justify-between">
                <div class="wi-flex wi-flex-row wi-align-s">
                  <div class="wi-photo wi-flex wi-align-e"
                    :style="`background-image: url('${profilePickBaseURL}${currentRide?.customer?.profile_pic ?? ''}');`">
                  </div>
                  <div class="wi-flex wi-flex-column wi-align-start wi-justify-center">
                    <p class="wi-text-xs wi-font-lato wi-text-bold wi-m-0">{{ currentRide?.customer?.name }} {{
                      currentRide?.customer?.surname }}</p>
                    <p class="wi-text-xxs wi-font-lato wi-text-normal wi-color-secondary wi-m-0">Punto di ritiro</p>
                    <p class="wi-text-xxs wi-font-lato wi-text-bold wi-color-primary wi-m-0">{{
                      currentRide?.pickup_address?.address }}</p>
                    <a v-if="mapsUrl.length > 0" :href="mapsUrl" class="wi-flex wi-align-e wi-w-100 wi-m-t-1">
                      <ion-icon :icon="navigateOutline"></ion-icon>
                      <p class="wi-text-xxs wi-font-lato wi-text-bold wi-color-primary wi-m-0">Apri indicazioni stradali
                      </p>
                    </a>
                  </div>
                </div>
                <div class="wi-flex wi-flex-column">
                  <div class="wi-flex wi-justify-e">
                    <a :href="'tel:' + currentRide?.customer?.phone" v-if="currentRide?.driver?.company">
                      <ion-icon :icon="callOutline" class="wi-text-xl"></ion-icon>
                    </a>
                  </div>
                  <p class="wi-text-xxs wi-font-lato wi-text-bold wi-color-primary wi-text-right">Orario di arrivo</p>
                  <p v-if="currentRide?.status === 'ASSIGNED'"
                    class="wi-text-xs wi-font-lato wi-text-bold wi-color-primary wi-text-right wi-m-0">
                    {{ formatReceiverTime(moment().add(Math.floor(currentRide?.driver_route_line?.duration / 60),
                    'm').format())}}</p>
                  <p v-if="currentRide?.status === 'STARTED'"
                    class="wi-text-xs wi-font-lato wi-text-bold wi-color-primary wi-text-right wi-m-0">
                    {{ formatReceiverTime(moment().add(Math.floor(currentRide?.route_line?.duration / 60),
                    'm').format())}}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="wi-ride-status-driver-actions">
          <ion-button @click="$router.push('/chat/' + currentRide.chat_id)">Messaggia</ion-button>
          <ion-button @click="isOpen = true" id="open-modal-details" expand="block">Dettagli</ion-button>
          <ion-button @click="cancelRide"
            v-if="currentRide?.status !== 'CANCELLED' && currentRide?.status !== 'STARTED' && currentRide?.status !== 'COMPLETED'">Annulla</ion-button>
        </div>
        <ion-button v-if="currentRide?.status === 'ASSIGNED'" class="wi-w-100 wi-text-bold wi-text-xs"
          @click="startRide">Cliente a bordo</ion-button>
        <ion-button v-if="currentRide?.status === 'STARTED'" class="wi-w-100 wi-text-bold wi-text-xs"
          @click="endRide">Corsa terminata</ion-button>
      </div>
      <ride-status-detail :is-open="isOpen" :current-ride="currentRide"></ride-status-detail>
      <ride-completed v-if="currentRide?.status === 'COMPLETED'" :current-ride="currentRide"
        @modal:close="goToHome"></ride-completed>
    </ion-content>
  </ion-page>
</template>

<script lang="ts" setup>
import { computed, ref, onUnmounted, onMounted } from 'vue';
import { IonContent, IonPage, IonIcon, isPlatform, IonButton } from '@ionic/vue';
import { Geolocation, Position } from '@capacitor/geolocation';
import { toastController } from '@ionic/vue';
import { informationCircle, alertCircleOutline, arrowBackOutline, radioButtonOnOutline, ellipsisVertical, navigateOutline, locationOutline, callOutline } from 'ionicons/icons';
import { Keyboard } from '@capacitor/keyboard';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import { RootState } from '@/core/store';
import MapViewer from '@/modules/maps/views/MapViewer.vue';
import DriverClient from '@/modules/profile/services/driver-client';
import { useRoute, useRouter } from 'vue-router';
import moment from 'moment';
import { CurrentRide } from '../store/store';
import RideClient from '@/modules/rides/services/rides-client'
import { getEnvData } from '@/core/helpers';
import RideStatusDetail from '../components/RideStatusDetail.vue';
import RideCompleted from '../components/RideCompleted.vue';

const store = useStore<RootState>();
const router = useRouter();
const route = useRoute();
const profilePickBaseURL = computed(() => getEnvData('VUE_APP_API_PHOTO'));
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
const currentRide = ref<CurrentRide>()
const progress = ref();
const intervalId = ref(10);
const driverPosition = ref<Position>();
const mapsUrl = ref('https://www.google.com/maps/dir/?api=1&')
const isOpen = ref(false);
const origin = computed(
  () =>
    currentRide.value?.status === 'ASSIGNED'
      ? (currentRide.value?.driver?.userDriver?.last_position?.position ?? currentRide.value?.vehicle?.last_position?.position)
      : currentRide.value?.pickup_address?.position
);
const destination = computed(
  () =>
    currentRide.value?.status === 'ASSIGNED'
      ? currentRide.value?.pickup_address?.position
      : currentRide.value?.dropoff_address?.position
);
const formatReceiverTime = (createdAt: string) => {
  const now = moment();
  const createdAtMoment = moment(createdAt);

  if (createdAtMoment.isSame(now, 'day')) {
    return createdAtMoment.format('HH:mm');
  } else if (createdAtMoment.isBefore(now, 'day')) {
    return 'Corsa Scaduta'
  } else {
    return createdAtMoment.format('DD-MM-YYYY:HH:mm');
  }
};
let coordinates = ref<{
  lat: number,
  lng: number
}>();
const duration = computed(() => currentRide.value?.route_line?.duration);
const callbackId = ref<string>('');

const getCurrentPosition = async () => {
  try {
    if (!currentRide.value) {
      const toast = await toastController
        .create({
          message: 'Devi essere online per poter utilizzare il servizio.',
          duration: 3000,
          icon: informationCircle,
          position: 'top',
        });
      await toast.present();
      return null;
    }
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
            await DriverClient.sendPosition({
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
    return coordinates.value;
  } catch (error) {
    const toast = await toastController
      .create({
        message: 'Errore generico recupero posizione Gps.',
        duration: 3000,
        icon: informationCircle,
        position: 'top',
      })
    toast.present();
  }
};

const cancelRide = async () => {
  try {
    const response = await RideClient.cancelRide(route.params?.id?.toString(), currentRide.value.vehicle._id, profile.value.userDriver?.last_position?.position);
    if (response.data.success) {
      const toast = await toastController
        .create({
          message: 'Corsa cancellata correttamente',
          duration: 3000,
          icon: informationCircle,
          position: 'top',
          color: 'success'
        });
      stopTimer();
      toast.present();
      currentRide.value = response.data.data;
    }
    if (response.data.message === 'RIDE.ERROR') {
      const toast = await toastController
        .create({
          message: response.data.data,
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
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
    const toast = await toastController
      .create({
        message: 'Errore cancellazione corsa',
        duration: 3000,
        icon: alertCircleOutline,
        position: 'top',
        color: 'danger'
      });
    toast.present();
  }
};

onMounted(async () => {
  const response = await RideClient.getSingleRide(route.params.id.toString());
  currentRide.value = response.data.data;
  if (currentRide.value?.status === 'ASSIGNED') {
    mapsUrl.value = 'https://www.google.com/maps/dir/?api=1&' +
      '&destination=' + encodeURIComponent(currentRide.value?.pickup_address?.address);
  } else if (currentRide.value?.status === 'STARTED') {
    mapsUrl.value = 'https://www.google.com/maps/dir/?api=1&' +
      'origin=' + encodeURIComponent(currentRide.value?.pickup_address?.address) +
      '&destination=' + encodeURIComponent(currentRide.value?.dropoff_address?.address);
  } else {
    mapsUrl.value = '';
  }
  driverPosition.value = response.data.data.driver.userDriver?.last_position.position;
  coordinates.value = currentRide.value?.dropoff_address.position;
  if (currentRide.value?.status === 'NOT ASSIGNED') {
    startTimer();
  } else {
    stopTimer();
  }
});

const startTimer = () => {
  progress.value = duration.value;
  intervalId.value = setInterval(() => {
    console.log(progress.value, 'timeout params');
    // Decrementa lo stato del progresso
    progress.value -= 1;
    // Verifica se il progresso ha raggiunto il 100%
    if (progress.value == 0) {
      // Resetta il progresso quando raggiunge il 100%
      progress.value = duration.value
    }
  }, 1000); // Aggiorna ogni secondo (puoi impostare il tuo intervallo desiderato)
};

const stopTimer = () => {
  // Ferma il timer quando il componente viene distrutto
  clearInterval(intervalId.value);
};

if (isPlatform('iphone') || isPlatform('android') && !isPlatform('mobileweb')) {
  Keyboard.hide();
}

const goToHome = async () => {
  currentRide.value = null;
  stopTimer();
  router.back();
};

onUnmounted(() => stopTimer())
const startRide = async () => {
  try {
    // if(!moment().isAfter(moment(currentRide.value?.start_time).subtract(30, 'minute').format())) {
    //   const toast = await toastController
    //     .create({
    //       message: 'Non puoi iniziare la corsa prima di 30 minuti dall\'orario di inizio',
    //       duration: 3000,
    //       icon: alertCircleOutline,
    //       position: 'top',
    //       color: 'danger'
    //     });
    //   toast.present();
    //   return;
    // }

    let response
    if (coordinates.value) {
      response = await RideClient.startRide(route.params.id.toString(), coordinates.value);
    } else {
      response = await RideClient.startRide(route.params.id.toString());
    }
    if (response.data.success) {
      if (response.data.success) {
        const toast = await toastController
          .create({
            message: 'Corsa cominciata correttamente',
            duration: 3000,
            icon: informationCircle,
            position: 'top',
            color: 'success'
          });
        toast.present();
        currentRide.value = response.data.data;
      }
      if (response.data.message === 'RIDE.ERROR') {
        const toast = await toastController
          .create({
            message: response.data.data,
            duration: 3000,
            icon: alertCircleOutline,
            position: 'top',
            color: 'danger'
          });
        toast.present();
      }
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

const endRide = async () => {
  try {
    let response
    if (coordinates.value) {
      response = await RideClient.endRide(route.params.id.toString(), coordinates.value);
    } else {
      response = await RideClient.endRide(route.params.id.toString());
    }
    if (response.data.success) {
      if (response.data.success) {
        const toast = await toastController
          .create({
            message: 'Corsa cominciata correttamente',
            duration: 3000,
            icon: informationCircle,
            position: 'top',
            color: 'success'
          });
        toast.present();
        currentRide.value = response.data.data;
      }
      if (response.data.message === 'RIDE.ERROR') {
        const toast = await toastController
          .create({
            message: response.data.data,
            duration: 3000,
            icon: alertCircleOutline,
            position: 'top',
            color: 'danger'
          });
        toast.present();
      }
      goToHome();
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

onUnmounted(() => {
  stopTimer();
});


</script>

<style lang="scss" scoped>
.progress-bar {
  height: 2px;
  background-color: #ffffff;
  /* Colore di sfondo della progress bar */
  transition: width 1s;
  /* Animazione del cambiamento di larghezza */
}

.CANCELLED {
  background-color: #eb445a !important;
}

.selected {
  background-color: #12121231 !important;
}

.wi-ride-status-driver {
  &-actions {
    border-top: 1px solid #DFDFDF;
    display: flex;
    justify-content: space-between;
    padding: 8px 0;

    ion-button {
      font-size: 13px;
      color: #121212;
      border-radius: 3px;
      --background: #DFDFDF;
      width: 47%;
      font-weight: bold;
    }
  }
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
  height: 46px;
  width: 46px;
  background: grey;
  border-radius: 9px;
  background-size: cover;
  margin-right: 15px;
}
</style>