<template>
    <main-page title="Modifica Dati Personali">
        <div class="wi-tutorial-content">
            <p class="wi-text-xs wi-m-b-2 wi-color-primary">Inserisci i tuoi dati per i payout.</p>
            <div class="wi-flex wi-flex-column wi-justify-between">
                <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Iban</ion-label>
                <ion-input :class="{ 'wi-input-error wi-m-b-1': v$.iban.$error, 'wi-m-b-2': !v$.iban.$error }"
                    class="wi-input" type="text" placeholder="Inserisci il tuo IBAN"
                    v-model="v$.iban.$model"></ion-input>
                <div class="input-errors wi-m-b-1" v-for="error of v$.iban.$errors" :key="error.$uid">
                    <div class="wi-text-xs">{{ error.$message }}</div>
                </div>
            </div>
            <p class="wi-text-xs wi-m-b-2 wi-color-primary">Carica documenti del tuo veicolo e la tua patente.</p>
            <div class="wi-tutorial-content">
                <div class="wi-flex wi-flex-column wi-justify-between">
                    <input type="file" class="wi-none" ref="idcard" accept=".pdf,.jpg,.jpeg"
                        @change="setDocument($event, 'idcard')" />
                    <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Carica documento di riconoscimento</ion-label>
                    <div class="wi-input-document wi-m-b-1" @click="uploadDocument('idcard')"
                        :class="{ 'wi-input-document-success': v$.idcard.$model.length > 0 }">
                        <wi-icon class="wi-m-e-1" icon="upload"></wi-icon>
                        <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica il documento di
                            riconoscimento</p>
                    </div>
                    <input type="file" class="wi-none" ref="kb" accept=".pdf,.jpg,.jpeg"
                        @change="setDocument($event, 'kb')" />
                    <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Carica kb</ion-label>
                    <div class="wi-input-document wi-m-b-1" @click="uploadDocument('kb')"
                        :class="{ 'wi-input-document-success': v$.kb.$model.length > 0 }">
                        <wi-icon class="wi-m-e-1" icon="upload"></wi-icon>
                        <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica il kb</p>
                    </div>
                    <ion-button :disabled="v$.$invalid" @click="save" class="wi-m-t-2" expand="block">Salva</ion-button>
                </div>
            </div>
        </div>
    </main-page>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { IonButton, IonInput, toastController } from '@ionic/vue';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import router from '@/router';
import { required } from '@vuelidate/validators';
import useVuelidate from '@vuelidate/core';
import DriverClient from '../services/driver-client';
import { alertCircleOutline } from 'ionicons/icons';

const store = useStore();
const idcard = ref(null);
const kb = ref(null)
const idCardName = ref('');
const kbName = ref('');
const state = reactive({
    iban: store.getters[authEnums.namespaced.GETTERS.GetAuthUser]?.userDriver?.iban ?? '',
    kb: store.getters[authEnums.namespaced.GETTERS.GetAuthUser]?.userDriver?.kb ?? '',
    idcard: store.getters[authEnums.namespaced.GETTERS.GetAuthUser]?.userDriver?.idcard ?? '',
});

const rules = {
    iban: { required },
    idcard: { required },
    kb: { required },
};

const v$ = useVuelidate(rules, state);


const checkDocument = computed(() => !v$.value.idcard.$invalid && !v$.value.kb.$invalid );

const uploadDocument = (documentType: 'idcard' | 'kb') => {
  let inputRef; 
  if(documentType === 'kb') {
    inputRef = kb;
  } else if(documentType === 'idcard') {
    inputRef = idcard
  }
  inputRef?.value?.click();
};

const setDocument = (event: any, documentType: 'idcard' | 'kb') => {
  const fileInput = event?.target as HTMLInputElement;
  const file = fileInput?.files[0];
  // Verifica se è stato selezionato un file
  if (file) {
    const allowedExtensions = ['.pdf', '.png', '.jpeg', '.jpg'];

    // Verifica l'estensione del file
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (allowedExtensions.includes(fileExtension)) {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          if (documentType === 'idcard') {
            state.idcard = base64String ?? '';
            idCardName.value = file.name;
          } 
          if(documentType === 'kb') {
            state.kb = base64String ?? '';
            kbName.value = file.name;
          }
        }
        // Ora puoi fare qualsiasi altra operazione necessaria
      };

      reader.readAsDataURL(file);
    } else {
      if (documentType === 'idcard') {
        v$.value.idcard.$error = true;
        v$.value.idcard.$touch();
        v$.value.idcard.$errors.push({
          $uid: 'file-type-error', $message: 'Formato del file non consentito. Sono ammessi solo file PDF, PNG, JPEG e JPG.',
          $propertyPath: '',
          $property: '',
          $validator: '',
          $params: {},
          $pending: false,
          $response: undefined
        });
      } else if (documentType === 'kb') {
         // File con estensione non consentita, invalida il campo e mostra un messaggio di errore
        v$.value.kb.$error = true;
        v$.value.kb.$touch();
        v$.value.kb.$errors.push({
          $uid: 'file-type-error', $message: 'Formato del file non consentito. Sono ammessi solo file PDF, PNG, JPEG e JPG.',
          $propertyPath: '',
          $property: '',
          $validator: '',
          $params: {},
          $pending: false,
          $response: undefined
        });
      }
      // File con estensione non consentita, invalida il campo e mostra un messaggio di errore
    }
  }
};

const save = async () => {
    try {
        const response = await DriverClient.updateDriverIban(state.iban);
        if (checkDocument.value) {
            await DriverClient.updateDriverDocument({
                documents: {
                    kb: state.kb,
                    kb_name: kbName.value,
                    idcard: state.idcard,
                    idcard_name: idCardName.value,
                }
            });
        }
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
            if (!response.data.success) {
                const toast = await toastController
                    .create({
                        message: "Iban non è stato caricato correttamente.",
                        duration: 3000,
                        icon: alertCircleOutline,
                        position: 'bottom',
                    });
                toast.present();
            } else {
                router.push('/profile')
            }
        }
    } catch (e: any) {
        if (e.response && e.response.data.message === 'USER.ERROR' && !e.response.data.errorMessage) {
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

<style lang="scss" scoped>
.wi-input {
    margin-top: 5px;
}
</style>