<template>
  <layout-tutorial title="Aggiunta iban per il payout" :loading="loading" next="/active-notification" :disabledAction="v$.iban.$invalid" button="Avanti" @event-tutorial="save">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci i tuoi dati per i payout.</p>
        <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Iban</ion-label>
        <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.iban.$error, 'wi-m-b-2': !v$.iban.$error}" class="wi-input" type="text" placeholder="Inserisci il tuo iban" v-model="v$.iban.$model"></ion-input>
        <div class="input-errors wi-m-b-1" v-for="error of v$.iban.$errors" :key="error.$uid">
          <div class="wi-text-xs">{{ error.$message }}</div>
        </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { RootState } from '@/core/store';
import { IonInput, IonLabel, toastController } from '@ionic/vue';
import useVuelidate from '@vuelidate/core';
import { reactive, ref } from 'vue';
import { mapActions, useStore } from 'vuex';
import { required } from '@vuelidate/validators';
import profileEnums from '@/modules/profile/store/enums';
import { alertCircleOutline } from 'ionicons/icons';
import router from '@/router';
import DriverClient from '../services/driver-client';

const loading = ref(false);
// store vuex
const store = useStore<RootState>();

// states
const state = reactive({
  iban: '',
});


const rules = {
  iban: { required },
};

const v$ = useVuelidate(rules, state);

const save = async () => {
  try {
    loading.value = true;
    const response = await DriverClient.updateDriverIban(state.iban);
    if (response?.data.errorMessage) {
      const toast = await toastController
        .create({
          message: response.data.errorMessage,
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      return toast.present();
    } else {
      if(!response.data.success) {
        const toast = await toastController
          .create({
            message: "Iban non è stato caricato correttamente.",
            duration: 3000,
            icon: alertCircleOutline,
            position: 'bottom',
          });
        toast.present();
      } else {
        router.push('/home')
      }
    }
  } catch(e: any) {
    loading.value = false;
    if(e.response && e.response.data.message === 'USER.ERROR' && ! e.response.data.errorMessage) {
      const toast = await toastController
        .create({
          message: 'Errore, controlla il tuo iban.',
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
    }
  }
};
</script>
