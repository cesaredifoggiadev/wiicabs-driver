<template>
  <layout-tutorial title="Iscriviti ora" button="Avanti" next="/profile-payment" @event-tutorial="createProfile()"  :loading="loading" :disabledAction="v$.name.$invalid || v$.surname.$invalid || v$.email.$invalid || v$.password.$invalid || v$.confirmPassword.$invalid || v$.terms.$invalid" :has-jump="false" :has-back="false">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci le informazioni generali in modo da aiutare i conducenti a confermare che sei tu quando ti vengono a prendere, e a permetterci di inviarti promozioni.</p>
        <div class="wi-flex wi-flex-column wi-justify-between">
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Nome</ion-label>
          <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.name.$error, 'wi-m-b-2': !v$.name.$error}" class="wi-input" type="text" placeholder="Inserisci il tuo nome" v-model="v$.name.$model"></ion-input>
          <div class="input-errors wi-m-b-1" v-for="error of v$.name.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Cognome</ion-label>
          <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.surname.$error, 'wi-m-b-2': !v$.surname.$error }" class="wi-input" type="text" placeholder="Inserisci il tuo cognome" v-model="v$.surname.$model"></ion-input>
          <div class="input-errors wi-m-b-1" v-for="error of v$.surname.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Email</ion-label>
          <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.email.$error, 'wi-m-b-2': !v$.email.$error }" class="wi-input" type="text" placeholder="Inserisci la tua email" v-model="v$.email.$model"></ion-input>
          <div class="input-errors wi-m-b-1" v-for="error of v$.email.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
          <div class="wi-relative-container">
            <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Password</ion-label>
            <div class="wi-input-password">
              <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.password.$error, 'wi-m-b-2': !v$.password.$error }" class="wi-input" :type="state.showPassword ? 'text' : 'password'" placeholder="Inserisci la tua password" v-model="v$.password.$model"></ion-input>
              <ion-icon
                :icon="state.showPassword ? eyeOutline : eyeOffOutline"
                class="password-toggle"
                @click="toggleShowPassword('password')"
              ></ion-icon>
            </div>
            <div class="input-errors wi-m-b-1" v-for="error of v$.password.$errors" :key="error.$uid">
              <div class="wi-text-xs">{{ error.$message }}</div>
            </div>
          </div>
          
          <div class="wi-relative-container">
            <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Conferma Password</ion-label>
            <div class="wi-input-password">
              <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.confirmPassword.$error, 'wi-m-b-2': !v$.confirmPassword.$error }" class="wi-input" :type="state.showConfirmPassword ? 'text' : 'password'" placeholder="Conferma la tua password" v-model="v$.confirmPassword.$model"></ion-input>
              <ion-icon
                :icon="state.showConfirmPassword ? eyeOutline : eyeOffOutline"
                class="password-toggle"
                @click="toggleShowPassword('confirmPassword')"
              ></ion-icon>
            </div >
            <div class="input-errors wi-m-b-1" v-for="error of v$.confirmPassword.$errors" :key="error.$uid"> 
              <div class="wi-text-xs">{{ error.$message }}</div>
            </div>
          </div>

          <div class="wi-flex wi-flex-row wi-align-center wi-m-b-2">
            <ion-checkbox class="wi-m-e-1" v-model="v$.terms.$model"></ion-checkbox>
            <ion-label class="wi-text-xs wi-color-secondary">Accetto e ho letto i <a href="https://www.wiicabs.com/terms-conditions" target="_blank"><span class="wi-text-extra-bold wi-color-black wi-text-italic wi-text-underline">Termini & Condizioni</span></a> e <a href="https://www.wiicabs.com/privacy-policy" target="_blank"><span class="wi-text-extra-bold wi-color-black wi-text-italic wi-text-underline"> Privacy Policy</span></a></ion-label>
          </div>
          <div class="input-errors wi-m-b-1" v-for="error of v$.terms.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
          <div class="wi-flex wi-flex-row wi-align-center wi-m-b-2">
            <ion-checkbox class="wi-m-e-1"></ion-checkbox>
            <ion-label class="wi-text-xs wi-color-secondary">Ricevi promozioni esclusivi e consigli sui viaggi tramite mail.</ion-label>
          </div>
        </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { IonInput, IonLabel, IonCheckbox, isPlatform } from '@ionic/vue';
import { RootState } from '@/core/store';
import authEnums from '@/modules/auth/store/enums';
import { useStore } from 'vuex'
import { Keyboard } from '@capacitor/keyboard';
import { useVuelidate } from '@vuelidate/core';
import { required, email, sameAs, minLength } from '@vuelidate/validators';
import { useRouter } from "vue-router";

//init config
if(isPlatform('ios') || isPlatform('android')) {
  Keyboard.hide();
}

// utils
const router = useRouter();

// store vuex
const store = useStore<RootState>();

const getPhone = computed(() => store.getters[authEnums.namespaced.GETTERS.GetPhone]);
const loading = computed(() => store.getters[authEnums.namespaced.GETTERS.GetLoading]);

// states
const state = reactive({
  name: '',
  surname: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: true,
  showPassword: false, 
  showConfirmPassword: false 
});

const toggleShowPassword = (field: 'password' | 'confirmPassword') => {
  if (field === 'password') {
    state.showPassword = !state.showPassword;
  } else if (field === 'confirmPassword') {
    state.showConfirmPassword = !state.showConfirmPassword;
  }
};

const rules = {
  name: { required },
  surname: { required },
  email: { required, email},
  password: {
    required,
    minLength: minLength(8),
    // La regex personalizzata per la password
    regex: ( value: string ) => /((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(value),
  },
  confirmPassword: {
    required,
    sameAs: (value: string) => value === state.password || !state.password,
  },
  terms: { sameAs: sameAs(true) }
};

const v$ = useVuelidate(rules, state);

const createProfile = async () => {
  try {
    store.dispatch(authEnums.namespaced.ACTIONS.CreateProfile, {
      name: state.name,
      surname: state.surname,
      email: state.email,
      phone: getPhone.value,
      role: 'DRIVER',
      password: state.password,
      confirmPassword: state.confirmPassword,
      terms: state.terms,
    });
    state.name = '';
    state.surname = '';
    state.email = '';
    state.password = '';
    state.confirmPassword = '';
    state.terms = true;
    v$.value.reset();
  } catch(e) {
    console.error(e);
  }
};

</script>

<style lang="scss" scoped>

.wi-relative-container{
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
