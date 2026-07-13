<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="wi-intro">
        <div id="container" class="wi-intro-image">
        </div>
        <div class="wi-intro-content wi-m-x-3">
            <h2 class="wi-text-l wi-text-bold wi-m-b-3">Ti diamo il benvenuto nell'app Wiicabs Driver</h2>
            <ion-button @click="enterApp()">Inizia</ion-button>
        </div>
        <a class="wi-intro-footer" :href="openApp">
            <p class="wi-text-italic">o Viaggia con WiiCabs</p>
        </a>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonContent, IonPage, IonButton, isPlatform } from '@ionic/vue';
import { StatusBar, Style } from '@capacitor/status-bar';

export default defineComponent({
  name: 'IntroPage',
  components: {
    IonPage,
    IonContent,
    IonButton,
  },
  setup() {
    if(isPlatform('ios') && isPlatform('ios') && !isPlatform('mobileweb') ) {
    StatusBar.setStyle({ style: Style.Light });
  }
  if(isPlatform('android') && !isPlatform('mobileweb')) {
    StatusBar.setBackgroundColor({ color: '#000000' })
  }
  },
  computed: {
    openApp() {
      console.log('openApp', isPlatform('ios'));
      if (isPlatform('ios')) {
        return 'https://apps.apple.com/app/wiicabs/id6451270958';
      } else {
        return 'https://play.google.com/store/apps/details?id=io.wiicabs.customer';
      }
    }
  },
  methods: {
    enterApp() {
      this.$router.push('/login');
    },
  }
});
</script>

<style lang="scss" scoped>
    .wi-intro {
        display: flex;
        flex-direction: column;
        height: 100%;
        justify-content: space-between;
        &-image {
          background-image: url('@/assets/intro.jpeg');
          background-repeat: no-repeat;
          background-size: cover;
          height: 65vh;
        }
        &-content {
          display: flex;
          flex-direction: column;
        }
        &-footer {
            padding: 28px 38px;
            border-top: 1px solid #CBCBCB;
        }
    }
</style>