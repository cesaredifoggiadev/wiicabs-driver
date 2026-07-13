<template>
  <main-page title="Messaggi" :full-screen="true">
    <ion-refresher slot="fixed" @ionRefresh="handleRefresh($event)">
      <ion-refresher-content>
      </ion-refresher-content>
    </ion-refresher>
    <div class="wi-flex wi-flex-column wi-justify-start wi-m-t-4">
      
      <div v-for="(chat) in chats" :key="chat._id" class="wi-p-y-2 wi-box-chat">
        <div class="wi-flex wi-m-x-3 wi-align-e wi-justify-between" @click="$router.push('/chat/' + chat._id)">
          <div class="wi-flex wi-align-center">
            <ion-avatar slot="start">
              <img v-if="senderOrReceiver(chat).profile_pic" :src="(baseUrlPhoto + senderOrReceiver(chat).profile_pic)"/>
              <img v-else alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
            </ion-avatar>
            <div class="wi-flex wi-flex-column wi-justify-between wi-text-left wi-m-x-2">
              <p class="wi-text-bold wi-text-s wi-m-t-0 wi-m-b-1">{{ senderOrReceiver(chat).name }} {{ senderOrReceiver(chat).surname }}</p>
              <p v-if="chat.messages.length > 0" class="wi-text-s wi-color-text wi-m-0">{{ chat.messages[chat.messages.length - 1]?.description }}</p>
              <p v-else class="wi-text-s wi-color-text wi-m-0">Chat non ancora avviata</p>
            </div>
          </div>
          <div class="wi-flex wi-flex-column wi-justify-end wi-text-left" :class="chats?.unreadMessages > 0 ? 'wi-align-between' : 'wi-align-e'">
            <div class="wi-alert-message wi-text-right wi-m-t-0 wi-m-b-1" v-if="chat?.unreadMessages > 0">{{ chat?.unreadMessages }}</div>
            <p class="wi-text-xs wi-color-text wi-text-right wi-m-0">{{ formatReceiverTime(moment(chat.updatedAt).tz('Europe/Rome').format()) }}</p>
          </div>
        </div>
      </div>
    </div>
  </main-page> 
</template>

<script setup lang="ts">
import { RootState } from '@/core/store';
import {IonRefresher, IonRefresherContent, isPlatform } from '@ionic/vue';
import moment from 'moment';
import notificationEnums from '@/modules/notification/store/enums';
import { computed, onMounted, onBeforeMount, ref } from 'vue';
import { useStore } from 'vuex';
import ChatClient from '../services/chat-client';
import authEnums from '@/modules/auth/store/enums';
import { useRoute } from 'vue-router';

const store = useStore<RootState>();
const chats = ref([]);
const route = useRoute();
const authUser = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]); 
const baseUrlPhoto = process.env.VUE_APP_API_PHOTO;

const handleRefresh = async (event: CustomEvent) => {
  try {
    const response = await ChatClient.getAllChat();
    chats.value = response.data.data;
  } catch (error) {
    console.log(error);
  } finally {
    event.detail.complete();
  }
}

const senderOrReceiver = (chat: any) => {
  return chat.sender._id === authUser.value._id ? chat.receiver : chat.sender;
};


onMounted(async () => {
  try {
    const response = await ChatClient.getAllChat();
    chats.value = response.data.data;
  } catch (error) {
    console.log(error);
  }
})

const formatReceiverTime = (createdAt: string) => {
  const now = moment();
  const createdAtMoment = moment(createdAt, 'YYYY-MM-DD HH:mm:ss'); 
  
  if (createdAtMoment.isSame(now, 'day')) {
    return createdAtMoment.tz('Europe/Rome').format('HH:mm'); 
  } else {
    return createdAtMoment.tz('Europe/Rome').format('DD MMMM YYYY'); 
  }
};

</script>
<style lang="scss" scoped>
:deep(.wi-tutorial) {
  justify-content: flex-start;
}
.wi-box-chat{
  border-bottom: solid 1px #ECEBEB;
  position: relative;
}
.wi-tutorial {
  justify-content: flex-start;
}
.wi-alert-message {
  background-color: #FBE343;
  color: white;
  border-radius: 50%;
  padding: 0.3rem 0.3rem;
  font-size: 0.7rem;
  line-height: 10px;
  width: fit-content;
  position: relative;
  font-weight: 600;
}
</style>
