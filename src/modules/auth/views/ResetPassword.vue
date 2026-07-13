<template>
  <layout-tutorial title="Reset Password" next="/verify-code" :loading="loading" :link="link" :disabledAction="v$.username.$invalid && disabledAction" @event-tutorial="sendVerificationCode" button="Reset password">
    <div class="wi-tutorial-content">
      <p class="wi-text-xs wi-m-b-2 wi-color-primary">Ti invieremo email con un codice per verificare il tuo account, utilizzalo nella schermata successiva.</p>
      <div class="wi-flex wi-flex-column wi-justify-between">
        <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Email o numero di telefono</ion-label>
        <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.username.$error, 'wi-m-b-2': !v$.username.$error }" class="wi-input" type="text" placeholder="Inserisci la tua email" v-model="v$.username.$model"></ion-input>
        <div class="input-errors wi-m-b-1" v-for="error of v$.username.$errors" :key="error.$uid">
          <div class="wi-text-xs">{{ error.$message }}</div>
        </div>
      </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
  IonInput,
  toastController
} from '@ionic/vue';

import { useStore } from 'vuex'
import authEnums from '@/modules/auth/store/enums';
import { alertCircleOutline } from 'ionicons/icons';
import { useRouter } from "vue-router";
import AuthClient from '../services/auth-client';
import useVuelidate from '@vuelidate/core';
import { required, helpers } from '@vuelidate/validators';

const { withParams } = helpers;

// utils
const router = useRouter();
const store = useStore();
const link = ref({
  text: 'Non hai un account? crealo subito!',
  link: '/login',
});

// states
const state = reactive({
  username: '',
});

const isValidUsername = () => {
  return withParams(
    { type: 'isValidUsername' },
    function (value: string) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneNumberRegex = /^\+\d{1,3}\d{1,14}$/;

      if (emailRegex.test(value) || phoneNumberRegex.test(value)) {
        return helpers.req(value);
      }
      return false;
    },
  )
}

const rules = {
  username: {
    required,
    isValidUsername: helpers.withMessage(
      ({
        $model
      }) => `l'username da te inserito: '${$model}' non è ne un numero di telefono ne un email`,
      isValidUsername()
    )
  }
};

const v$ = useVuelidate(rules, state);

// states

const disabledNext = ref(false);
const loading = ref(false);

const sendVerificationCode = async () => {
  try {
    loading.value = true;
    disabledNext.value = true;
    const response = await AuthClient.sendResetPasswordCode(state.username);
    // TODO: Implement sms verify code
    if(response.data.success) {
      store.dispatch(authEnums.namespaced.ACTIONS.SetUsername, state.username);
      loading.value = false;
      disabledNext.value = false;
      router.push('/verify-code-password');
    } else {
      throw new Error(response.message);
    }
  } catch (e) {
    const toast = await toastController
      .create({
        message: 'Errore, controlla la tua email e riprova.',
        duration: 2000,
        icon: alertCircleOutline,
        position: 'top',
        color: 'danger'
      });
    loading.value = false;
    disabledNext.value = false;
    return toast.present();
  }
};

</script>

<style scoped lang="scss">
ion-content {
  max-height: 400px;
  --background: #fff;
}
ion-popover, ion-item {
  --background: #fff;
}
</style>
