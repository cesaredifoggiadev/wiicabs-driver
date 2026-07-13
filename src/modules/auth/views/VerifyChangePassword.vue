<template>
  <layout-tutorial title="Iscriviti ora" next="/add-payment" @event-tutorial="createProfile()"  :loading="loading" :disabledAction="v$.name.$invalid || v$.surname.$invalid || v$.email.$invalid || v$.password.$invalid || v$.confirmPassword.$invalid" :has-jump="false" button="Verifica Codice">
    <div class="wi-tutorial-content">
        <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci le informazioni generali in modo da aiutare i conducenti a confermare che sei tu quando ti vengono a prendere, e a permetterci di inviarti promozioni.</p>
        <div class="wi-flex wi-flex-column wi-justify-between">
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Email</ion-label>
          <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.email.$error, 'wi-m-b-2': !v$.email.$error }" class="wi-input" type="text" placeholder="Inserisci la tua email" v-model="v$.email.$model"></ion-input>
          <div class="input-errors wi-m-b-1" v-for="error of v$.email.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
          <div class="input-errors wi-m-b-1" v-for="error of v$.terms.$errors" :key="error.$uid">
            <div class="wi-text-xs">{{ error.$message }}</div>
          </div>
          <div class="wi-flex wi-flex-row wi-align-center wi-m-b-2">
            <ion-label class="wi-text-xs wi-color-secondary">Ricevi promozioni esclusivi e consigli sui viaggi tramite mail.</ion-label>
          </div>
        </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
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
const getErrorProfile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetErrorProfile]);
const loading = computed(() => store.getters[authEnums.namespaced.GETTERS.GetLoading]);
const disabledNext = computed(() => store.getters[authEnums.namespaced.GETTERS.GetDisabledNext]);

// states
const state = reactive({
  name: '',
  surname: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: true,
});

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
      password: state.password,
      confirmPassword: state.confirmPassword,
      terms: state.terms,
    });
  } catch(e) {

    //NOTA: dalla conversione ho notato che si faceva un set ai getters, forse è stato fatto per sbaglio?
    // loading.value = false;
    // disabledNext.value = false;
  } finally {
    state.name = '';
    state.surname = '';
    state.email = '';
    state.password = '';
    state.confirmPassword = '';
    state.terms = true;
    // loading.value = false;
    // disabledNext.value = false;
  }
};

</script>
