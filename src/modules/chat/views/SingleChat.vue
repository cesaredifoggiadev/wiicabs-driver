<template>
    <ion-page>
        <ion-header mode="md">
            <ion-toolbar>
                <div class="wi-flex wi-flex-row wi-justify-between wi-align-center wi-m-x-3">
                    <button class="wi-button-none" @click="router.go(-1)"><ion-icon
                            :icon="arrowBackOutline"></ion-icon></button>
                    <h1 class="wi-text wi-message-name wi-text-m wi-text-bold wi-m-x-1 wi-m-y-2">Cesare di Foggia</h1>
                    <ion-avatar>
                        <img v-if="senderOrReceiver(chat)?.profile_pic" :src="(baseUrlPhoto + senderOrReceiver(chat)?.profile_pic)"/>
                        <img v-else alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
                    </ion-avatar>
                </div>
            </ion-toolbar>
        </ion-header>
        <ion-content class="wi-page wi-m-x-0 wi-m-y-0" overflow-scroll="true">
            <div class="wi-message-content">
                <div class="wi-messages wi-p-x-3 wi-m-t-2" ref="wiiMessages" id="wiiMessages">
                    <div class="wi-message-date">
                        <p class="wi-text-secondary wi-text-center wi-text-xs wi-m-t-0 wi-m-b-2">{{ moment(messages[0]?.createdAt).tz('Europe/Rome').format('DD MMMM YYYY') }}</p>
                    </div>
                    <div v-for="(message, index) in messages" :key="message?.description" >
                        <message-item
                            :message="message"
                            :messages="messages"
                            :index="index"
                        ></message-item>
                    </div>
                </div>
                <div class="wi-message-input">
                    <ion-input v-model="message" placeholder="Scrivi un messaggio"></ion-input>
                    <ion-button :disabled="!message || loading" @click="createMessage">
                        <ion-icon slot="icon-only" :icon="arrowForwardOutline"></ion-icon>
                    </ion-button>
                </div>
            </div>
        </ion-content>
    </ion-page>
</template>

<script lang="ts" setup>
import { onMounted, ref, computed, onUnmounted, watch, onUpdated } from 'vue';
import { IonContent, IonInput, IonButton, IonIcon, IonAvatar, IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, toastController } from '@ionic/vue';
import { useRoute, useRouter } from 'vue-router';
import { arrowBackOutline, arrowForwardOutline } from 'ionicons/icons';
import ChatClient from '../services/chat-client';
import authEnums from '@/modules/auth/store/enums';
import { useStore } from 'vuex';
import moment from 'moment-timezone';
import { io } from 'socket.io-client';
import MessageItem from '../components/MessageItem.vue';

const baseUrlPhoto = process.env.VUE_APP_API_PHOTO;
const store = useStore();
const messages = ref([])
const router = useRouter();
const route = useRoute();
const message = ref('');
const chat = ref({});
const loading = ref(false);
const wiiMessages = ref<HTMLDivElement>();
const authUser = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);


const socket = io("http://localhost/chat", {
    reconnectionDelayMax: 10000,
    query: {
        "token": 'Beearer ' + sessionStorage.getItem('token'),
        "chat_id": route.params.id.toString(),
    },

    secure: false
});

const senderOrReceiver = (chat: any) => {
  return chat.sender?._id === authUser.value._id ? chat.receiver : chat.sender;
};

// Emit new message
const createMessage = async () => {
    try {
        loading.value = true 
        const response = await ChatClient.createMessage(message.value, route.params.id.toString() ?? '');
        messages.value = response.data.data.messages;
        message.value = '';
    } catch (error) {
        console.log(error);
        const toast = await toastController.create({
            message: 'Errore nell\'invio del messaggio',
            duration: 2000
        });
        toast.present();
    } finally {
        loading.value = false;
    }
}

// Connect to the socket server when the component is mounted
onMounted(async () => {
    try {
        const response = await ChatClient.getAllMessages(route.params.id.toString() ?? '');
        messages.value = response.data.data.messages;
        chat.value = response.data.data;
        // Connect to the socket server
        socket.connect();
        // Listen for new messages
        socket.on('messageUpdated', (data) => {
            messages.value = data.messages;
            scrollToBottom();
        });
    } catch (error) {
        console.log(error);
        const toast = await toastController.create({
            message: 'Errore nel caricamento dei messaggi',
            duration: 2000
        });
        toast.present();
    }
});

onUpdated(() => {
    scrollToBottom();
});
// Disconnect from the socket server when the component is unmounted
onUnmounted(() => {
    socket.disconnect();
});

// Emit the new message to the server
const scrollToBottom = () => {
    if (wiiMessages.value) {
        wiiMessages.value.scrollTop =  wiiMessages.value.scrollHeight;
    }
};

watch(messages, () => {
    scrollToBottom();
});
</script>
<style lang="scss" scoped>
ion-page {
    --background: white;
}

ion-icon {
    font-size: 24px;
}

ion-header {
    ion-icon {
        margin-right: 24px;
    }
}
ion-avatar {
    height: 40px;
    width: 40px;
}

.wi-button-none {
    background-color: transparent;
    border: none;
    padding: 0;
    color: black;
    font-size: 18px;
}

.wi-messages {
    overflow: auto;
}

.wi-message {
    &-content {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

    &-input {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        background-color: white;
        padding: 8px 37px;

        ion-input {
            width: 80%;
            border: 1px solid #ECEBEB;
            --padding-start: 16px;
            --padding-end: 16px;
            --padding-top: 13px;
            --padding-bottom: 13px;
            border-radius: 20pt;
            margin-bottom: 21px;
            margin-top: 7px;
        }

        ion-button {
            margin-left: 10px;
            --border-radius: 50%;
            font-size: 6px;
            height: 31px;
            width: 37px;
            color: white;
            margin-bottom: 21px;
        }
    }
}
</style>