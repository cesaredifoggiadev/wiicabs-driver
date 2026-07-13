<template>
  <layout-tutorial :has-back="false" title="Login" next="/verify-code" :loading="loading" :link="link" button="Accedi"
    :disabledAction="v$.phone.$invalid || loading" actionId="recaptcha-container" @event-tutorial="signin">
    <div class="wi-tutorial-content">
      <p class="wi-text-xs wi-m-b-2 wi-color-primary">Ti invieremo tramite SMS un codice per verificare il tuo account e
        verrà utilizzato quando la tua corsa è vicina.</p>
      <div class="wi-flex wi-flex-row wi-justify-between">
        <div data-test="login-prefix" id="nested-button" class="wi-input wi-m-e-1 wi-color-primary wi-flex wi-flex-row wi-p-x-1 wi-align-center">
          <span :class="'fi fi-' + selected_prefix.icon + ' fis'"></span>
          <p>{{ selected_prefix.prefix }}</p>
          <!-- <ion-icon name="chevron-down-outline"></ion-icon> -->
          <!-- <IonIcon :icon="chevronDownOutline"></IonIcon> -->
        </div>
        <ion-popover trigger="nested-button" :dismiss-on-select="true">
          <ion-content>
            <ion-list data-test="login-states">
              <ion-item data-test="login-state" v-for="state in states" :key="state.code"
                @click="setPrefix(state.code.toLocaleLowerCase(), state.dial_code)" :button="true" :detail="false">
                <span :class="'fi fi-' + state.code.toLowerCase() + ' fis'"></span>
                <p class="wi-text wi-text-xs" :value="state.dial_code">{{ state.dial_code }}</p>
              </ion-item>
            </ion-list>

          </ion-content>
        </ion-popover>
        <ion-input v-model="v$.phone.$model" data-test="login-phone" :class="{ 'wi-input-error': v$.phone.$error }"  class="wi-input" type="text" placeholder="Inserisci il tuo numero quì"></ion-input>
      </div>
      <div data-test="login-errors" class="input-errors wi-m-b-2 wi-m-t-1" v-for="error of v$.phone.$errors" :key="error.$uid">
        <div class="wi-text-xs">{{ error.$message }}</div>
      </div>
      <p class="wi-text-xxs wi-m-t-1">Se continui potrebbero essere addebitati costi per SMS e traffico dati.</p>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, reactive, ref } from 'vue';
import {
  IonInput,
  IonContent,
  IonPopover,
  IonItem,
  toastController
} from '@ionic/vue';

import { useStore } from 'vuex'
import authEnums from '@/modules/auth/store/enums';
import { alertCircleOutline } from 'ionicons/icons';
import StateClient from '@/core/services/state';
import { useRouter } from "vue-router";
import AuthClient from '../services/auth-client';
import useVuelidate from '@vuelidate/core';
import { required, numeric, minLength } from '@vuelidate/validators';

// utils
const router = useRouter();
const store = useStore();

type PrefixSchema = {
  prefix: string,
  icon: string,
};

type StateSchema = {
  name: string,
  code: string,
  dial_code: string
}

// states
const link = ref({
  text: 'Se hai già un account accedi!',
  link: '/login-password',
});

const selected_prefix = ref<PrefixSchema>({
  prefix: '+39',
  icon: 'it'
});
const disabledNext = ref(false);
const loading = ref(false);
const states = ref<StateSchema[]>([]);

// computed
const phoneWithPrefix = computed(() => selected_prefix.value.prefix + state.phone);

// methods
const setPrefix = (icon?: string, prefix?: string) => {
  selected_prefix.value.prefix = prefix ?? "";
  selected_prefix.value.icon = icon ?? "";
};

const state = reactive({
  phone: ''
});

const rules = {
  phone: { required, numeric, minLength: minLength(8) },
};

const v$ = useVuelidate(rules, state);

const signin = async () => {
  try {
    console.log(phoneWithPrefix.value);
    loading.value = true;
    disabledNext.value = true;
    const response = await AuthClient.sendVerificationCode(phoneWithPrefix.value);
    // TODO: Implement sms verify code
    if(response.data.success) {
      store.dispatch(authEnums.namespaced.ACTIONS.SetPhone, phoneWithPrefix.value);
      disabledNext.value = false;
      v$.value.phone.$reset();
      loading.value = false;
      router.push('/verify-code');
    } else {
      throw new Error(response.data.errorMessage);
    }
  } catch (e: any) {
    const toast = await toastController
      .create({
        message: e ?? 'Errore, controlla il numero di telefono e riprova',
        duration: 2000,
        icon: alertCircleOutline,
        position: 'top',
        color: 'danger'
      });
    disabledNext.value = true;
    loading.value = false;
    return toast.present();
  }
};

// mounted
onMounted(async () => {
  const statesResponse = await StateClient.getState();
  states.value = statesResponse?.data?.data;

  // await FirebaseAuthentication.addListener('phoneCodeSent', event => {
  //   console.log("test invio num di telefono")
  //   console.log({ event });
  //   store.dispatch(authEnums.namespaced.ACTIONS.SetVerificationId, event.verificationId);
  //   router.push('/verify-code');
  // });
});

onBeforeUnmount(() => {
    // FirebaseAuthentication.removeListener('phoneCodeSent');
  state.phone = '';
});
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
