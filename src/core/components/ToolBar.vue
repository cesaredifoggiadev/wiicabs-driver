<template>
  <ion-toolbar class="wi-p-x-1">
    <slot></slot>
  </ion-toolbar>
</template>

<script setup lang="ts">
import { IonToolbar } from '@ionic/vue';

</script>

<style lang="scss" scoped>
ion-toolbar {
  --background: white;
  --border-width: 0;
}
</style>