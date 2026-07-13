<template>
  <main-page title="Notifiche" :full-screen="true">
    <ion-refresher slot="fixed" @ionRefresh="handleRefresh($event)">
      <ion-refresher-content>
      </ion-refresher-content>
    </ion-refresher>
    <div class="wi-flex wi-flex-column wi-justify-start wi-m-t-1">
      <div v-for="notification in getNotification" :key="notification.id" class="wi-p-y-2 wi-box-notific">
        <div class="wi-notific" v-if="!notification.read"></div>
        <div class="wi-flex">
            <p class="wi-text-bold wi-text-xs wi-m-x-3">{{ notification.title }}</p>
        </div>
        <div class="wi-flex wi-justify-between wi-color-secondary wi-m-x-3">
            <p class="wi-text-xs wi-m-0">{{ notification.message }}</p>
            <p class="wi-text-xs wi-m-0">{{ formatReceiverTime(notification.reciver, notification.createdAt) }}</p>
        </div>
      </div>
    </div>
  </main-page> 
</template>

<script setup lang="ts">
import { RootState } from '@/core/store';
import { IonRefresher, IonRefresherContent, isPlatform } from '@ionic/vue';
import moment from 'moment';
import notificationEnums from '@/modules/notification/store/enums';
import { computed, onMounted, onUnmounted } from 'vue';
import { useStore } from 'vuex';
import { PushNotifications } from '@capacitor/push-notifications';
import { getMessaging, getToken } from '@firebase/messaging';
import AuthClient from '@/modules/auth/services/auth-client';
import { FCM } from '@capacitor-community/fcm';
import NotificationClient from '../services/notification-client';

const store = useStore<RootState>();

const getNotification = computed(() => store.getters[notificationEnums.namespaced.GETTERS.GetAllNotification]);
const loading = computed(() => store.getters[notificationEnums.namespaced.GETTERS.GetLoading]);

const formatReceiverTime = (receiver: string, createdAt: string) => {
  const now = moment();
  const createdAtMoment = moment(createdAt, 'YYYY-MM-DD HH:mm:ss'); 
  
  if (now.isSame(createdAtMoment, 'day')) {
    return createdAtMoment.tz('Europe/Rome').format('HH:mm'); 
  } else {
    return createdAtMoment.tz('Europe/Rome').format('DD-MM-YYYY'); 
  }
};

const handleRefresh = (event: CustomEvent) => {
  setTimeout(() => {
    store.dispatch(notificationEnums.namespaced.ACTIONS.SetAllNotification);
    event?.target?.complete();
  }, 2000);
};

// TODO: Unificare la funzione per richiedere i permessi per le notifiche
const checkPermissions = async () => {
  if((isPlatform('android') || isPlatform('ios')) && !isPlatform('mobileweb')) {
    let permStatus = await PushNotifications.checkPermissions();
    if (permStatus.receive === 'prompt') {
      permStatus = await PushNotifications.requestPermissions();
    }
    if (permStatus.receive !== 'granted') {
      return;
    }
    const fcmToken = await FCM.getToken();
    console.log('FCM Token', fcmToken);
    await AuthClient.saveFCMToken(fcmToken.token);
    PushNotifications.addListener('registration', async (token) => {
      // token.value contiene il token del dispositivo
      // Ora puoi inviare il token al tuo server backend
    });
    if (permStatus.receive === 'denied') {
      permStatus = await PushNotifications.requestPermissions();
    }
  }
};

onMounted(() => {
  store.dispatch(notificationEnums.namespaced.ACTIONS.SetAllNotification);
  checkPermissions();
})

onUnmounted(() => {
  store.dispatch(notificationEnums.namespaced.ACTIONS.ReadAllNotification);
})

</script>
<style lang="scss" scoped>
:deep(.wi-tutorial) {
  justify-content: flex-start;
}
.wi-box-notific{
  border-bottom: solid 1px #ECEBEB;
  position: relative;
}
.wi-notific{
  border: solid 1px #FBE343;
  border-radius: 100%;
  background: #FBE343;
  width: 10px;
  height: 10px;
  position: absolute;
  top: 37px;
  left: 13px
}

.wi-tutorial {
  justify-content: flex-start;
}

</style>
