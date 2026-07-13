<template>
  <ion-app>
    <ion-split-pane content-id="main-content">
      <ion-router-outlet id="main-content"></ion-router-outlet>
    </ion-split-pane>
  </ion-app>
</template>

<script lang="ts" setup>
import { IonApp, IonRouterOutlet, IonSplitPane, isPlatform } from '@ionic/vue';
import { onMounted, computed } from 'vue';
import configEnums from '@/core/store/config/enums';
import { StatusBar, Style } from '@capacitor/status-bar';
import { PushNotifications } from '@capacitor/push-notifications';
import { useRouter } from 'vue-router';
import {
  AppTrackingTransparency,
  AppTrackingStatusResponse,
} from 'capacitor-plugin-app-tracking-transparency';
import { useStore } from 'vuex';

const ruoter = useRouter();
const store = useStore();
onMounted(async () => {
  try {
    if ((isPlatform('iphone') || isPlatform('android') )&& !isPlatform('mobileweb')) {
      await PushNotifications.addListener('registration', token => {
        console.info('Registration token: ', token.value);
      });
    
      await PushNotifications.addListener('registrationError', err => {
        console.error('Registration error: ', err.error);
      });
    
      await PushNotifications.addListener('pushNotificationReceived', notification => {
        if(notification.data.route) {
          ruoter.replace(notification.data.route);
        }
        console.log('Push notification received: ', notification);
      });
    
      await PushNotifications.addListener('pushNotificationActionPerformed', notification => {
        console.log('Push notification action performed', notification.actionId, notification.inputValue);
      });
    }
    if(isPlatform('ios') || isPlatform('android') && !isPlatform('mobileweb')) {
      StatusBar.setStyle({ style: Style.Dark });
    }
    if(isPlatform('android') && !isPlatform('mobileweb')) {
      StatusBar.setOverlaysWebView({ overlay: false });
    }
  } catch(error) {
    console.log('error', error);
  } finally {
    await store.dispatch(configEnums.namespaced.ACTIONS.SetConfig);
  }
})

</script>
