<template>
  <layout-tutorial
    title="Attiva le notifiche"
    :disabledAction="false"
    :has-back="false"
    button="Attiva"
    @event-tutorial="checkPermissions">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Viaggia senza pensieri grazie agli aggiornamenti sulle corse in tempo reale.</p>
        <p class="wi-text-xs wi-color-secondary">Attiva le notifiche push di Wiicabs per monitorare lo stato della corsa e ricevere aggiornamenti dall'autista partner e offerte promozionali. Potrai modificare questa preferenza nelle impostazioni in qualsiasi momento.</p>
    </div>
  </layout-tutorial>
</template>

<script lang="ts" setup>
import { defineComponent } from 'vue';
import { PushNotifications, Token } from '@capacitor/push-notifications';
import { isPlatform } from '@ionic/vue';
import router from '@/router';
import { FCM } from "@capacitor-community/fcm";
import AuthClient from '@/modules/auth/services/auth-client';

// TODO: Unificare la funzione per richiedere i permessi per le notifiche
const checkPermissions = async () => {
  if((isPlatform('android') || isPlatform('ios')) && !isPlatform('mobileweb')) {
    let permStatus = await PushNotifications.checkPermissions();
    if (permStatus.receive === 'prompt') {
      permStatus = await PushNotifications.requestPermissions();
    }
    console.log(permStatus);
    if (permStatus.receive !== 'granted') {
      router.replace('/home');
    }

    const token = await PushNotifications.register();
    // Ascolta gli eventi di notifica
    console.log('Request permission', token)
    PushNotifications.addListener('registration', async (token) => {
      // token.value contiene il token del dispositivo
      const fcmToken = await FCM.getToken();
      console.log('FCM Token', fcmToken);
      await AuthClient.saveFCMToken(fcmToken.token);
      // Ora puoi inviare il token al tuo server backend
    });
    if (permStatus.receive === 'denied') {
      permStatus = await PushNotifications.requestPermissions();
    }
    router.push('/select-region/' + true);
  }
  router.push('/select-region/' + true);
};
</script>