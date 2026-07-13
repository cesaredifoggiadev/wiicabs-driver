<template>
  <layout-tutorial title="Accedi con username" next="/verify-code" :loading="loading" :link="link"
    :disabledAction="v$.username.$invalid || v$.password.$invalid || loading" @event-tutorial="authWithUsernamePassword"
    button="Accedi">
    <div class="wi-tutorial-content">
      <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci il numero di telefono o l'email con cui ti sei
        registrato</p>
      <div class="wi-flex wi-flex-column wi-justify-between">
        <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Email o numero di telefono <ion-icon id="click-trigger" class="icon-info" :icon="helpCircle"></ion-icon></ion-label>
        <ion-popover trigger="click-trigger" trigger-action="click">
          <ion-content class="ion-padding">Inserisci la tua email, o il tuo numero di telefono completo di prefisso</ion-content>
        </ion-popover>
        <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.username.$error, 'wi-m-b-2': !v$.username.$error }"
          class="wi-input" type="text" placeholder="Inserisci la tua email" v-model="v$.username.$model"></ion-input>
        <div class="input-errors wi-m-b-1" v-for="error of v$.username.$errors" :key="error.$uid">
          <div class="wi-text-xs">{{ error.$message }}</div>
        </div>

        <div class="wi-relative-container">
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Password <ion-icon id="click-password" class="icon-info" :icon="helpCircle"></ion-icon></ion-label>
          <ion-popover trigger="click-password" trigger-action="click">
            <ion-content class="ion-padding">Inserisci la tua password inserendo la prima lettera maiuscola un carattere speciale e dei numeri</ion-content>
          </ion-popover>
          <div class="wi-input-password">
            <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.password.$error, 'wi-m-b-2': !v$.password.$error }"
              :type="state.showPassword ? 'text' : 'password'" class="wi-input" placeholder="Inserisci la tua password"
              v-model="v$.password.$model"></ion-input>
            <ion-icon :icon="state.showPassword ? eyeOutline : eyeOffOutline" class="password-toggle"
              @click="toggleShowPassword"></ion-icon>
          </div>
          <div class="input-errors wi-m-b-1" v-for="error of v$.password.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
        </div>

        <div class="wi-flex wi-flex-row wi-justify-between wi-align-center">
          <div class="wi-flex wi-flex-row wi-align-center">
            <ion-checkbox v-model="v$.remenber.$model" class="wi-m-e-1"></ion-checkbox>
            <ion-label class="wi-text-xs wi-color-secondary">Ricordami.</ion-label>
          </div>
          <a @click="$router.push('/reset-password')"
            class="wi-color-black wi-text-underline wi-text-bold wi-text-xs">Password Dimenticata</a>
        </div>
      </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { reactive, ref, onUnmounted, onBeforeUnmount, onMounted } from 'vue';
import {
  IonInput,
  toastController,
  IonPopover,
  IonContent,
  IonIcon,
  IonCheckbox,
  IonLabel
} from '@ionic/vue';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import { alertCircleOutline, helpCircle } from 'ionicons/icons';
import { useRouter } from 'vue-router';
import AuthClient from '../services/auth-client';
import useVuelidate from '@vuelidate/core';
import { required, helpers, minLength } from '@vuelidate/validators';
import { Storage } from '@ionic/storage';
import * as bcrypt from 'bcryptjs';

const { withParams } = helpers;
const storage = new Storage();
storage.create();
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
  password: '',
  remenber: false,
  showPassword: false,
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
  );
};

const toggleShowPassword = () => {
  state.showPassword = !state.showPassword;
};

const rules = {
  username: {
    required,
    isValidUsername: helpers.withMessage(
      ({ $model }) =>
        `l'username da te inserito: '${$model}' non è ne un numero di telefono ne un email`,
      isValidUsername(),
    ),
  },
  remenber: { optional: true },
  password: {
    required,
    minLength: minLength(8),
    // La regex personalizzata per la password
    regex: (value: string) =>
      /((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(value),
  },
};

const v$ = useVuelidate(rules, state);

// states

const disabledNext = ref(false);
const loading = ref(false);

const authWithUsernamePassword = async () => {
  try {
    loading.value = true;
    disabledNext.value = true;
    const response = await AuthClient.loginWithPassword(
      state.username,
      state.password,
    );

    if (response.data.success) {
      console.log(state.remenber)
      if (state.remenber) {
        // Hash della password prima di salvarla
        await storage.set('rememberedUsername', state.username);
        await storage.set('rememberedPassword', state.password);
      } else {
        // Se "Ricordami" non è selezionato, rimuovi i dati salvati
        await storage.remove('rememberedUsername');
        await storage.remove('rememberedPassword');
      }

      state.username = '';
      state.password = '';

      store.dispatch(authEnums.namespaced.ACTIONS.SetUsername, state.username);
      loading.value = false;
      disabledNext.value = false;

      if (response.data.data.user) {
        sessionStorage.setItem('token', response.data.data.jwt);
        store.dispatch(
          authEnums.namespaced.ACTIONS.SetProfile,
          response.data.data.user,
        );
        console.log('home redirect')
        router.replace('/home');
      } else {
        router.push('/register-profile');
      }
      loading.value = false;
      disabledNext.value = false;
    } else {
      throw new Error(response.message);
    }
  } catch (e) {
    const toast = await toastController.create({
      message: 'Ricontrolla le credenziali e riprova',
      duration: 2000,
      icon: alertCircleOutline,
      position: 'top',
      color: 'danger',
    });
    loading.value = false;
    disabledNext.value = false;
    return toast.present();
  }
};

onMounted(async () => {
  const rememberedUsername = await storage.get('rememberedUsername');
  const rememberedPassword = await storage.get('rememberedPassword');

  if (rememberedUsername && rememberedPassword) {
    state.username = rememberedUsername;
    state.password = rememberedPassword;
    // Non riempiamo la password direttamente, ma impostiamo "Ricordami" a true
    state.remenber = true;
  }
});

onUnmounted(() => {
  console.log('Unmounted');
});

onBeforeUnmount(() => {
  console.log('Before unmounted');
});
</script>

<style scoped lang="scss">
ion-content {
  max-height: 400px;
  --background: #fff;
}

ion-popover,
ion-item {
  --background: #fff;
}

.icon-info {
  font-size: 1rem;
  color: #000;
}

.wi-relative-container {
  position: relative;

  .password-toggle {
    position: absolute;
    top: 50%;
    right: 1rem;
    transform: translateY(-50%);
    cursor: pointer;
    color: #000;
    z-index: 999;
  }
}
</style>
