<template>
  <ion-page>
    <ion-header mode="md">
      <ion-toolbar>
        <div class="wi-flex wi-flex-row wi-m-x-3">
          <button class="wi-button-none" @click="router.go(-1)"><ion-icon :icon="chevronBackOutline"></ion-icon></button>
          <h1 class="wi-text wi-text-m wi-text-bold wi-m-x-1 wi-m-y-2">{{ title }}</h1>
        </div>
      </ion-toolbar>
    </ion-header>
    <ion-content class="wi-page" overflow-scroll="false">
      <div :class="{
        'wi-m-x-0 wi-m-y-0': fullScreen,
        'wi-m-x-3 wi-m-y-2': !fullScreen,
      }" >
        <slot></slot>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';
import { IonContent, IonPage, IonHeader, IonToolbar } from '@ionic/vue';
import { useRouter } from 'vue-router';
import { chevronBackOutline } from 'ionicons/icons';

const router = useRouter();
const props = defineProps({
  title: {},

  fullScreen: {
    type: Boolean,
    required: false,
    default: false
  },
});
</script>

<style lang="scss" scoped>
  ion-toolbar {
    --border-color: transparent;
    margin: 0;
    padding: 0;
  }
  ion-page {
    --background: white;
  }
  .wi-button-none {
    background-color: transparent;
    border: none;
    padding: 0;
    color: black;
    font-size: 18px;
  }
</style>