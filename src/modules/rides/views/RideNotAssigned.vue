<template>
    <main-page title="Prendi in carico una corsa" :full-screen="true">
        <div class="bg-card">
            <div class="card">
                <div class="wi-w-100 shadow-tab">
                    <div class="wi-flex  wi-justify-between wi-m-x-3">
                        <div class="active tab-items wi-text-bold">
                            <ion-label class="tab-card">Corse non assegnata</ion-label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <h5 class="wi-p-x-3 wi-m-y-2 wi-text-xs wi-text-normal">Elenco delle corse ancora non accettate</h5>
        <!-- Aggiungi ion-infinite-scroll -->
        <div class="bg-ride-list">

            <div class="bg-card wi-m-b-2" v-for="ride in allRide" :key="ride?._id">
                <section class="card" @click="router.push('/accept-ride/' + ride?._id)"
                    :class="{ 'ended': ended(ride.start_time ?? '', ride?.driver_route_line?.duration, ride?.route_line?.duration) }">
                    <div class="body-card wi-flex wi-justify-between wi-align-center">
                        <div class="wi-flex wi-flex-column">
                            <p class="wi-text-xs wi-color-primary wi-text-bold wi-m-b-0 wi-m-t-1">Data di inizio corsa</p>
                            <p class="wi-text-xs wi-color-primary wi-m-b-1 wi-m-t-0">{{ formatReceiverTimeDate(ride.start_time) }}</p>
                        </div>
                        <div class="wi-flex wi-flex-column">
                            <p class="wi-text-xs wi-color-primary wi-text-bold wi-text-right wi-m-b-0 wi-m-t-1">Orario inizio corsa</p>
                            <p class="wi-text-s wi-text-bold wi-color-primary wi-text-right wi-m-b-1 wi-m-t-0">{{ formatReceiverTime(ride.start_time) }}</p>
                        </div>
                    </div>
                    <div class="body-card wi-flex wi-justify-between  wi-p-y-1">
                        <div class="wi-flex wi-align-e">
                            <div class="image"
                                :style="`background-image: url('${profilePickBaseURL}${ride.customer?.profile_pic}');`">
                            </div>
                            <div class="wi-flex wi-justify-e wi-flex-column">
                                <p v-if="ride?.customer" class="wi-m-0 wi-text-bold wi-text-xs wi-color-primary">{{ ride?.customer?.name }} {{ ride?.customer?.surname }}</p>
                            </div>
                        </div>
                        <div class="wi-flex wi-justify-e wi-flex-column wi-flex wi-align-e">
                            <p class="wi-text-xs wi-text-bold wi-m-b-1 wi-m-t-0">{{ ride?.amount }} &euro;</p>
                            <p v-if="ended(ride.start_time ?? '', ride?.driver_route_line?.duration, ride?.route_line?.duration)"
                                class="wi-m-0 wi-flex wi-align-center wi-text-xxs wi-text-bold wi-color-error"><ion-icon
                                    :icon="timer"></ion-icon>{{ timerLabel(ride.status ?? '') }}
                            </p>
                            <p class="wi-m-0 wi-text-xs wi-color-secondary">{{ ride.request_type }}</p>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="body-card wi-flex wi-p-y-2">
                        <div class="box">
                            <wi-icon icon="dropp_off_address" height="15px" width="15px"></wi-icon>
                            <ion-icon class="wi-color-secondary" :icon="ellipsisVertical"></ion-icon>
                            <wi-icon icon="marker_black" height="15px" width="15px"></wi-icon>
                        </div>
                        <div class="description">
                            <p class="wi-m-0 wi-text-xxs wi-color-secondary">{{ ride?.pickup_address?.address }}</p>
                            <p class="wi-m-0 wi-text-xxs wi-color-secondary">{{ ride?.dropoff_address?.address }}</p>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="body-card wi-flex wi-justify-between wi-align-center wi-status-box wi-p-y-1">
                        <p class="wi-text-xs wi-text-bold wi-m-0">Corsa non ancora assegnata</p>
                        <div class="wi-flex wi-flex-row">
                            <wi-icon class="wi-m-e-1 wi-m-0" :icon="ride.payments_methods?.card?.brand ?? 'cash'" height="auto" width="40px"></wi-icon>
                            <p v-if="ride.payments_methods?.card" class="wi-text-xs wi-m-0 wi-text-bold">**** **** **** {{ ride.payments_methods?.card.last4 }} </p>
                            <p v-else class="wi-text-bold wi-m-0">Cash</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
        <ion-infinite-scroll @ionInfinite="loadNextPage" :disabled="isInfiniteScrollDisabled">
            <ion-infinite-scroll-content loadingText="Caricamento..." loadingSpinner="bubbles" />
        </ion-infinite-scroll>
    </main-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import moment from 'moment';
import { IonIcon, toastController, IonInfiniteScroll, IonInfiniteScrollContent, InfiniteScrollCustomEvent } from '@ionic/vue';
import { useStore } from 'vuex';
import { alertCircleOutline, timer, hourglass } from 'ionicons/icons';
import { ellipsisVertical } from 'ionicons/icons';
import { RootState } from '@/core/store';
import RideClient from '../services/rides-client';
import { getEnvData } from '@/core/helpers';
import { useRouter } from 'vue-router';
import { CurrentRide } from '..';
import authEnums from '@/modules/auth/store/enums';

const store = useStore<RootState>();
const router = useRouter();
const allRide = ref<CurrentRide[]>([]);
const profilePickBaseURL = computed(() => getEnvData('VUE_APP_API_PHOTO'));
const currentPage = ref(1);
const isInfiniteScrollDisabled = ref(false);
const end_time = (start_time: string, driver_duration: number, duration: number) => moment(start_time).add(driver_duration + duration, 'minutes').format();
const ended = (start_time: string, driver_duration: number, duration: number) => moment(end_time(start_time, driver_duration, duration)).isBefore(moment(), 'day');
const loadNextPage = async (ev: InfiniteScrollCustomEvent) => {
    console.log('next page')
    currentPage.value += 1
    await fetchAllRequestRide();
    setTimeout(() => ev.target.complete(), 500);
};

const formatReceiverTime = (createdAt: string) => {
    const now = moment();
    const createdAtMoment = moment(createdAt).tz('Europe/Rome');
    return createdAtMoment.tz('Europe/Rome').format('HH:mm');
};

const formatReceiverTimeDate = (createdAt: string) => {
    const createdAtMoment = moment(createdAt).tz('Europe/Rome');
    return createdAtMoment.tz('Europe/Rome').format('DD-MM-YYYY');
};

const activeTab = ref('NOT ASSIGNED');

onMounted(async () => {
    await fetchAllRequestRide();
})


const fetchAllRequestRide = async () => {
    try {
        const response = await RideClient.getAcceptanceRide(false);
        if (!response?.data.success) {
            const toast = await toastController
                .create({
                    message: response.data.data,
                    duration: 3000,
                    icon: alertCircleOutline,
                    position: 'top',
                    color: 'danger'
                });
            return toast.present();
        } else {
            if (response.data.data.length > 0) {
                allRide.value = response.data.data;
            }
        }
    } catch (e: any) {
        if (e.response && e.response.data.message === 'USER.ERROR' && !e.response.data.errorMessage) {
            const toast = await toastController
                .create({
                    message: e.response.data.data.terms.equals,
                    duration: 3000,
                    icon: alertCircleOutline,
                    position: 'top',
                    color: 'danger'
                });
            toast.present();
        }
    }
};


const timerLabel = (statusLabel: string) => {
    switch (statusLabel) {
        case 'NOT ASSIGNED':
            return 'SCADUTA';
        case 'STARTED':
            return 'IN RITARDO';
        case 'ASSIGNED':
            return 'IN RITARDO';
        default:
            return '';
    }
};

</script>

<style lang="scss" scoped>
.ended {
    border-bottom: 2px solid red !important;
}

.bg-ride-list {
    --background: rgb(237, 237, 237);
}

.wi-tutorial {
    justify-content: flex-start;
}

ion-icon {
    --background: rgb(237, 237, 237);
    font-size: 24px
}

.tab-items {
    padding: 15px 0;
    display: flex;
    justify-content: center;

    &.active {
        color: #FBE343;
        border-bottom: solid 1px #FBE343;
    }
}

.tab-card {
    text-align: center;
    width: 164px;
    font-size: 13px;
}


.shadow-tab {
    overflow: auto;

    &::-webkit-scrollbar {
        display: none;
    }
}

.bg-card {
    background-color: white;
    width: 100%;
    font-family: 'Lato';
}

.body-card {
    width: 85%;
    margin: auto;
}

.card {
    border: solid 1px #DFDFDF;
    width: 100%;
}

.valuta {
    text-align: end;
}

.image {
    width: 52px;
    height: 52px;
    background-color: grey;
    margin-right: .5rem;
    border-radius: 12px;
    background-size: cover;
}

.box {
    width: 54px;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #FBE343;
    /* margin-left: 1rem; */
    justify-content: space-between;
    gap: 3px;

    ion-icon {
        padding-bottom: .2rem;
    }
}

.description {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.tab-not-assigned {
    color: grey;
}

.tab-started {
    color: green;
}

.tab-cancelled {
    color: red;
}
</style>