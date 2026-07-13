<template>
  <layout-tutorial title="Inserisci il codice di verifica" :disabledAction="v$.pincode.$invalid || v$.password.$invalid || v$.confirmPassword.$invalid" :loading="loading" :link="link" @event-tutorial="sendPinCode" :has-jump="false" button="Verifica codice">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci il codice che ti è stato inviato tramite al numero {{getUsername}}</p>
        <div class="wi-flex wi-flex-row wi-justify-between">
          <pin-code v-model="v$.pincode.$model" @action:resend-code="resendCode"></pin-code>
        </div>
        <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Password</ion-label>
        <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.password.$error, 'wi-m-b-2': !v$.password.$error }" class="wi-input" type="password" placeholder="Inserisci la tua password" v-model="v$.password.$model"></ion-input>
        <div class="input-errors wi-m-b-1" v-for="error of v$.password.$errors" :key="error.$uid">
          <div class="wi-text-xs">{{ error.$message }}</div>
        </div>
        <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Conferma Password</ion-label>
        <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.confirmPassword.$error, 'wi-m-b-2': !v$.confirmPassword.$error }" class="wi-input" type="password" placeholder="Conferma la tua password" v-model="v$.confirmPassword.$model"></ion-input>
        <div class="input-errors wi-m-b-1" v-for="error of v$.confirmPassword.$errors" :key="error.$uid">
          <div class="wi-text-xs">{{ error.$message }}</div>
        </div>
    </div>
  </layout-tutorial>
</template>


<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue';
import PinCode from '@/core/components/PinCode.vue';
import { IonInput, toastController } from '@ionic/vue';
import { informationCircle, alertCircleOutline } from 'ionicons/icons';
import { useStore } from 'vuex'
import authEnums from '@/modules/auth/store/enums';
import AuthClient from '../services/auth-client';
import { AuthUser } from '../store/store';
import { useRouter } from "vue-router";
import { RootState } from "@/core/store";
import useVuelidate from '@vuelidate/core';
import { required, minLength, maxLength, numeric, sameAs } from '@vuelidate/validators';

const router = useRouter();

const store = useStore<RootState>();
const getUsername = computed(() => store.getters[authEnums.namespaced.GETTERS.GetUsername]);
const link = ref({
  text: 'Non hai un account crealo subito',
  link: '/login',
});
// states
const loading = ref(false);
const disabledNext = ref(true);
// states
const state = reactive({
  pincode: '',
  password: '',
  confirmPassword: '',
});

const rules = {
  pincode: {
    required,
    numeric,
    maxLength: maxLength(6),
    minLength: minLength(6),
  },
  password: {
    required,
    minLength: minLength(8),
    regex: ( value: string ) => /((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(value),
  },
  confirmPassword: {
    required,
    sameAs: (value: string) => value === state.password || !state.password,
  },
};

const v$ = useVuelidate(rules, state);

// methods
const resendCode = async () => {
  try {
    const username = store.getters[authEnums.namespaced.GETTERS.GetUsername];
    loading.value = true;
    disabledNext.value = true;
    const response = await AuthClient.sendResetPasswordCode(username);
    // TODO: Implement sms verify code
    if(response.data.success) {
      store.dispatch(authEnums.namespaced.ACTIONS.SetPhone, username);
      loading.value = false;
      disabledNext.value = false;
      sendedSmsSuccess();
    } else {
      throw new Error(response.message);
    }
  } catch (e) {
    const toast = await toastController
      .create({
        message: 'Errore, controlla il numero di telefono e riprova.',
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

const sendPinCode = async (pinCode: string) => {
  try {
    disabledNext.value = true;
    loading.value = true;
    const response = await AuthClient.confirmVerificationPasswordCode(
      store.getters[authEnums.namespaced.GETTERS.GetPhone],
      pinCode,
      state.password,
      state.confirmPassword,
    );
    // store.dispatch(authEnums.namespaced.ACTIONS.SetToken, user.accessToken);

    if(response?.data && response?.data.success) {
      console.log(response.data.data);
      const authUser: AuthUser = response?.data.data.user;
      await store.dispatch(authEnums.namespaced.ACTIONS.SetProfile, { ...authUser });
      sessionStorage.setItem('token', response.data.data.jwt)
      nextTick();
      loading.value = false;
      router.push('/login');
    } else {
      throw  new Error(response.data.message);
    } 
    sendedSuccess()
  } catch(e) {
    const toast = await toastController
    .create({
      message: 'The Email verification code used to create the phone auth credential is invalid',
      duration: 2000,
      icon: alertCircleOutline,
      position: 'top',
      color: 'danger'
    })
    loading.value = false;
    disabledNext.value = true;
    return toast.present();
  } finally {
    state.pincode = '';
    state.password = '';
    state.confirmPassword = '';
  }
}

const sendedSuccess = async () => {
  const toast = await toastController
  .create({
    message: 'Congratulazioni la tua password è stata modificata con successo.',
    duration: 2000,
    icon: informationCircle,
    position: 'top',
  })
  return toast.present();
};

const sendedSmsSuccess = async () => {
  const toast = await toastController
  .create({
    message: 'E\' stato inviato un codice di verifica tramite email.',
    duration: 2000,
    icon: informationCircle,
    position: 'top',
  })
  return toast.present();
};

// mounted
onMounted(async () => {
  sendedSmsSuccess();
});
</script>
