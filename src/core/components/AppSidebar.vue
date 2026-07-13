<template>
  <ion-menu side="start" content-id="main-content"  type="overlay" class="my-custom-menu">
    <ion-header class="wi-menu-header">
      <div class="wi-menu-header-close" @click="closeMenu">
        <ion-icon :icon="closeOutline"></ion-icon>
      </div>
      <wi-profile-pic></wi-profile-pic>
      <p class="wi-color-white wi-m-0 wi-text">{{ profile?.name + " " + profile?.surname }}</p>
    </ion-header>
    <div class="wi-menu-content">
      <div class="wi-menu-content-items wi-m-y-2">
        <span class="icon-person_black wi-m-e-1 wi-text-xl" ></span>
        <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0" @click="navigateToProfile()">Il mio profilo</h1>
      </div>
      <a @click="$router.push('/rides')">
        <div class="wi-menu-content-items wi-m-y-2">
          <wi-icon class="wi-m-e-2" icon="car"></wi-icon>
          <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Le mie corse</h1>
        </div>
      </a>
      <a @click="$router.push('/request-rides')" v-if="!profile.company">
        <div class="wi-menu-content-items wi-m-y-2">
          <wi-icon class="wi-m-e-2" icon="revert-clock"></wi-icon>
          <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Corse non accettate</h1>
        </div>
      </a>
      <a @click="$router.push('/profits')" v-if="!profile.company">
        <div class="wi-menu-content-items wi-m-y-2">
          <wi-icon class="wi-m-e-2" icon="profits"></wi-icon>
          <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Profitti</h1>
        </div>
      </a>
      <a @click="$router.push('/payouts')" v-if="!profile.company">
        <div class="wi-menu-content-items wi-m-y-2">
          <wi-icon class="wi-m-e-2" icon="wallet"></wi-icon>
          <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Payout</h1>
        </div>
      </a>
      <a @click="$router.push('/chat')">
        <div class="wi-menu-content-items wi-m-y-2">
          <wi-icon class="wi-m-e-2" icon="chat"></wi-icon>
          <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Chat</h1>
        </div>
      </a>
      <a @click="$router.push('/all-notification')">
        <div class="wi-menu-content-items wi-m-y-2">
          <wi-icon class="wi-m-e-2" icon="notification"></wi-icon>
          <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Notifiche</h1>
        </div>
      </a>
      <div class="wi-menu-content-items wi-m-y-2" @click="navigateToTerms">
        <wi-icon class="wi-m-e-2" icon="info"></wi-icon>
        <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0">Note legali</h1>
      </div>
      <div class="wi-menu-content-items wi-m-y-2" @click="logout">
        <wi-icon style="margin-left: 4px;" class="wi-m-e-2" icon="door"></wi-icon>
        <h1 class="wi-text-m wi-text-bold wi-color-primary wi-m-b-0 wi-m-0" @click="logout">Esci</h1>
      </div>
    </div>
  </ion-menu>
</template>

<script setup lang="ts">
import { menuController, IonMenu, IonIcon, IonHeader } from '@ionic/vue';
import { onUnmounted } from 'vue';
import { closeOutline } from 'ionicons/icons';
import { computed } from 'vue';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import AuthClient from '@/modules/auth/services/auth-client';
import { RootState } from '../store';
import router from '@/router';

const store = useStore<RootState>();

const profile = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);

const closeMenu = async () => {
  await menuController.close();
};
  
const logout = async () => {
  sessionStorage.setItem('token', '');
  router.push('/login');
};

const navigateToProfile = () => {
  router.push('/profile');
};

const navigateToTerms = () => {
  router.push('/terms');
};

onUnmounted(() => {
  menuController.close();
});

</script>