<template>
  <main-page title="il mio profilo">
    <div class="wi-content">
      <wi-profile-pic></wi-profile-pic>
      <p class="wi-text wi-m-0 wi-text-center">Cambia l'immagine di profilo</p>
      <h1 class="wi-m-2 wi-text-m wi-text-bold">Informazioni Personali</h1>
       <div class="wi-profile-data">
          <div class="wi-profile-items">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Nome</ion-label>
            <div class="wi-card-navigator" @click="$router.push('/profile-name')">
              <p class="wi-text-xs wi-color-secondary wi-m-0">{{ profile?.name }}</p>
              <wi-icon height="23px" width="23px" icon="expand-more" class="rotate-270"></wi-icon>
            </div>
          </div>
          <div class="wi-profile-items">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Cognome</ion-label>
            <div class="wi-card-navigator" @click="$router.push('/profile-surname')">
              <p class="wi-text-xs wi-color-secondary wi-m-0">{{ profile?.surname }}</p>
              <wi-icon height="23px" width="23px" icon="expand-more" class="rotate-270"></wi-icon>
            </div>
          </div>
          <div class="wi-profile-items">
            <div class="wi-flex wi-justify-between wi-align-center">
              <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Numero di telefono</ion-label>
              <p class="wi-color-verify wi-text-bold wi-text-xxs">Verificato</p>
            </div>
            <div class="wi-card-navigator wi-profile-items-phone">
              <p class="wi-text-xs wi-color-secondary wi-m-0">{{ profile.phone }}</p>
            </div>
          </div>
          <div class="wi-profile-items">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Email</ion-label>
            <div class="wi-card-navigator">
              <p class="wi-text-xs wi-color-secondary wi-m-0">{{ profile.email }}</p>
            </div>
          </div>
          <div class="wi-profile-items" v-if="!profile.company">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Veicoli</ion-label>
            <div class="wi-card-navigator" @click="$router.push('/add-vehicle')">
              <p class="wi-text-xs wi-color-secondary wi-m-0">Aggiorna Veicoli</p>
            </div>
          </div>
          <div class="wi-profile-items" v-if="profile.company">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Assegnazioni</ion-label>
            <div class="wi-card-navigator" @click="$router.push('/show-assignment')">
              <p class="wi-text-xs wi-color-secondary wi-m-0">Visualizza assegnazioni</p>
            </div>
          </div>
          <div class="wi-profile-items" v-if="!profile.company">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Area di lavoro</ion-label>
            <div class="wi-card-navigator" @click="$router.push('/select-region/' + false)">
              <p class="wi-text-xs wi-color-secondary wi-m-0">Aggiorna area di lavoro</p>
            </div>
          </div>
          <div class="wi-profile-items" v-if="!profile.company">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Dati Personali</ion-label>
            <div class="wi-card-navigator" @click="$router.push('/personal-data')">
              <p class="wi-text-xs wi-color-secondary wi-m-0">Aggiorna i tuoi dati</p>
            </div>
          </div>
          <div class="wi-profile-items">
            <ion-label class="wi-color-primary wi-text-bold wi-text-xs">Elimina account</ion-label>
            <div class="wi-card-navigator" expand="block" @click="isOpen = !isOpen">
              <p class="wi-text-xs wi-color-secondary wi-m-0 wi-w-100">Vai alla sezione per eliminare il tuo account</p>
            </div>
            <ion-alert
              :is-open="isOpen"
              header="Sei sicuro di voler eliminare il tuo account?"
              sub-header="Questa azione è irreversibile"
              message="Questa azione è irreversibile i tuo dati verranno eliminati per sempre"
              :buttons="alertButtons"
              @didDismiss="isOpen = !isOpen"
            ></ion-alert>
          </div>
       </div>
    </div>
  </main-page>
</template>

<script setup lang="ts">
import { IonLabel, toastController, IonAlert } from '@ionic/vue';
import useVuelidate from '@vuelidate/core';
import { useStore } from 'vuex';
import { reactive, ref, onMounted } from 'vue';
import { required } from '@vuelidate/validators';
import authEnums from '@/modules/auth/store/enums';
import { computed } from 'vue';
import { RootState } from '@/core/store';
import AuthClient from '@/modules/auth/services/auth-client';
import router from '@/router';
import storeDefs from '@/modules/auth/store/enums';

const store = useStore<RootState>();

const state = reactive({
  profile_pic: ""
});

const rules = {
  profile_pic: { required },
};

const isOpen = ref(false);
const v$ = useVuelidate(rules, state);

const alertButtons = [
  {
    text: 'Annulla',
    role: 'cancel',
  },
  {
    text: 'Conferma',
    role: 'confirm',
    handler: () => {
      deleteAccount();
    },
  },
];
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);

onMounted(async () => {
  const result: any = await AuthClient.checkUsertoken();
  // NOTA: prima era su status il controllo, ma ricevevo sempre un codice 200
  // malgrado l'autenticazione fosse fallita, in tal caso ho fatto un controllo
  // sulla proprietà success che indica se tale richiesta è andata a buon fine o meno
  if(!!result && !result?.data?.success) throw new Error("Autenticazione fallita");

  const authUser = result?.data?.data;
  store.dispatch(storeDefs.namespaced.ACTIONS.SetProfile, { ...authUser?.user });
});

const deleteAccount = async () => {
  try {
    const result = await AuthClient.deleteAcoount();
    sessionStorage.clear();
    sessionStorage.clear();
    if (result.status === 200) {
      console.log('Account deleted');
      toastController.create({
        message: 'Account eliminato con successo',
        duration: 2000,
        color: 'success',
      }).then(toast => toast.present());
      router.push('/login');
    } else {
      toastController.create({
        message: 'Errore durante l\'eliminazione dell\'account',
        duration: 2000,
        color: 'danger',
      }).then(toast => toast.present());
    }
  } catch (error) {
    toastController.create({
      message: 'Errore durante l\'eliminazione dell\'account',
      duration: 2000,
      color: 'danger',
    }).then(toast => toast.present());
  }
};
</script>

<style lang="scss" scoped>
.wi-profile {
  &-items {
    margin-bottom: 16px;
    &-phone {
      min-height: 41px;
    }
  }
}

.wi-profile-photo{
  display: flex;;
  flex-direction: column;
  align-items: center;
  justify-content: center
}

.wi-photo{
  width: 100px;
  height: 100px;
  background: grey;
  border-radius: 1rem;
  margin-bottom: 1rem;
  background-size: cover;
}

.custom-input {
  display: none;
}

.custom-label::after {
  content: "Cambia un immagine";
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.custom-label:hover {
  text-decoration: none;
}

.upload-photo{
  width: 100%;
  height: 3vh;
  background-color: black;
  border-radius: 0 0 1rem 1rem ;
  opacity: 0.4;
}

.add-photo{
  color: black
}

</style>
