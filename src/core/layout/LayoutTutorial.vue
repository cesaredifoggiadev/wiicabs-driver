<template>
  <ion-page>
    <ion-header>
      <tool-bar>
        <div class="wi-flex wi-flex-row wi-m-x-3">
          <button v-if="hasBack" class="wi-button-none" @click="router.go(-1)"><ion-icon :icon="chevronBackOutline"></ion-icon></button>
          <h1 class="wi-text wi-text-m wi-text-bold wi-m-x-1 wi-m-y-2">{{ title }}</h1>
        </div>
      </tool-bar>
    </ion-header>
    <ion-content class="wi-page" :scrollY="true" :overflow-scroll="false">
      <div class="wi-tutorial wi-m-y-2" :class="{ 'wi-m-x-3': fullWidth }">
        <slot></slot>
      </div>
      <div class="wi-m-y-2 wi-m-x-3">
        <div class="wi-tutorial-footer" :class="hasJump == true ? 'wi-flex wi-flex-row wi-justify-between wi-align-center' : ''">
          <ion-button data-test="auth-action" :disabled="disabledAction" :id="actionId ?? ''" @click="$emit('event-tutorial')" v-if="button.length > 0" class="wi-w-100 wi-m-0 wi-m-b-1 black">{{ button ?? 'Avanti'}}<ion-spinner class="wi-m-s-2" v-show="loading" name="crescent"></ion-spinner></ion-button>
          <a @click="$router.push(link?.link)" class="wi-text-primary wi-text-underline wi-text-bold">{{ link?.text }}</a>
          <div v-if="hasJump == true" @click="$router.push(next)" class="wi-flex wi-w-40 wi-flex-row wi-justify-e wi-align-center">
            <p class="wi-button-jump wi-text-bold wi-m-e-1" @click="$router.push(next)">Salta</p>
            <span class="icon-double_arrow"></span>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonSpinner, IonPage, IonButton, IonHeader, isPlatform, IonIcon } from '@ionic/vue';
import ToolBar from "../components/ToolBar.vue";
import { onMounted, PropType, defineProps } from 'vue';
import { StatusBar, Style } from '@capacitor/status-bar';
import router from '@/router';
import { chevronBackOutline } from 'ionicons/icons';
// lifecycle hooks
onMounted(async () => {
//pre config
  if(isPlatform('iphone') && !isPlatform('mobileweb')) {
    StatusBar.setStyle({ style: Style.Light });
  }
  if(isPlatform('android') && !isPlatform('mobileweb')) {
    StatusBar.setStyle({ style: Style.Dark });
  }
})

const goBack = () => {
  router.back(); // Torna indietro di una pagina nel router
};

const props = defineProps({
  actionId: {
    type: String
  },
  title: {
    type: String
  },
  next: {
    type: String,
    required: false
  },
  button: {
    type: String,
    default: '',
  },
  hasJump: {
    default: false,
    type: Boolean
  },
  hasBack: {
    default: true,
    type: Boolean
  },
  disabledAction: {
    default: true,
    type: Boolean
  },
  loading: {
    default: false,
    type: Boolean
  },
  link: {
    default: null,
    type: Object as PropType<{ text: string, link: string } | null>,
  },
  fullWidth: {
    default: true,
    type: Boolean
  }
});
</script>

<style lang="scss" scoped>
  ion-toolbar {
    --background: transparent;
    --border-color: transparent;
    margin: 0;
    padding: 0;
  }
  .wi-button-jump {
    margin: 0;
    font-size: 13pt;
    text-align: right;
    color: #8D8D8D;
  }
  .icon-double_arrow{
    margin-left: .3rem;
  }
  .wi-button-none {
    background-color: transparent;
    border: none;
    padding: 0;
    color: black;
    font-size: 18px;
  }
</style>
