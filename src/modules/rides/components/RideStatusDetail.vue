<template>
    <ion-modal ref="modal" trigger="open-modal-details" :can-dismiss="canDismiss"  :is-open="isOpen" :presenting-element="presentingElement">
        <ion-header>
        <ion-toolbar>
            <ion-title class="wi-color-primary">Dettagli Corsa</ion-title>
            <ion-buttons slot="end">
            <ion-button class="ion-button-none" @click="dismiss()"><ion-icon  :icon="closeOutline"></ion-icon></ion-button>
            </ion-buttons>
        </ion-toolbar>
        </ion-header>
        <ion-content>
            <p class="wi-title-ride">Dettagli della tua corsa.</p>
            <section class="card">
                <div class="body-card wi-flex wi-justify-between  wi-p-y-1">
                    <div class="wi-flex wi-align-center">
                        <div class="image"></div>
                        <div class="description">
                            <p class="wi-m-0 wi-text-13 wi-font-lato wi-text-bold wi-text-black">{{ formatReceiverTime(currentRide?.start_time) }}</p>
                            <p class="wi-m-0 wi-text-xs wi-color-secondary">{{ currentRide?.vehicle?.make }} {{ currentRide?.vehicle?.model }}</p>
                        </div>
                    </div>
                    <div class="description">
                        <p class="wi-m-0 wi-text-13 wi-text-bold">{{ currentRide?.amount ?? 0 }} &euro;</p>
                        <wi-icon class="wi-m-e-1" :icon="currentRide.payments_methods?.card?.brand ?? 'cash'" height="25px" width="40px"></wi-icon>
                        <p v-if="!currentRide?.payments_methods?.card" class="wi-text-bold">Cash</p>
                    </div>
                </div>
            </section>

            <section class="card">
                <div class="body-card wi-flex wi-p-y-2">
                    <div class="box">
                        <ion-icon  :icon="radioButtonOnOutline"></ion-icon>
                        <ion-icon  class="wi-color-secondary" :icon="ellipsisVertical"></ion-icon>
                        <ion-icon  :icon="locationOutline"></ion-icon>
                    </div>
                    <div class="description-drivemode">
                        <p class="wi-m-0 wi-text-xs wi-color-secondary">{{currentRide?.pickup_address?.address}}</p>
                        <p class="wi-m-0 wi-text-xs wi-color-secondary">{{currentRide?.dropoff_address?.address}}</p>
                    </div>
                </div>
            </section>
            <section class="card">
                <div class="body-card wi-flex wi-p-y-2">
                    <div class="description-drivemode">
                        <p class="wi-m-0 wi-p-b-0 wi-text-l wi-text-bold">Veicolo</p>
                        <p class="wi-m-0 wi-p-b-0 wi-text-xs wi-color-secondary">Targa: {{currentRide?.vehicle.plate}}</p>
                        <p class="wi-m-0 wi-p-b-0 wi-text-xs wi-color-secondary">Marca: {{currentRide?.vehicle.make}}</p>
                        <p class="wi-m-0 wi-p-b-0 wi-text-xs wi-color-secondary">Modello: {{currentRide?.vehicle.model}}</p>
                    </div>
                </div>
            </section>
            <div class="notes">
                <p class="wi-title-notes">Dettagli della tua corsa.</p>
                <section class="card wi-m-t-1">
                    <div class="wi-flex wi-justify-between wi-p-y-2 wi-p-x-1">
                       <p class="clipboard">{{ currentRide.notes }}</p>
                    </div>
                </section>
            </div>
        </ion-content>
    </ion-modal>
</template>

<script lang="ts" setup>
import { ref, onMounted, defineProps, watch } from 'vue';
import {
    IonButtons,
    IonButton,
    IonModal,
    IonHeader,
    IonContent,
    IonToolbar,
    IonIcon,
    IonTitle,
} from '@ionic/vue';
import { useStore } from 'vuex';
import { radioButtonOnOutline, ellipsisVertical, locationOutline } from 'ionicons/icons';
import moment from 'moment';
import { closeOutline } from 'ionicons/icons';

const store = useStore()

const canDismiss = ref<boolean>();
const presentingElement = ref();
const modal = ref();
const page = ref();

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  currentRide: {
    type: Object,
    default: null
  }
});

const dismiss = () => {
  modal.value?.$el.dismiss();
};

// TODO: Aggiungere un unica funzione da importare dove viene usata questa
const formatReceiverTime = (createdAt: string) => {
  return moment(createdAt).tz('Europe/Rome').format('YYYY-MM-DD HH:mm');
};

onMounted(() => {
  presentingElement.value = page.value?.$el;
});

watch(props.currentRide, (newValue) => {
  console.log(newValue);
});

</script>

<style lang="scss" scoped>
ion-modal, ion-header, ion-toolbar {
    --background: #ffffff;
    background-color: #ffffff;
}

ion-header {
  ion-icon {
    font-size: 19pt;
    color: black;
  }
}

ion-content {
  --background: rgb(237, 237, 237);
}

.clipboard {
  user-select: all;
}
.wi-tutorial {
  justify-content: flex-start;
}

ion-icon {
  --background: rgb(237, 237, 237);
  font-size: 18px
}

.wi-title-ride {
    color: #121212;
    font-size: 14px;
    font-weight: 400;
    margin: 20px 36px;
}

.wi-title-notes {
    color: #121212;
    font-size: 14px;
    font-weight: 600;
}

.notes {
    margin: 20px 36px;
}

.tab-card {
  text-align: center;
  width: 164px;
}


.shadow-tab{
  box-shadow: 0 0px 8px 0 rgba(0, 0, 0, 0.15);
  overflow: auto;
}
.bg-card {
  background-color: white;
  width: 100%;
  font-family: 'Lato';
}
.body-card{
    width: 85%;
    margin: auto;
}
.card {
  border: solid 1px #DFDFDF;
  width: 100%;
  background-color: white;
}
.valuta{
  text-align: end;
}
.image {
  width: 52px;
  height: 52px;
  background-color: grey;
  margin-right: .5rem;
  border-radius: 12px;
}
.box {
  margin-right: 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #FBE343;
  ion-icon {
    padding-bottom: .2rem;
  }
}
.description {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}
.description-drivemode {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    justify-content: center;
    gap: 30px;
}

.tab-not-assigned{
  color: grey; 
}

.tab-started{
  color: green; 
}

.tab-cancelled{
  color: red; 
}

</style>