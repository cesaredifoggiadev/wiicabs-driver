<template>
  <main-page title="Modifica Cognome">
    <div class="wi-content">
       <div class="wi-profile-photo">

       </div>
       <div class="wi-profile-data">
          <div class="wi-profile-items">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Cognome</ion-label>
            <ion-input v-model="v$.surname.$model" class="wi-input wi-m-b-2" type="text" placeholder="Inserisci il tuo cognome"></ion-input>
            <div class="input-errors wi-m-b-1" v-for="error of v$.surname.$errors" :key="error.$uid">
              <div class="wi-text-xs">{{ error.$message }}</div>
            </div>
          </div>
          <ion-button @click="save()"  class="wi-w-100 wi-m-0 black">Aggiorna cognome<ion-spinner class="wi-m-s-2" v-show="loading" name="crescent"></ion-spinner></ion-button>
       </div>
    </div>
  </main-page>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { IonSpinner, IonButton, IonInput } from '@ionic/vue';
import { mapActions, useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import router from '@/router';
import axios from 'axios';
import AuthClient from '@/modules/auth/services/auth-client';
import { required } from '@vuelidate/validators';
import useVuelidate from '@vuelidate/core';

const isLoading = ref(false);
const store = useStore();

const state = reactive({
  surname: '',
});

const rules = {
  surname: {
    required,
  },
};

const v$ = useVuelidate(rules, state);

const authUser = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);

const save = async () => {
  isLoading.value = true;
  
  try {
    console.log(state.surname)
    const result = await AuthClient.UpdateUser({
      name: authUser.value?.name,
      surname: state.surname
    });

    if (result.status === 200) {
      await store.dispatch(authEnums.namespaced.ACTIONS.SetUsername, state.surname);
    } else {
      console.error('Error updating surname:', result.data);
    }
  } catch (error) {
    console.error('Error updating surname:', error);
  } finally {
    isLoading.value = false;
    router.push('/profile');
  }
};
</script>


<style lang="scss" scoped>

.wi-input {
  margin-top: 5px;
}
</style>