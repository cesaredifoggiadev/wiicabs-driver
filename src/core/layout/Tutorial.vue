<template>
  <ion-page>
    <ion-header mode="md">
      <ion-toolbar>
        <h1 class="wi-text wi-text-m wi-text-bold wi-m-y-2">{{ title }}</h1>
      </ion-toolbar>
    </ion-header>
    <ion-content class="wi-page" scrollY="true" overflow-scroll="false">
      <div class="wi-tutorial wi-m-x-3 wi-m-y-2">
        <slot></slot>
        <div class="wi-tutorial-footer" :class="hasJump == true ? 'wi-flex wi-flex-row wi-justify-between wi-align-center' : ''">
          <ion-button :disabled="disabledAction" :id="actionId ?? ''" @click="hasJump == false ? $emit('event-tutorial') : ''" class="wi-w-100 wi-m-0 wi-m-b-2">{{ button ?? 'Avanti'}}<ion-spinner class="wi-m-s-2" v-show="loading" name="crescent"></ion-spinner></ion-button>
          <div v-if="hasJump == true" @click="$router.push(next)" class="wi-flex wi-w-40 wi-flex-row wi-justify-e wi-align-center">
            <p class="wi-button-jump wi-text-bold wi-m-e-1" @click="$router.push(next)">Salta</p>
            <span class="icon-double_arrow"></span>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonContent, IonSpinner, IonPage, IonButton, IonHeader, IonToolbar, } from '@ionic/vue';

export default defineComponent({
  name: 'LayoutTutorial',
  props: {
    actionId: {},
    title: {},
    next: {
      type: String
    },
    button: {
      default: 'Avanti',
    },
    hasJump: {
      default: false,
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
  },
  components: {
    IonPage,
    IonContent,
    IonButton,
    IonHeader,
    IonToolbar,
    IonSpinner
  },
});
</script>

<style lang="scss" scoped>
  .wi-button-jump {
    margin: 0;
    font-size: 13pt;
    text-align: right;
    color: #8D8D8D;
  }
</style>
