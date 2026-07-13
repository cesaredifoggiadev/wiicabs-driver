<template>
    <div class="modal-container" v-if="showModal">
      <div class="modal-content">
        <div class="wi-flex wi-flex-row wi-align-center wi-justify-between">
          <h1 class="wi-text-xs wi-text-bold wi-font-lato wi-text-left wi-color-primary wi-m-0">{{ title }}</h1>
          <ion-icon :icon="closeOutline" @click="emits('close:modal')"></ion-icon>
        </div>
        <!-- Contenuto del tuo modal -->
        <slot></slot>

        <!-- Pulsante per chiudere il modal -->
      </div>
    </div>
  </template>
  
<script lang="ts" setup>
import { defineProps, defineEmits } from 'vue';
import { IonIcon } from '@ionic/vue';
import { closeOutline } from 'ionicons/icons';

const props = defineProps({
    showModal: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    }
});
const emits = defineEmits(['close:modal']);

</script>
  
<style scoped>
  /* Stile per il modal */
  .modal-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .modal-content {
    background-color: white;
    padding: 20px;
    border-radius: 8px;
    width: 80%;
  }
</style>
  