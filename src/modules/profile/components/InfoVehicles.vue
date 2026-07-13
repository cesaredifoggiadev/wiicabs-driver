<template>
  <div class="wi-tutorial-content">
    <div class="wi-flex wi-flex-column wi-font-lato wi-justify-between">
      <ion-label class="wi-m-b-1 wi-text-xs wi-font-lato wi-text-bold">Marca</ion-label>
      <wi-select @delete-search="searchBrand" @update-search="searchBrand" :initValue="v$.brand.$model" class="wi-m-b-1"
        :force-close="forceClose" autocomplete v-model="v$.brand.$model" :class="{ 'error-border': v$.brand.$error }">
        <div v-if="brands.length > 0">
          <p class="wi-text-s wi-font-lato wi-color-secondary wi-text-options wi-p-x-3" v-for="(el, key) in brands"
            :key="key" :class="{ 'success': el.brand === v$.brand.$model }" @click="selectBrand(el)">{{ el.brand }}</p>
        </div>
        <div v-else-if="brands.length === 0" class="wi-p-y-2 wi-p-x-2 wi-flex wi-flex-row wi-align-center">
          <ion-icon class="wi-text-l wi-text-bold wi-color-secondary" @click="createBrand(v$.brand.$model)"
            :icon="addOutline"></ion-icon>
          <a @click="createBrand(v$.brand.$model)"
            class="wi-text-xs wi-font-lato wi-text-bold wi-p-x-1 wi-color-secondary">Crea il brand <strong
              class="wi-color-primary">{{ v$.brand.$model }}</strong></a>
        </div>
      </wi-select>
      <div class="input-errors wi-m-b-1" v-for="error of v$.brand.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>

      <ion-label class="wi-m-b-1 wi-text-xs wi-font-lato wi-text-bold">Modello</ion-label>
      <wi-select @delete-search="searchModel" @update-search="searchModel" :initValue="v$.model.$model"
        :force-close="forceClose" class="wi-m-b-1" autocomplete v-model="v$.model.$model"
        :class="{ 'error-border': v$.model.$error }">
        <div v-if="models.length > 0">
          <p class="wi-text-s wi-color-secondary wi-text-options wi-p-x-3" v-for="(el, key) in models" :key="key"
            :class="{ 'success': el === v$.model.$model }" @click="selectModel(el)">{{ el }}</p>
        </div>
        <div v-else class="wi-p-y-2 wi-p-x-2 wi-flex wi-flex-row wi-align-center">
          <ion-icon class="wi-text-l wi-text-bold wi-color-secondary" @click="selectModel(v$.model.$model)"
            :icon="addOutline"></ion-icon>
          <a @click="selectModel(v$.model.$model)" class="wi-text-xs wi-text-bold wi-p-x-1 wi-color-secondary">Crea il
            Modello <strong class="wi-color-primary">{{ v$.model.$model }}</strong></a>
        </div>
      </wi-select>
      <div class="input-errors wi-m-b-1" v-for="error of v$.model.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>
      <!-- <p v-if="showCreateModelMessage" class="wi-text-xs wi-color-primary">
          Non sono stati trovati modelli, verrà creato il modello {{ model }}
        </p> -->

      <ion-label class="wi-m-b-1 wi-text-xs wi-font-lato wi-text-bold">Anno</ion-label>
      <div @click="openYearPicker = true" class="wi-input wi-m-b-1" :class="{ 'error-border': v$.year.$error }">
        <p v-if="!v$.year.$model" class="wi-m-s-1 wi-font-lato wi-opacity-5">Inserisci l'anno del veicolo</p>
        <p v-else class="wi-m-s-1">{{ new Date(v$.year.$model).getFullYear() }}</p>
      </div>
      <div class="input-errors wi-m-b-1" v-for="error of v$.year.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>
      <ion-modal :keep-contents-mounted="true" @didDismiss="openYearPicker = false" :isOpen="openYearPicker"
        :initial-breakpoint="0.5" :breakpoints="[0, 0.5]">
        <ion-content>
          <div class="wi-modal-date">
            <ion-datetime @ionChange="setYear" id="datetime" presentation="year"></ion-datetime>
          </div>
        </ion-content>
      </ion-modal>

      <ion-label class="wi-m-b-1 wi-text-xs wi-font-lato wi-text-bold">Posti</ion-label>
      <ion-input class="wi-input wi-m-b-1" type="number" placeholder="Inserisci il numero di posti"
        v-model="v$.seats.$model" :clear-input="true" :class="{ 'error-border': v$.seats.$error }">
      </ion-input>
      <div class="input-errors wi-m-b-1" v-for="error of v$.seats.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>

      <ion-label class="wi-m-b-1 wi-text-xs wi-font-lato wi-text-bold">Targa Veicolo</ion-label>
      <ion-input class="wi-input wi-m-b-1 wi-font-lato" type="text" placeholder="Inserisci la targa del tuo veicolo"
        v-model="v$.plate.$model" :clear-input="true" :class="{ 'error-border': v$.plate.$error }">
      </ion-input>
      <div class="input-errors wi-m-b-1" v-for="error of v$.plate.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>

      <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold wi-font-lato">Tipologia Veicolo</ion-label>
      <ion-select class="wi-input wi-m-b-1" placeholder="Seleziona la tipologia" v-model="v$.type.$model">
        <IonSelectOption value="ECONOMY">Economy</IonSelectOption>
        <IonSelectOption value="CONFORT">Confort</IonSelectOption>
        <IonSelectOption value="LUXURY">Luxury</IonSelectOption>
        <IonSelectOption value="VEN">Van</IonSelectOption>
      </ion-select>
      <div class="input-errors wi-m-b-1" v-for="error of v$.type.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>
      <input type="file" class="wi-none" ref="insurance" @change="changeInsurance" accept=".pdf,.jpg,.jpeg" />
      <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Assicurazione</ion-label>
      <div class="wi-input-document wi-m-b-1" @click="uploadDocument('insurance')"
        :class="{ 'wi-input-document-success': v$.vehicle_document.$model?.length > 0 }">
        <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica l'assicurazione qui</p>
      </div>
      <div class="input-errors wi-m-b-1" v-for="error of v$.vehicle_document.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>
      <input type="file" class="wi-none" ref="book" @change="chengeBook" accept=".pdf,.jpg,.jpeg" />
      <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Libretto veicolo</ion-label>
      <div class="wi-input-document wi-m-b-1" @click="uploadDocument('book')"
        :class="{ 'wi-input-document-success': v$.book_document.$model?.length > 0 }">
        <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica il libretto qui</p>
      </div>
      <div class="input-errors wi-m-b-1" v-for="error of v$.book_document.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>
      <input type="file" class="wi-none" ref="licenze" @change="changeLicenze" accept=".pdf,.jpg,.jpeg" />
      <ion-label class="wi-m-b-1 wi-text-xs wi-text-bold">Libretto veicolo</ion-label>
      <div class="wi-input-document wi-m-b-1" @click="uploadDocument('licenze')"
        :class="{ 'wi-input-document-success': v$.licenze_document.$model?.length > 0 }">
        <p class="wi-text-xs wi-text-bold wi-m-0 wi-color-secondary">Carica il libretto qui</p>
      </div>
      <div class="input-errors wi-m-b-1" v-for="error of v$.licenze_document.$errors" :key="error.$uid">
        <div class="wi-text-xs wi-font-lato">{{ error.$message }}</div>
      </div>
      <ion-button :disabled="v$.$invalid" @click="setVehicles">{{ !vehicle?._id ? 'Aggiungi' : 'Aggiorna' }}</ion-button>
      <div v-if="index > 0" class="wi-flex wi-align-center" @click="removeVehicle()">
        <ion-icon class="icon-arrow wi-text-bold wi-color-error" :icon="removeOutline"></ion-icon>
        <p class="wi-text-bold wi-color-error">Elimina veicolo</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonLabel, IonDatetime, IonModal, IonSelect, IonSelectOption, IonInput, IonContent, toastController, loadingController } from '@ionic/vue';
import profileEnums from '@/modules/profile/store/enums';
import useVuelidate from '@vuelidate/core';
import { onMounted, reactive, ref } from 'vue';
import { required, numeric } from '@vuelidate/validators';
import { useStore } from 'vuex'
import { RootState } from '@/core/store';
import { computed, defineProps, defineEmits, onUpdated, PropType } from 'vue';
import { watch } from 'vue';
import { addOutline, alertCircleOutline, removeOutline } from 'ionicons/icons';
import { Brand, Vehicle } from '../store/store';
import DriverClient from '../services/driver-client';

const store = useStore<RootState>();
const brands = computed(() => store.getters[profileEnums.namespaced.GETTERS.GetBrands]);
const models = computed(() => store.getters[profileEnums.namespaced.GETTERS.GetModels]);
const selected_brand = ref(false);
const openYearPicker = ref(false);
const forceClose = ref(false);
const book = ref();
const insurance = ref();
const licenze = ref();
const book_extension = ref();
const insurance_extension = ref();
const licenze_extension = ref();

const props = defineProps({
  index: {
    type: Number,
    default: 0
  },
  vehicles: {
    type: Array,
    default: null,
  },
  vehicle: {
    type: Object as PropType<Vehicle>,
    default: null,
  },
  modelValue: {
    type: String,
    default: null,
  }
});
const vehicle = ref(props.vehicle);

const emit = defineEmits<{
  updateParent: [],
  setValidation: [index: number, value: boolean],
}>();

// states
const state = reactive({
  brand: "",
  plate: "",
  model: "",
  seats: "",
  type: "",
  year: "",
  vehicle_document: "",
  book_document: "",
  licenze_document: ""
});

const rules = {
  brand: { required },
  plate: { required },
  model: { required },
  seats: { required, numeric },
  type: { required },
  year: { required },
  vehicle_document: { required },
  book_document: { required },
  licenze_document: { required }
};

onMounted(() => {
  state.brand = props.vehicle.make;
  state.model = props.vehicle.model;
  state.plate = props.vehicle.plate;
  state.seats = props.vehicle.seats.toString();
  state.type = props.vehicle.type;
  state.year = props.vehicle.year;
  state.vehicle_document = props.vehicle.vehicle_document;
  state.book_document = props.vehicle.book_document;
  state.licenze_document = props.vehicle.licenze_document;
});

watch(() => props.vehicle, (newVal) => {
  state.brand = props.vehicle.brand;
  state.model = props.vehicle.model;
  state.plate = props.vehicle.plate;
  state.seats = props.vehicle.seats.toString();
  state.type = props.vehicle.type;
  state.year = props.vehicle.year;
  state.vehicle_document = props.vehicle.vehicle_document;
  state.book_document = props.vehicle.book_document;
  state.licenze_document = props.vehicle.licenze_document;
});
const v$ = useVuelidate(rules, state);

const isValid = computed(() =>
  v$.value.brand.$invalid
  || v$.value.model.$invalid
  || v$.value.plate.$invalid
  || v$.value.seats.$invalid
  || v$.value.type.$invalid
  || v$.value.year.$invalid
  || v$.value.vehicle_document.$invalid
  || v$.value.book_document.$invalid
  || v$.value.licenze_document.$invalid
);

const getBrands = () => {
  // TODO: get brands from api directly
  store.dispatch(profileEnums.namespaced.ACTIONS.GetBrands);
};

const searchBrand = (value: string) => {
  const searchTerm = value.toLowerCase();
  // TODO: get brands from api directly
  store.dispatch(profileEnums.namespaced.ACTIONS.GetBrands, searchTerm);
  state.brand = value;
  selected_brand.value = true;
  forceClose.value = false;
  v$.value.brand.$touch();
};

const setYear = (event: InputEvent) => {
  state.year = event.detail.value;
  console.log(state.year);
  v$.value.year.$touch();
};

const searchModel = (value: string) => {
  store.dispatch(profileEnums.namespaced.ACTIONS.SearchModel, value);
  forceClose.value = false;
  state.model = value;
  v$.value.model.$touch();
};

const selectModel = (value: any) => {
  state.model = value;
  forceClose.value = true;
  v$.value.model.$touch();
};

const selectBrand = (value: Brand) => {
  store.dispatch(profileEnums.namespaced.ACTIONS.SetBrand, value);
  state.brand = value.brand;
  forceClose.value = true;
  v$.value.brand.$touch();
};

const createBrand = (value: string) => {
  store.dispatch(profileEnums.namespaced.ACTIONS.SetBrand, {
    brand: value,
    models: [],
  });
  state.brand = value;
  forceClose.value = true;
  v$.value.brand.$touch();
};

const chengeBook = (event: Event) => {
  const fileInput = event?.target as HTMLInputElement;
  const file = fileInput?.files[0];

  // Verifica se è stato selezionato un file
  if (file) {
    const allowedExtensions = ['.pdf', '.png', '.jpeg', '.jpg'];

    book_extension.value = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    // Verifica l'estensione del file
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (allowedExtensions.includes(fileExtension)) {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          state.book_document = base64String ?? '';
        }
        console.log("File in base64:", state.book_document);

        // Ora puoi fare qualsiasi altra operazione necessaria
      };

      reader.readAsDataURL(file);
    } else {
      // File con estensione non consentita, invalida il campo e mostra un messaggio di errore
      v$.value.book_document.$error = true;
      v$.value.book_document.$touch();
      v$.value.book_document.$errors.push({
        $uid: 'file-type-error', $message: 'Formato del file non consentito. Sono ammessi solo file PDF, PNG, JPEG e JPG.',
        $propertyPath: '',
        $property: '',
        $validator: '',
        $params: {},
        $pending: false,
        $response: undefined
      });
    }
  }
};

const changeInsurance = (event: Event) => {
  const fileInput = event?.target as HTMLInputElement;
  const file = fileInput?.files[0];

  // Verifica se è stato selezionato un file
  if (file) {
    const allowedExtensions = ['.pdf', '.png', '.jpeg', '.jpg'];

    insurance_extension.value = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    // Verifica l'estensione del file
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (allowedExtensions.includes(fileExtension)) {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          state.vehicle_document = base64String ?? '';
        }
        console.log("File in base64:", state.vehicle_document);

        // Ora puoi fare qualsiasi altra operazione necessaria
      };

      reader.readAsDataURL(file);
    } else {
      // File con estensione non consentita, invalida il campo e mostra un messaggio di errore
      v$.value.vehicle_document.$error = true;
      v$.value.vehicle_document.$touch();
      v$.value.vehicle_document.$errors.push({
        $uid: 'file-type-error', $message: 'Formato del file non consentito. Sono ammessi solo file PDF, PNG, JPEG e JPG.',
        $propertyPath: '',
        $property: '',
        $validator: '',
        $params: {},
        $pending: false,
        $response: undefined
      });
    }
  }
};

const changeLicenze = (event: Event) => {
  const fileInput = event?.target as HTMLInputElement;
  const file = fileInput?.files[0];

  // Verifica se è stato selezionato un file
  if (file) {
    const allowedExtensions = ['.pdf', '.png', '.jpeg', '.jpg'];

    // Verifica l'estensione del file
    licenze_extension.value = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (allowedExtensions.includes(fileExtension)) {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          state.licenze_document = base64String ?? '';
        }
        console.log("File in base64:", state.licenze_document);

        // Ora puoi fare qualsiasi altra operazione necessaria
      };

      reader.readAsDataURL(file);
    } else {
      // File con estensione non consentita, invalida il campo e mostra un messaggio di errore
      v$.value.licenze_document.$error = true;
      v$.value.licenze_document.$touch();
      v$.value.licenze_document.$errors.push({
        $uid: 'file-type-error', $message: 'Formato del file non consentito. Sono ammessi solo file PDF, PNG, JPEG e JPG.',
        $propertyPath: '',
        $property: '',
        $validator: '',
        $params: {},
        $pending: false,
        $response: undefined
      });
    }
  }
};

const uploadDocument = (document: string) => {
  if (document === 'book') {
    book.value.click();
  } else if (document === 'insurance') {
    insurance.value.click();
  } else if (document === 'licenze') {
    licenze.value.click();
  }
}

// TODO: Add error message for vehicle
const removeVehicle = async () => {
  try {
    emit('deleteVehicle', props.index);
    const response = await DriverClient.deleteAuthVehicle(vehicle.value?._id ?? '');
    console.log(response);
  } catch (error) {
    console.log(error);
  } finally {
    emit('updateParent');
  }
};


const setVehicles = async () => {
  try {
    const loading = await loadingController.create({
      spinner: 'crescent',
    });
    await loading.present();
    const vehicles_payload: string[] = [];
    const id = vehicle.value?._id;
    let result;
    const make = state.brand;
    const seats = parseInt(state.seats);
    delete state.brand;
    if (id == undefined) {
      result = await DriverClient.createVehicle({
        ...state,
        seats,
        make,
        book_document_name: 'book' + state.plate + book_extension.value,
        vehicle_document_name: 'vehicle' + state.plate + insurance_extension.value,
        licenze_document_name: 'licenze' + state.plate + licenze_extension.value
      });
    } else {
      result = await DriverClient.updateVehicle({
        ...state,
        seats,
        make,
        book_document_name: 'book' + state.plate + book_extension.value,
        vehicle_document_name: 'vehicle' + state.plate + insurance_extension.value,
        licenze_document_name: 'licenze' + state.plate + licenze_extension.value
      }, id);
    }
    if (result?.data?.success) {
      const toast = await toastController
        .create({
          message: 'Veicolo inserito con successo',
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'success'
        });
      toast.present();
    }
    vehicles_payload.push(result.data.data._id);
  } catch (e: any) {
    if (e.response.data.message === 'VEHICLE.ERROR' && !e.response.data.errorMessage) {
      const toast = await toastController
        .create({
          message: e,
          duration: 3000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
    }
  } finally {
    await loadingController.dismiss();
    emit('updateParent');
  }
};

onMounted(() => {
  getBrands();
  if (vehicle.value) {
    state.brand = vehicle.value.brand;
    v$.value.brand.$touch();
    state.model = vehicle.value.model;
    v$.value.model.$touch();
    state.plate = vehicle.value.plate;
    v$.value.plate.$touch();
    state.seats = vehicle.value.seats;
    v$.value.seats.$touch();
    state.year = vehicle.value.year;
    v$.value.year.$touch();
    state.book_document = vehicle.value.book_document;
    v$.value.book_document.$touch();
    state.vehicle_document = vehicle.value.vehicle_document;
    v$.value.vehicle_document.$touch();
  }
})

watch(isValid, (newVal: any) => { emit('setValidation', props.index, !newVal); });
</script>

<style lang="scss" scoped>
ion-content {
  --background: #f4f5f8;
}

.wi-modal-date {
  display: flex;
  align-items: center;
  justify-content: center;
}

.wi-text-options {
  border-bottom: 1px solid #969393;
  padding: 13px;
  margin: 0;

  &.success {
    border-bottom: none;
    background-color: #3d99702d;

  }
}

.error-border {
  border: 2px solid red;
}

.wi-color-info-vehicle {
  font-family: Lato, Regular;
}
</style>