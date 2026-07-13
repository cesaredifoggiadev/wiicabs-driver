<template>
  <ion-modal
    trigger="open-modal"
    :initial-breakpoint="0.67"
    :breakpoints="[0, 0.25, 0.65]"
  >
    <ion-content class="ion-padding wi-modal-date">
      <div class="ion-margin-top wi-flex wi-flex-column wi-justify-between wi-h-65">
        <ion-label>Click the handle above to advance to the next breakpoint.</ion-label>
          <ion-datetime size="cover" style="height: 180px" presentation="date-time" :prefer-wheel="true"></ion-datetime>
        <ion-label>Click the handle above to advance to the next breakpoint.</ion-label>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script>
import { defineComponent } from 'vue'
import { IonModal, IonContent, IonLabel, IonDatetime } from '@ionic/vue';

export default defineComponent({
  components: {
    IonModal,
    IonContent,
    IonLabel,
    IonDatetime
  }
})
</script>
