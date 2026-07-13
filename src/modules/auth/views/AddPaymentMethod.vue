<template>
  <layout-tutorial title="Aggiunta iban per il payout" @event-tutorial="save"  :loading="loading" :disabledAction="v$.ibanCode.$invalid" button="Aggiungi" :has-back="false">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci i tuoi dati per i payout.</p>
        <div class="wi-flex wi-flex-column wi-justify-between">
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Iban</ion-label>
          <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.ibanCode.$error, 'wi-m-b-2': !v$.ibanCode.$error}" class="wi-input" type="text" placeholder="Inserisci il tuo IBAN" v-model="v$.ibanCode.$model"></ion-input>
          <div class="input-errors wi-m-b-1" v-for="error of v$.ibanCode.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
        </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { reactive, onMounted, ref } from 'vue';
import { IonInput, IonLabel, isPlatform, toastController } from '@ionic/vue';
import { Keyboard } from '@capacitor/keyboard';
import { useVuelidate } from '@vuelidate/core';
import { required } from '@vuelidate/validators';
import DriverClient from '@/modules/profile/services/driver-client';
import { useRouter } from 'vue-router';
import { alertCircleOutline } from 'ionicons/icons';

const loading = ref(false);
const router = useRouter();
const state = reactive({
  ibanCode: "",
});

const rules = {
  ibanCode: { required },
};

const v$ = useVuelidate(rules, state);

onMounted(() => {
  if(isPlatform('ios') || isPlatform('android') && !isPlatform('mobileweb')) {
    Keyboard.hide();
  }
});

const save = async () => {
  try {
    loading.value = true;
    const response = await DriverClient.updateDriverIban(state.ibanCode);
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
        router.push('/active-notification')
      }
    }
  } catch(e: any) {
    loading.value = false;
    if(e.response && e.response.data.message === 'USER.ERROR' && ! e.response.data.errorMessage) {
      const toast = await toastController
        .create({
          message: 'Errore, ricontrolla il tuo iban.',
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
