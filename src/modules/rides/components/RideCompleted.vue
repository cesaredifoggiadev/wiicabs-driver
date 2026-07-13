<template>
    <div class="modal-layer">
        <div class="modal-layer-items">
            <p class="wi-m-0 modal-title wi-text-xs wi-text-bold wi-color-primary">Arrivati a destinazione</p>
            <div class="wi-flex  wi-justify-between wi-align-center modal-header">
                <div class="image" :style="`background-image: url('${ profilePickBaseURL }${ currentRide?.customer?.profile_pic ?? '' }');`"></div>
                <div class="modal-price">
                    <p class="wi-m-0 wi-text-xs primary">Tariffa corsa</p>
                    <p class="price wi-m-0 ">{{ currentRide?.amount }} €</p>
                    <div class="wi-flex wi-m-b-1 wi-align-center">
                        <p class="payment wi-m-0">Pagamento: </p>
                        <wi-icon class="wi-m-s-1" :icon="currentRide?.payments_methods?.card?.brand ?? 'cash'" height="25px" width="40px"></wi-icon>
                    </div>
                </div>
            </div>
            <div class="modal-body">
                <div class="wi-flex wi-justify-between wi-align-center">
                    <p class="wi-m-0 wi-text-xxs wi-color-secondary">Corsa info</p>
                    <p class="wi-m-0 wi-text-xxs payment wi-color-secondary"><strong class="wi-color-primary">{{ currentRide?.driver_route_line?.distance.toFixed(2) }} km </strong>({{ Math.floor(currentRide?.driver_route_line?.duration / 60) }} min)</p>
                </div>
                <div class="wi-flex wi-p-y-1">
                    <div class="box">
                        <ion-icon  :icon="radioButtonOnOutline"></ion-icon>
                        <ion-icon  class="wi-color-secondary" :icon="ellipsisVertical"></ion-icon>
                        <ion-icon  :icon="locationOutline"></ion-icon>
                    </div>
                    <div class="description-drivemode">
                        <p class="wi-m-0 wi-text-xxs wi-color-secondary">{{currentRide?.pickup_address?.address}}</p>
                        <p class="wi-m-0 wi-text-xxs wi-color-secondary">{{currentRide?.dropoff_address?.address}}</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <p class="wi-m-0 modal-title wi-text-xxs wi-text-center wi-text-bold wi-color-primary">Grazie per aver usato wiicabs</p>
                <p class="wi-m-0 modal-title wi-text-xxs wi-text-center wi-text-normal wi-color-primary">Potrai accettare un altra corsa non appena ce ne sarà bisogno.</p>
                <ion-button class="wi-w-100 wi-text-s wi-text-bold wi-font-lato" @click="toggleOnline">Torna online</ion-button>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { defineProps, defineEmits, computed } from 'vue';
import { radioButtonOnOutline, ellipsisVertical, locationOutline, alertCircleOutline, informationCircle } from 'ionicons/icons';
import { IonButton, toastController } from '@ionic/vue';
import authEnums from '@/modules/auth/store/enums';
import { getEnvData } from '@/core/helpers';
import { useRouter } from 'vue-router';
import DriverClient from '@/modules/profile/services/driver-client';
import { useStore } from 'vuex';

const profilePickBaseURL = computed(() => getEnvData('VUE_APP_API_PHOTO'));
const router = useRouter();
const store = useStore();
const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
const emits = defineEmits(['modal:close']);
const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  currentRide: {
    type: Object,
    default: null
  }
});

const toggleOnline = async () => {
    try {
        if(!profile.value.online) {
            const response = await DriverClient.toggleUserOnline();
            if(response.data.success) {
                const toast = await toastController
                .create({
                    message: 'Ora sei online!',
                    duration: 3000,
                    icon: informationCircle,
                    position: 'top',
                });
                toast.present();
            }
        }
    } catch(error) {
        const toast = await toastController
        .create({
            message: 'Non siamo riusciti a passare il tuo stato ad online',
            duration: 3000,
            icon: alertCircleOutline,
            color: 'danger',
            position: 'top',
        });
        toast.present();
    } finally {
        // TODO: Aggiungere azione finale
        emits('modal:close');
    }
}

</script>

<style lang="scss" scoped>

.modal-header {
    margin-bottom: 15px;
}

.modal-body {
    padding: 0 0 10px 0;
}

.modal-footer {
    margin-top: 20px;
    .star-review {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 4px;
        margin-bottom: 13px;
    }
}
.payment {
    font-size: 10px;
    color: #8D8D8D;
    font-weight: 400;
    font-family: 'Lato Regular', sans-serif;
    strong {
        color: #121212;
        font-weight: 600;
        font-family: 'Lato Black', sans-serif;
    }
}

.modal-layer {
    position: fixed;
    background-color: rgba(0, 0, 0, 0.539);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 100000000000;
    height: 100vh;
    width: 100%;
    top: 0;
    left: 0;
    &-items {
        background-image: url('@/assets/wicon/modale.wc.svg');
        height: 387px;
        width: 252px;
        padding: 10px 20px;
        .modal-title {
            margin: 10px 0;
        }
        .image {
            width: 69px;
            height: 69px;
            background-color: grey;
            margin-right: .5rem;
            border-radius: 12px;
            background-size: cover;
        }
        .modal-price {
            display: flex;
            flex-direction: column;
            align-content: flex-end;
            gap: 3px;
            text-align: right;
            .primary {
                font-size: 13px;
                color: #8D8D8D;
                font-weight: 400;
                font-family: 'Lato Regular', sans-serif;
                margin: 0px;
            }
            .price {
                font-size: 20px;
                color: #121212;
                font-weight: 600;
                font-family: 'Lato Black', sans-serif;
            }
        }
    }
}
.box {
  margin-right: 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  color: #FBE343;
}

.description-drivemode {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
}
</style>