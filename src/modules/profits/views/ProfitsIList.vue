<script lang="ts" setup>
import { onMounted, ref, computed } from 'vue';
import { Payment } from '@/modules/profits/index'
import { toastController } from '@ionic/vue';
import ProfitClient from '../services/profit-client';
import moment from 'moment';
import router from '@/router';

const total = ref<number>(0);
const formattedTotal = computed(() => '€' + total.value);
const totalWithCash = ref<number>(0);
const formattedTotalWithCash = computed(() => '€' + totalWithCash.value);
const payments = ref<Payment[]>([]);


onMounted(async () => {
  try {
    const response = await ProfitClient.getProfits();
    if(response.data.success) {
      payments.value = response.data.data.all;
      total.value = response.data.data.total;
      totalWithCash.value = response.data.data.totalCash;
    } else {
      const toastError = await toastController.create({
        message: 'Errore nel caricamento dei guadagni',
        duration: 2000
      });
      toastError.present();
    }
  } catch(e) {
    const toastError = await toastController.create({
      message: 'Errore nel caricamento dei guadagni',
      duration: 2000
    });
    toastError.present();
  }
});

const formatAmount = (amount: number) => {
  return '€' + amount;
};

const navigateToRide = (ride: string) => {
  router.push('/ride-status/' + ride);
}

const basePath = process.env.VUE_APP_API_PHOTO;
</script>

<template>
  <main-page title="Profitti" :full-screen="true">
    <p class="wi-text wi-m-0 wi-text-start wi-text-lato wi-m-y-2 wi-m-x-2">Riepilogo dei guadagni</p>
    <div class="wi-card-navigator wi-flex wi-justify-start">
      <div class="wi-w-50">
        <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">Totale</p>
        <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-text-lato">{{ formattedTotal }}</p>
      </div>
      <div class="wi-w-50">
        <p class="wi-text-s wi-text-bold wi-text-lato wi-font-lato wi-text-cards">In Cash</p>
        <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ formattedTotalWithCash }}</p>
      </div>
    </div>
    <p class="wi-text wi-m-0 wi-text-start wi-m-y-2 wi-m-x-2">Tutte le transazioni</p>
    <div class="wi-card-navigator wi-flex wi-justify-start wi-m-b-2" v-for="(payment, index) in payments" :key="index">
      <div class="wi-flex wi-flex-row">
        <div class="wi-photo wi-flex wi-align-e wi-m-e-1" :style="`background-image: url(${ basePath + payment.customer?.profile_pic ?? '' });`"></div>
        <div class="wi-flex wi-flex-column wi-justify-center">
          <p class="wi-text-xs wi-text-bold wi-m-0 wi-m-b-1">Pagato per corsa del</p>
          <p class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-font-lato">{{ moment(payment.date).tz('Europe/Rome').format('DD MMMM YYYY HH:mm') }}</p>
        </div>
      </div>
      <div class="">
        <p class="wi-text-s wi-text-right wi-text-bold wi-text-lato wi-font-lato wi-text-cards">{{ formatAmount(payment.amount) }}</p>
        <p @click="navigateToRide(payment.ride)" class="wi-text-xs wi-text-normal wi-m-0 wi-color-secondary wi-text-lato">Corsa info ></p>
      </div>
    </div>
  </main-page>
</template>

<style lang="scss" scoped>
// IMPORTANTE cambiare le classi css con quelle della nostra libreria scss 
.wi-card-navigator {
  padding: 9px 20px !important;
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
</style>