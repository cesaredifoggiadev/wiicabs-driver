<template>
  <layout-tutorial
    title="Informazioni veicolo"
    :loading="loading" 
    full-width="false"
    :disabledAction="false"
    @event-tutorial="redirectToNextRoute">
    <div class="add-vehicle">
      <p class="wi-m-x-3 wi-text-bold wi-color-primary wi-font-lato">Inserisci le informazioni del tuo veicolo</p>
      <ion-accordion-group ref="accordionGroup" :disabled="false" :multiple="true">
        <div class="add-vehicle-item wi-p-x-3" v-for="(vehicle, index) in vehicles" :key="index">
          <ion-accordion :value="index.toString()"
            :class="{ 'error': !vehicle_validation[index], 'success': vehicle_validation[index] }" class="wi-m-y-2">
            <ion-item slot="header">
              <ion-label>Informazioni del veicolo {{ vehicle.plate }}</ion-label>
            </ion-item>
            <div slot="content" class="wi-flex wi-justify-center">
              <div class="wi-w-100">
                <info-vehicle :vehicles="vehicles" :vehicle="vehicle" :index="index"
                  @update-parent="updateVehicles" @set-validation="setValidation"></info-vehicle>
              </div>
            </div>
          </ion-accordion>
          <p v-if="!vehicle_validation[index]" class="wi-color-error wi-text-bold wi-text-xs">Veicolo non valido</p>
        </div>
      </ion-accordion-group>
      <div class="wi-flex wi-align-center wi-m-x-3">
        <ion-icon class="icon-arrow" @click="addVehicle" :icon="addOutline"></ion-icon>
        <p class="wi-text-bold wi-font-lato">Aggiungi veicolo</p>
      </div>
    </div>
  </layout-tutorial>
</template>

<script setup lang="ts">
import { RootState } from '@/core/store';
import router from '@/router';
import { IonAccordion, IonAccordionGroup, IonItem, IonLabel, toastController } from '@ionic/vue';
import { addOutline, removeOutline } from 'ionicons/icons';
import profileEnum from '@/modules/profile/store/enums';
import authEnums from '@/modules/auth/store/enums';
import { computed, onBeforeMount, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import { Vehicle } from '../store/store';
import { alertCircleOutline } from 'ionicons/icons';
import DriverClient from '@/modules/profile/services/driver-client'
import { useRouter } from 'vue-router';

const loading = ref(false);
const vehicle_validation = ref<boolean[]>([]);
const accordionGroup = ref(null);
const hasVehicle = ref(false);
const vehicles = ref<Vehicle[]>([]);
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
const store = useStore<RootState>();
const toggleAccordion = (index: string) => {
  if (!accordionGroup.value) {
    return;
  }
  const nativeEl = accordionGroup.value.$el;

  if (nativeEl.value === index) {
    nativeEl.value = undefined;
  } else {
    nativeEl.value = index;
  }
};

onMounted(() => {
  if (profile.value?.userDriver?.vehicles.length > 0) {
    vehicles.value = profile.value?.userDriver?.vehicles.map(vehicle => {
      const newVehicle = { ...vehicle, brand: vehicle.make };
      delete newVehicle.make;
      vehicle_validation.value.push(true);
      return newVehicle;
    });
    hasVehicle.value = true;
  }
});

const updateVehicles = async (vehicle: Vehicle, index: number) => {
  try {
    const response = await DriverClient.getAllVehicles();
    if(response.data.success) {
      vehicles.value = response.data.data.map((vehicle: any) => {
        const newVehicle = { ...vehicle, brand: vehicle.make };
        delete newVehicle.make;
        vehicle_validation.value.push(true);
        return newVehicle;
      });
    } else {
      throw new Error(response.data.message);
    }
  } catch (error) {
    console.log(error);
  }
};

const redirectToNextRoute = async () => {
  if(vehicles.value.length === 0) {
    const toast = await toastController.create({
      message: 'Devi inserire almeno un veicolo',
      duration: 3000,
      icon: alertCircleOutline,
      position: 'top',
      color: 'danger'
    });
    toast.present();
    return;
  }
  router.go(-1);
};

const addVehicle = () => {
  const index = vehicles.value.push({
    year: '',
    make: '',
    model: '',
    seats: "",
    type: '',
    plate: '',
    book_document: '',
    book_document_name: Math.random() + 'book',
    vehicle_document_name: Math.random() + 'vehicle',
    vehicle_document: '',
    licenze_document: '',
    licenze_document_name: Math.random() + 'licenze'
  });
  vehicle_validation.value.push(false);
  store.dispatch(profileEnum.namespaced.ACTIONS.SetVehicle, {
    year: '',
    make: '',
    model: '',
    seats: '',
    type: '',
    plate: '',
    vehicle_document: Math.random() + 'vehicle',
    book_document_name: Math.random() + 'book',
    vehicle_document_name: '',
    book_document: '',
    licenze_document: '',
    licenze_document_name: Math.random() + 'licenze'
  });
  toggleAccordion(index.toString())
};

const setValidation = (index: number, value: boolean) => {
  console.log(value);
  vehicle_validation.value[index] = value;
};

</script>

<style lang="scss" scoped>
ion-icon {
  font-size: 1.5rem;
}

.add-vehicle {
  height: 80vh;
  overflow-y: scroll;

  &-item {
    margin: 20px 0;
    width: 100%;
  }
}

ion-accordion {
  background: white;
  border: 1px solid #E9E9E9;
  box-shadow: none;
  border-radius: 3px;

  &.error {
    border: 2px solid #FA0034;
  }

  &.success {
    border: 2px solid #3D9970;
  }

  & ion-item[slot="header"] {
    --background: white;
  }

  & div[slot="content"] {
    padding: 1rem;
  }
}

.accordion-group {
  border-radius: 20px
}

ion-label {
  font-size: 14px !important;
  font-family: 'Lato', 'regular';
  color: #8D8D8D;
}

:deep(ion-accordion) {
  .ion-accordion-toggle-icon {
    color: #8D8D8D;
    font-size: 1.4rem
  }
}</style>
