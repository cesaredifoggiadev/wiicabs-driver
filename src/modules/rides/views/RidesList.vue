<template>
  <main-page title="Le mie corse" :full-screen="true">
    <ion-refresher slot="fixed" :pull-factor="0.5" :pull-min="100" :pull-max="200" @ionRefresh="handleRefresh($event)">
    </ion-refresher>
    <p class="wi-m-y-1 wi-m-x-2">Trascina verso il basso per aggiornare.</p>
    <div class="bg-card">
      <div class="card">
        <div class="wi-w-100 shadow-tab">
          <div class="wi-flex  wi-justify-between">
            <div :class="{ 'active': activeTab === 'ASSIGNED'}" class="tab-items wi-text-bold" @click="activeTab = 'ASSIGNED'">
              <ion-label class="tab-card">Assegnata</ion-label>
            </div>
            <div :class="{ 'active': activeTab === 'STARTED'}" class="tab-items wi-text-bold" @click="activeTab = 'STARTED'">
              <ion-label class="tab-card">Iniziata</ion-label>
            </div>
            <div :class="{ 'active': activeTab === 'COMPLETED'}" class="tab-items wi-text-bold" @click="activeTab = 'COMPLETED'">
              <ion-label class="tab-card">Completata</ion-label>
            </div>
            <div :class="{ 'active': activeTab === 'CANCELLED'}" class="tab-items wi-text-bold" @click="activeTab = 'CANCELLED'">
              <ion-label class="tab-card">Annullate</ion-label>
            </div>
          </div>
        </div>
      </div>
    </div>
    <h5 class="wi-p-x-3 wi-m-y-2 wi-text-xs wi-text-normal">Elenco delle corse prenotate</h5>
    <div class="bg-ride-list">
      <div class="bg-card wi-m-b-2" v-for="ride in allRide" :key="ride">
          <section class="card" @click="router.push('/ride-status/' + ride._id)" :class="{ 'ended': ended(ride.start_time ?? '', ride?.driver_route_line?.duration, ride?.route_line?.duration) }">
            <div class="body-card wi-flex wi-justify-between wi-align-center">
                <div class="wi-flex wi-flex-column">
                    <p class="wi-text-xs wi-color-primary wi-text-bold wi-m-b-1 wi-m-t-1">Data e ora di partenza</p>
                    <p class="wi-text-xs wi-color-primary wi-m-b-1 wi-m-t-0">{{ moment(ride.start_time ?? '').format('DD-MM-YYYY HH:mm') }}</p>
                </div>
                <div class="wi-flex wi-flex-column">
                    <p class="wi-text-xs wi-color-primary wi-text-bold wi-m-b-1 wi-text-right wi-m-b-1 wi-m-t-1">Data e ora di arrivo</p>
                    <p class="wi-text-s wi-text-bold wi-color-primary wi-text-right wi-m-b-1 wi-m-t-0">{{ formatReceiverTime(end_time(ride.start_time ?? '', ride?.driver_route_line?.duration, ride?.route_line?.duration)) }}</p>
                </div>
            </div>
            <div class="body-card wi-flex wi-justify-between  wi-p-y-1">
              <div class="wi-flex wi-align-center">
                <div class="image" :style="`background-image: url('${profilePickBaseURL}${ride.customer?.profile_pic}');`"></div>
                  <div class="wi-flex wi-justify-e wi-align-between wi-flex-column">
                    <p v-if="ride?.customer" class="wi-m-0 wi-text-bold wi-text-l wi-m-b-1 wi-color-primary">{{ ride?.customer?.name }} {{ ride?.customer?.surname }}</p>
                    <p class="wi-m-0 wi-text-xs wi-color-primary">{{ convertSeconds(parseInt(ride?.route_line?.duration + ride.route_line?.duration)) }} ({{  parseInt(ride?.route_line?.distance) }}km)</p>
                  </div>
              </div>
              <div class="wi-flex wi-justify-e wi-flex-column wi-flex wi-align-e">
                <p class="wi-text-l wi-text-bold wi-m-b-1 wi-m-t-0">{{ride?.amount}} &euro;</p>
                <p v-if="ended(ride.start_time ?? '', ride?.driver_route_line?.duration, ride?.route_line?.duration)" class="wi-m-0 wi-flex wi-align-center wi-text-xxs wi-text-bold wi-color-error"><ion-icon :icon="timerIcon(ride.status ?? '')" ></ion-icon>{{ timerLabel(ride.status ?? '') }}</p>
                <p class="wi-m-0 wi-text-xs wi-color-secondary">{{ ride.request_type }}</p>
              </div>
            </div>
          </section>
  
          <section class="card">
              <div class="body-card wi-flex wi-p-y-2">
                  <div class="box">
                      <wi-icon  icon="dropp_off_address" height="15px" width="15px"></wi-icon>
                      <ion-icon  class="wi-color-secondary" :icon="ellipsisVertical"></ion-icon>
                      <wi-icon  icon="marker_black" height="15px" width="15px"></wi-icon>
                  </div>
                  <div class="description">
                      <p class="wi-m-0 wi-text-xxs wi-color-secondary">{{ride?.pickup_address?.address}}</p>
                      <p class="wi-m-0 wi-text-xxs wi-color-secondary">{{ride?.dropoff_address?.address}}</p>
                  </div>
              </div>
          </section>
  
          <section class="card">
              <div class="body-card wi-flex wi-justify-between wi-align-center wi-status-box wi-p-y-1">
                  <p class="wi-text-xs wi-text-bold wi-m-0" :class="[statusClass, 'status-card']">{{ statusLabel(ride.status ?? '')}}</p>
                  <div class="wi-flex wi-flex-row">
                    <wi-icon class="wi-m-e-1 wi-m-0" :icon="ride.payments_methods?.card?.brand ?? 'cash'" height="auto" width="40px"></wi-icon>
                    <p v-if="ride.payments_methods?.card" class="wi-text-xs wi-m-0 wi-text-bold">Card: **** **** **** {{ ride.payments_methods?.card.last4 }} </p>
                    <p v-else class="wi-text-bold wi-m-0">Contanti</p>
                  </div>
              </div>
          </section>
      </div>
    </div>
    <ion-infinite-scroll @ionInfinite="loadNextPage" :disabled="isInfiniteScrollDisabled">
      <ion-infinite-scroll-content loadingSpinner="bubbles" />
    </ion-infinite-scroll>
  </main-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import moment from 'moment';
import { IonRefresher, IonRefresherContent, IonContent, IonIcon, toastController, IonInfiniteScroll, IonInfiniteScrollContent, InfiniteScrollCustomEvent } from '@ionic/vue';
import { useStore } from 'vuex';
import { alertCircleOutline, hourglass } from 'ionicons/icons';
import { chevronDownCircleOutline, ellipsisVertical, locationOutline } from 'ionicons/icons';
import { RootState } from '@/core/store';
import RideClient from '../services/rides-client';
import { getEnvData } from '@/core/helpers';
import { useRouter } from 'vue-router';
import { CurrentRide } from '..';


const store = useStore<RootState>();
const router = useRouter();
const allRide = ref<CurrentRide[]>([]);
const profilePickBaseURL = computed(() => getEnvData('VUE_APP_API_PHOTO'));
const currentPage = ref(1);
const isInfiniteScrollDisabled = ref(false);
const end_time = (start_time: string, driver_duration: number, duration: number) => moment(start_time).add(driver_duration + duration, 'seconds').format('YYYY-MM-DD HH:mm');
const ended = (start_time: string, driver_duration: number, duration: number) => moment(end_time(start_time, driver_duration, duration)).isBefore(moment(), 'day');
const loadNextPage = async (ev: InfiniteScrollCustomEvent) => {
  try {
    currentPage.value += 1 
    await fetchAllRide(activeTab.value, currentPage.value);
    setTimeout(() => ev.target.complete(), 500);
  } catch(e) {
    console.log(e)
  }
};

const convertSeconds = (seconds: number) => {
  let minutes = Math.floor(seconds / 60);
  seconds %= 60;
  let hours = Math.floor(minutes / 60);
  minutes %= 60;
  let days = Math.floor(hours / 24);
  hours %= 24;
  let years = Math.floor(days / 365.25);
  days %= 365.25;
  let months = Math.floor(days / 30);
  days %= 30;

  let result = [];
  if (years > 0) result.push(`${years} anni`);
  if (months > 0) result.push(`${months} mesi`);
  if (days > 0) result.push(`${days} giorni`);
  if (hours > 0) result.push(`${hours} ore`);
  if (minutes > 0) result.push(`${minutes} minuti`);
  if (seconds > 0) result.push(`${seconds} secondi`);

  return result.join(', ');
}

const formatReceiverTime = (createdAt: string) => {
  const now = moment();
  const createdAtMoment = moment(createdAt, 'YYYY-MM-DD HH:mm:ss').tz('Europe/Rome'); 
  
  if (createdAtMoment.isSame(now, 'day')) {
    return createdAtMoment.format('HH:mm'); 
  } else {
    return createdAtMoment.format('DD-MM-YYYY HH:mm'); 
  }
};

const activeTab = ref('ASSIGNED');

onMounted(async () => {
  await fetchAllRide(activeTab.value, currentPage.value);
}) 

const fetchAllRide = async (activeTab: string, page?: number) => {
  try {
    const response = await RideClient.allRide(activeTab, page ?? 1);
    if (response?.data.errorMessage) {
      const toast = await toastController
        .create({
          message: response.data.errorMessage,
          duration: 2000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      return toast.present();
    } else {
      if(!response.data.success) {
        const toast = await toastController
          .create({
            message: 'Nessun altra corsa da caricare!',
            duration: 2000,
            icon: alertCircleOutline,
            position: 'bottom',
          });
        toast.present();
      } else {
        if(page !== 1) {
          allRide.value = allRide.value.concat(response.data.data);
        } else {
          allRide.value = response.data.data;
        }
      }
    }
  } catch(e: any) {
    if(e.response && e.response.data.message === 'USER.ERROR' && ! e.response.data.errorMessage) {
      const toast = await toastController
        .create({
          message: e.response.data.data.terms.equals,
          duration: 2000,
          icon: alertCircleOutline,
          position: 'top',
          color: 'danger'
        });
      toast.present();
    }
  }
};

const handleRefresh = async (event: CustomEvent) => {
  try {
    await fetchAllRide(activeTab.value, currentPage.value);
  } catch(e) {
    console.log(e)
  } finally {
    event?.target?.complete();
  }
};

watch(activeTab, async (newValue) => {
  currentPage.value = 1;
  allRide.value = [];
  await fetchAllRide(newValue, currentPage.value);
})

const statusClass = computed(() => {
  switch (activeTab.value) {
    case 'STARTED':
      return 'tab-started';
    case 'CANCELLED':
      return 'tab-cancelled';
    case 'ASSIGNED':
      return 'tab-assigned';
    case 'COMPLETED':
      return 'tab-completed';
    default:
      return ''; 
  }
});

const statusLabel = (statusLabel: string) => {
  switch (statusLabel) {
    case 'STARTED':
      return 'Iniziata';
    case 'CANCELLED':
      return 'Cancellata';
    case 'ASSIGNED':
      return 'Assegnata';
    case 'COMPLETED':
      return 'Completata';
    default:
      return ''; 
  }
};
const timerIcon = (statusLabel: string) => {
  switch (statusLabel) {
    case 'STARTED':
      return hourglass;
    case 'ASSIGNED':
      return hourglass;
    default:
      return ''; 
  }
};

const timerLabel = (statusLabel: string) => {
  switch (statusLabel) {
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
  overflow: scroll;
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
  width: 33%;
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
.body-card{
  width: 85%;
  margin: auto;
}
.card {
  border: solid 1px #DFDFDF;
  width: 100%;
}
.valuta{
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

.tab-not-assigned{
  color: grey; 
}

.tab-started{
  color: green; 
}

.tab-cancelled{
  color: red; 
}

</style>
