<template>
  <layout-tutorial button="Avanti" title="Documenti Del Guidatore" :loading="loading" :disabledAction="!checkDocument"
    @event-tutorial="setUserDocument">
    <div class="wi-tutorial-content">
      <p class="wi-text-xs wi-m-b-2 wi-color-primary">Carica documenti del tuo veicolo e la tua patente.</p>
      <div class="wi-tutorial-content">
        <div class="wi-flex wi-flex-column wi-justify-between">
          <input type="file" class="wi-none" ref="idcard" accept=".pdf,.jpg,.jpeg"
            @change="setDocument($event, 'idcard')" />
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Carica documento di riconoscimento</ion-label>
          <div class="wi-input-document wi-m-b-1" @click="uploadDocument('idcard')"
            :class="{ 'wi-input-document-success': v$.idcard.$model.length > 0 }">
            <wi-icon class="wi-m-e-1" icon="upload"></wi-icon>
            <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica il documento di riconoscimento</p>
          </div>
          <input type="file" class="wi-none" ref="kb" accept=".pdf,.jpg,.jpeg" @change="setDocument($event, 'kb')" />
          <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Carica kb</ion-label>
          <div class="wi-input-document wi-m-b-1" @click="uploadDocument('kb')"
            :class="{ 'wi-input-document-success': v$.kb.$model.length > 0 }">
            <wi-icon class="wi-m-e-1" icon="upload"></wi-icon>
            <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica il kb</p>
          </div>
        </div>
      </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { IonLabel, toastController } from '@ionic/vue';
import useVuelidate from '@vuelidate/core';
import { required } from '@vuelidate/validators';
import { alertCircleOutline } from 'ionicons/icons';
import DriverClient from '../services/driver-client';
import router from '@/router';

const idcard = ref(null);
const kb = ref(null)
const idCardName = ref('');
const kbName = ref('');
const drivingLicenseName = ref('');
const loading = ref(false);
const state = reactive({
  kb: "",
  idcard: "",
});

const rules = {
  idcard: { required },
  kb: { required },
};

const v$ = useVuelidate(rules, state);

const checkDocument = computed(() => !v$.value.idcard.$invalid && !v$.value.kb.$invalid);

const uploadDocument = (documentType: 'idcard' | 'kb') => {
  let inputRef;
  if (documentType === 'kb') {
    inputRef = kb;
  }
  if (documentType === 'idcard') {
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
          if (documentType === 'kb') {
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
      }
      if (documentType === 'kb') {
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

const setUserDocument = async () => {
  try {
    loading.value = true;
    console.log('driver document')
    // TODO: Implement upload user documenta
    if (checkDocument.value) {
      const resposne = await DriverClient.updateDriverDocument({
        documents: {
          driving_license: state.driving_license,
          driving_license_name: drivingLicenseName.value,
          kb: state.kb,
          kb_name: kbName.value,
          idcard: state.idcard,
          idcard_name: idCardName.value,
        }
      });
      if (resposne.data.success) {
        router.replace('/home');
      }
    }
  } catch (e: any) {
    const toast = await toastController
      .create({
        message: e,
        duration: 3000,
        icon: alertCircleOutline,
        position: 'top',
        color: 'danger'
      });
    toast.present();
  } finally {
    loading.value = false;
  }
}

</script>
<style scoped>
.error-border {
  border: 2px solid red;
}
</style>
