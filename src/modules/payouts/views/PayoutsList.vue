<script lang="ts" setup>
import { onMounted, ref, computed } from 'vue';
import { Payouts } from '@/modules/payouts/index';
import { IonButton, IonAlert, alertController, toastController, loadingController } from '@ionic/vue';
import PayoutClient from '../services/payout-client';
import moment from 'moment';

const total = ref<number>(0);
const formattedTotal = computed(() => '€' + total.value.toFixed(2));
const totalWithCash = ref<number>(0);
const formattedTotalWithCash = computed(() => '€' + totalWithCash.value.toFixed(2));
const totalPayout = ref<number>(0);
const formattedTotalPayout = computed(() => '€' + totalPayout.value.toFixed(2));
const payouts = ref<Payouts[]>();
const activePayout = ref<Payouts>();

onMounted(async () => {
  const response = await PayoutClient.getAllPayout();
  activePayout.value = response.data.data.active;
  payouts.value = response.data.data.payouts;
}); 

const formatAmount = (amount: string) => {
  return '€' + parseFloat(amount).toFixed(2);
};

const alertButtons = [
  {
    text: 'No',
    cssClass: 'alert-button-cancel',
  },
  {
    text: 'Yes',
    cssClass: 'alert-button-confirm',
    handler: async () => {
      const loader = await loadingController.create({
        message: 'Richiesta in corso...',
      })
      loader.present();
      try {
        const response = await PayoutClient.requestPayout();
        const responsePayout = await PayoutClient.getAllPayout();
        activePayout.value = responsePayout.data.data.active;
        payouts.value = responsePayout.data.data.payouts;
        if (response.data.success) {
          toastController.create({
            message: 'Payout richiesto con successo',
            duration: 2000,
            color: 'success',
          }).then(toast => toast.present());
        } else {
          toastController.create({
            message: response.data.errorMessage,
            duration: 2000,
            color: 'danger',
          }).then(toast => toast.present());
        }
      } catch (error) {
        toastController.create({
          message: 'Errore durante la richiesta del payout',
          duration: 2000,
          color: 'danger',
        }).then(toast => toast.present());
      } finally {
        await loader.dismiss();
      }
    },
  },
];

const requestPayout = async () => {
  const alert = await alertController.create({
    header: 'Attenzione',
    subHeader: 'Sei sicuro di voler creare un payout ?',
    message: 'Successivamente non potrai creare un nuovo payout per altri 30 giorni.',
    buttons: alertButtons,
  });

  await alert.present();
}
</script>

<template>
  <main-page title="Payout" :full-screen="true">
    <p class="wi-text wi-m-0 wi-text-start wi-text-lato wi-m-y-2 wi-m-x-3">Riepilogo dei guadagni</p>
    <div class="wi-card-navigator wi-flex wi-flex-column wi-align-center">
      <div class="wi-flex wi-justify-between wi-w-100 wi-m-b-1">
        <div>
          <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Inizio periodo</p>
          <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-text-lato">{{ moment(activePayout?.payoutFrom ?? '').tz('Europe/Rome').format('DD-MM-YYYY') }}</p>
        </div>
        <div>
          <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Fine Periodo</p>
          <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ moment(activePayout?.payoutTo ?? '').tz('Europe/Rome').format('DD-MM-YYYY') }}</p>
        </div>
        <div>
          <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">N° Corse</p>
          <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ activePayout?.rides ?? '0' }}</p>
        </div>
        <div>
          <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Totale</p>
          <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ activePayout?.amount ?? '0' }}€</p>
        </div>
      </div>
      <ion-button @click="requestPayout" id="present-alert" class="wi-w-100 wi-m-0 wi-m-b-1 black">Richiedi Payout</ion-button>
    </div>
    <div v-if="payouts?.length !== 0">
      <p class="wi-text wi-m-0 wi-text-start wi-m-y-2 wi-m-x-3">Tutti i payout richiesti</p>
      <div class="wi-card-navigator wi-flex wi-justify-start wi-m-b-2" v-for="payout in payouts" :key="payout._id">
        <div class="wi-flex wi-justify-between wi-w-100 wi-m-b-1">
          <div>
            <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Inizio</p>
            <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-text-lato">{{ moment(payout.payoutFrom).tz('Europe/Rome').format('YYYY-MM-DD') }}</p>
          </div>
          <div>
            <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Fine</p>
            <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ moment(payout.payoutTo).tz('Europe/Rome').format('YYYY-MM-DD') }}</p>
          </div>
          <div>
            <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Corse</p>
            <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ payout.rides?.length }}</p>
          </div>
          <div>
            <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Totale</p>
            <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ formatAmount(payout.amount) }}€</p>
          </div>
          <div>
            <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Stato</p>
            <div class="wi-payout-circle" :class="'wi-payout-' + payout.status"></div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="wi-card-navigator wi-flex wi-justify-start">
      <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Nessun payout richiesto</p>
    </div>
  </main-page>
</template>

<style lang="scss" scoped>
// IMPORTANTE cambiare le classi css con quelle della nostra libreria scss 
.wi-card-navigator {
  padding: 9px 30px !important;
  margin-top: 0 !important;
}

.wi-text-cards {
  margin-bottom: 6px;
  margin-top: 0px;
}
.wi-photo{
  width: 50px;
  height: 50px;
  background: grey;
  border-radius: 1rem;
  background-size: cover;
}

.wi-payout {
  &-circle {
    height: 13px;
    width: 13px;
    border-radius: 100%;
  }
  &-DECLINED {
    background-color: red;
  }
  &-CREATED {
    background-color: yellowgreen;
  }
  &-COMPLETED {
    background-color: rgb(23, 147, 23);
  }
}
</style>