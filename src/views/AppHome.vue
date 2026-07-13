<template>
  <ion-page>
    <wi-sidebar></wi-sidebar>
    <ion-content class="wi-page-home" :force-overscroll="true" model-value="boolean">
      <div class="wi-page-map">
        <MapViewer :center="center" :my-position="coordinates" map-height="70vh" map-id="home"
          @action:header="toggleMenu" @action:position="getCurrentPosition">
          <template v-slot:footer v-if="!profile.company">
            <div class="wi-page-map-status">
              <div class="wi-page-map-status-items" :class="{ 'active': isOnline }" @click="toggleUserOnline(true)">
                <p class="wi-m-0 wi-status wi-online"></p>
                <p class="wi-m-0">Online</p>
              </div>
              <div class="wi-page-map-status-items" :class="{ 'active': !isOnline }" @click="toggleUserOnline(false)">
                <p class="wi-m-0 wi-status wi-offline"></p>
                <p class="wi-m-0">Offline</p>
              </div>
            </div>
          </template>
        </MapViewer>
      </div>
      <div class="wi-page-content">
        <h1 class="wi-text-m wi-text-bold wi-font-lato wi-color-primary wi-title">Riassunto di oggi</h1>
        <div class="wi-page-content-recap wi-align-e wi-m-b-2">
          <div class="wi-page-content-recap-item wi-page-content-recap-item-right">
            <p class="wi-page-content-recap-title">Totale corse</p>
            <div class="wi-flex wi-justify-between wi-align-center">
              <div class="wi-page-content-recap-icon wi-flex wi-justify-center wi-flex-col wi-m-e-1 wi-align-center">
                <wi-icon icon="taxy-gray"></wi-icon>
              </div>
              <p class="wi-text-bold wi-font-lato wi-m-0 wi-text-xs">{{ reports.numberOfRides }} corse</p>
            </div>
          </div>
          <hr  v-if="!profile.company">
          <div class="wi-page-content-recap-item wi-page-content-recap-item-left" v-if="!profile.company">
            <p class="wi-page-content-recap-title">Totale profitti</p>
            <div class="wi-flex wi-justify-between wi-align-center">
              <p class="wi-text-bold wi-font-lato wi-m-0 wi-text-xs">{{ reports.totalAmount ?? '0' }} €</p>
              <div class="wi-page-content-recap-icon wi-flex wi-justify-center wi-flex-col wi-m-s-1 wi-align-center">
                <wi-icon icon="wallet-gray" class="wallet" height="20px" width="20px"></wi-icon>
              </div>
            </div>
          </div>
        </div>
        <ion-button @click="router.push('/request-rides')" v-if="!profile.company"
          class="wi-flex wi-justify-start flex-row wi-align-items-center">
          <p class="wi-text-bold wi-text-accept wi-text-xs add wi-m-0 wi-p-0">Visualizza richieste</p>
        </ion-button>
        <ion-button @click="router.push('/rides')" v-else
          class="wi-flex wi-justify-start flex-row wi-align-items-center">
          <p class="wi-text-bold wi-text-accept wi-text-xs add wi-m-0 wi-p-0">Visualizza le mie corse</p>
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts" setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue';
import { IonContent, IonPage, menuController, isPlatform, IonButton } from '@ionic/vue';
import { Geolocation} from '@capacitor/geolocation';
import { toastController } from '@ionic/vue';
import { informationCircle, alertCircleOutline } from 'ionicons/icons';
import { Keyboard } from '@capacitor/keyboard';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import { RootState } from '@/core/store';
import MapViewer from '@/modules/maps/views/MapViewer.vue';
import DriverClient from '@/modules/profile/services/driver-client';
import { PushNotifications } from '@capacitor/push-notifications';

import { useRouter } from 'vue-router';
import AuthClient from '@/modules/auth/services/auth-client';
import RideClient from '@/modules/rides/services/rides-client';
import { CurrentRide } from '@/modules/rides';
import { FCM } from '@capacitor-community/fcm';
import { Report } from '@/core/interfaces';
import { StatusBar, Style } from '@capacitor/status-bar';
import { AppTrackingStatusResponse, AppTrackingTransparency } from 'capacitor-plugin-app-tracking-transparency';


const router = useRouter();
const store = useStore<RootState>();
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
const center = ref<{
  lat: number,
  lng: number
} | null>();
const notAssignedRide = ref<CurrentRide[]>();
let coordinates = ref<{
  lat: number,
  lng: number
}>({
  lat: 41.57134987654519,
  lng: 13.770063773487133
});
const reports = ref<Report>({
  totalAmount: "0",
  numberOfRides: 0
});

const isOnline = ref<boolean>();
const callbackId = ref<string>('');
// Define the setup function


const getStatus = async (): Promise<AppTrackingStatusResponse> => {
  const response = await AppTrackingTransparency.getStatus();

  console.log(response);
  // { status: 'authorized' } for example

  return response;
}

const requestPermission = async (): Promise<AppTrackingStatusResponse> => {
  const response = await AppTrackingTransparency.requestPermission();  // { status: 'authorized' } for example

  return response;
}

onMounted(async () => {
  // TODO: Try catch
  try {

    const responsePerm = await getStatus();
    if (responsePerm.status === 'notDetermined') {
      await requestPermission();
    }
    if (!profile.value?.userDriver?.area) {
      await getCurrentPosition();
    } else {
      Geolocation.clearWatch({ id: callbackId.value });
    }
    if (!isPlatform('mobileweb')) {
      Keyboard.hide();
    }
    if (isPlatform('ios') && isPlatform('android') && !isPlatform('mobileweb')) {
      StatusBar.setStyle({ style: Style.Light });
    }
    if (isPlatform('android') && !isPlatform('mobileweb')) {
      StatusBar.setBackgroundColor({ color: '#000000' })
    }
    const driverResponse = await DriverClient.reports();
    if (driverResponse?.data?.data) {
      reports.value = driverResponse.data.data as Report;
    }
    if (!profile.value.stripe_id) {
      const response = await AuthClient.createStripeCustomer("");
    }
    isOnline.value = profile.value.online;
    const response = await RideClient.getAcceptanceRide(true);
    notAssignedRide.value = response.data.success ? response.data.data : [];
    coordinates.value = profile.value.userDriver?.last_position?.position;
    center.value = profile.value.userDriver?.last_position?.position;
    await checkPermissions();
  } catch(error: any) {
    console.log(error)
  }
})

const toggleUserOnline = async (online: boolean) => {
  try {
    if (online !== isOnline.value) {
      const response = await DriverClient.toggleUserOnline();
      if (response.data.success) {
        isOnline.value = response.data.data.online;
      } else {
        const toast = await toastController
          .create({
            message: 'Errore cambio stato utente.',
            duration: 3000,
            icon: informationCircle,
            position: 'top',
          });
        await toast.present();
      }
    }
  } catch (error: any) {
    const toast = await toastController
      .create({
        message: error.toString(),
        duration: 3000,
        icon: alertCircleOutline,
        position: 'top',
      });
    toast.present();
  }
}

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
            center.value = {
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
        message: 'Errore generico recupero posizione Gps.',
        duration: 3000,
        icon: informationCircle,
        position: 'top',
      })
    toast.present();
  }
}


// TODO: Unificare la funzione per richiedere i permessi per le notifiche
const checkPermissions = async () => {
  try {

    if (isPlatform('android') || isPlatform('ios')) {
      let permStatus = await PushNotifications.checkPermissions();
      if (permStatus.receive === 'prompt') {
        permStatus = await PushNotifications.requestPermissions();
      }

      const token = await PushNotifications.register();
      // Ascolta gli eventi di notifica
      console.log('Request permission', token)
      // token.value contiene il token del dispositivo
      const fcmToken = await FCM.getToken();
      console.log('FCM Token', fcmToken);
      await AuthClient.saveFCMToken(fcmToken.token);
      if (permStatus.receive === 'denied') {
        permStatus = await PushNotifications.requestPermissions();
      }
    }
  } catch (error) {
    console.log(error);
  }
};


watch(isOnline, async (newValue, oldValue) => {
  try {
    if (newValue) {
      // Quando isOnline diventa true, connettiti alla WebSocket
      await getCurrentPosition();
    } else {
      // Quando isOnline diventa false, disconnettiti dalla WebSocket
      Geolocation.clearWatch({ id: callbackId.value });
    }
  } catch (error) {
    console.log(error)
  }
});

const toggleMenu = async () => {
  await menuController.toggle();
};

onUnmounted(() => {
  Geolocation.clearWatch({ id: callbackId.value });
})
</script>

<style lang="scss" scoped>
hr {
  height: 50px;
  width: 1px;
  background-color: #8D8D8D;
  margin-bottom: 0px;
}

.wi-title {
  margin: 0 0 15px 0;
}

.wi-page {
  &-home {
    display: flex;
    flex-direction: column;
  }

  &-content {
    &-recap {
      display: flex;
      flex-direction: row;
      align-items: flex-end;

      &-title {
        margin: 0;
        color: #8D8D8D;
        font-size: 14px;
        font-family: 'Lato', 'regular';
      }

      &-icon {
        background-color: #E6E7EB;
        height: 30px;
        width: 30px;
        border-radius: 100%;
        display: flex;
        justify-content: center;
        align-items: center;

        ion-icon,
        span {
          color: #8D8D8D;
        }
      }

      &-item {
        display: flex;
        flex-direction: column;
        width: 50%;
        gap: 20px;

        &-right {
          align-items: flex-start;
        }

        &-left {
          align-items: flex-end;
        }
      }
    }

    padding: 22px 36px 0;
  }

  &-map {
    position: relative;
    height: 70vh;

    ion-icon {
      font-size: 40px;
    }

    &-status {
      display: flex;
      justify-content: center;
      gap: 20px;

      &-items {
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: white;
        width: 140px;
        box-shadow: 0 3 6 #00000029;
        border-radius: 3px;
        padding: 9px;
        font-size: 14px;
        font-weight: 600;

        &.active {
          background-color: #121212;
          width: 170px;
          color: white;
        }
      }
    }
  }
}

.wi-status {
  width: 14px;
  height: 14px;
  border-radius: 100%;
  background-color: #F61414;
  margin-right: 4px;
}

.wi-online {
  background-color: #18F569;
}

.wi-offline {
  background-color: #F61414;
}

.wi-text-accept {
  line-height: 30px;
}

.address-modal {
  --background: white;
}
</style>