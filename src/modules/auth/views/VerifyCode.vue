<template>
  <layout-tutorial title="Inserisci il codice di verifica" :disabledAction="v$.pincode.$invalid" :loading="loading"  @event-tutorial="sendPinCode" :has-jump="false" button="Avanti">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci il codice che ti è stato inviato tramite al numero {{getPhone}}</p>
        <div class="wi-flex wi-flex-row wi-justify-between">
          <pin-code v-model="v$.pincode.$model" @action:resendCode="resendCode" ></pin-code>
        </div>
        <div class="input-errors wi-m-b-1" v-for="error of v$.pincode.$errors" :key="error.$uid">
          <div class="wi-text-xs">{{ error.$message }}</div>
        </div>
    </div>
  </layout-tutorial>
</template>


<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue';
import PinCode from '@/core/components/PinCode.vue';
import { toastController } from '@ionic/vue';
import { informationCircle, alertCircleOutline } from 'ionicons/icons';
import { useStore } from 'vuex'
import authEnums from '@/modules/auth/store/enums';
import AuthClient from '../services/auth-client';
import { AuthUser } from '../store/store';
import { useRouter } from "vue-router";
import { RootState } from "@/core/store";
import useVuelidate from '@vuelidate/core';
import { required, minLength, maxLength, numeric } from '@vuelidate/validators';

const router = useRouter();

const store = useStore<RootState>();
const getPhone = computed(() => store.getters[authEnums.namespaced.GETTERS.GetPhone]) ?? '';
const phoneWithPrefix = computed(() => store.getters[authEnums.namespaced.GETTERS.GetPhone]);

// states
const loading = ref(false);
const disabledNext = ref(true);
const state = reactive({
  pincode: '',
});

const rules = {
  pincode: {
    required,
    numeric,
    maxLength: maxLength(6),
    minLength: minLength(6),
  },
};

const v$ = useVuelidate(rules, state);

// methods
const resendCode = async () => {
  try {
    loading.value = true;
    disabledNext.value = true;
    const response = await AuthClient.sendVerificationCode(phoneWithPrefix.value);
    // TODO: Implement sms verify code
    if(response.data.success) {
      store.dispatch(authEnums.namespaced.ACTIONS.SetPhone, phoneWithPrefix.value);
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

const sendPinCode = async () => {
  try {
    disabledNext.value = true;
    loading.value = true;

    const response = await AuthClient.confirmVerificationCode(store.getters[authEnums.namespaced.GETTERS.GetPhone], state.pincode);
    // store.dispatch(authEnums.namespaced.ACTIONS.SetToken, user.accessToken);
    console.log(response)
    if(response?.data && response?.data.success) {
      sessionStorage.setItem('token', response.data.data.jwt)
      console.log(response.data);
      const authUser: AuthUser = response?.data.data.user;
      await store.dispatch(authEnums.namespaced.ACTIONS.SetProfile, { ...authUser });
      nextTick();
      loading.value = false;
      state.pincode = '';
      router.push('/register-profile');
    } else {
      throw  new Error(response.data.message);
    } 

  } catch(e) {
    const toast = await toastController
    .create({
      message: 'The SMS verification code used to create the phone auth credential is invalid',
      duration: 2000,
      icon: alertCircleOutline,
      position: 'top',
      color: 'danger'
    })
    loading.value = false;
    disabledNext.value = true;
    return toast.present();
  }
}

const sendedSmsSuccess = async () => {
  const toast = await toastController
  .create({
    message: 'E\' stato inviato un codice di verifica tramite sms.',
    duration: 2000,
    icon: informationCircle,
    position: 'top',
  })
  return toast.present();
};

// mounted
onMounted(async () => {
  state.pincode = '';
  sendedSmsSuccess();
});
</script>
