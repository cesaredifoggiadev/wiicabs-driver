<template>
    <div class="wi-w-100 wi-flex wi-content"
        :class="checkIfIsMyMessage(message.user) ? 'wi-justify-e wi-text-right' : 'wi-justify-s wi-text-left'"
        ref="messageItem">
        <div class="wi-flex wi-flex-column" :class="checkIfIsMyMessage(message.user) ? 'wi-align-e' : 'wi-align-s'">
            <div :class="checkIfIsMyMessage(message.user) ? 'wi-message-sender' : 'wi-message-reciver'">
                <p class="wi-text-s wi-m-0">{{ message.description }}</p>
            </div>
            <p v-if="(messages[index + 1]?.user !== messages[index]?.user) || ((index + 1) === messages.length) || isNextDay(messages[index]?.createdAt, messages[index + 1]?.createdAt)"
                class="wi-text-secondary wi-text-xs wi-m-t-0 wi-m-b-2">{{
                    moment(message?.createdAt).tz('Europe/Rome').format('HH:mm') }}</p>
        </div>
    </div>
    <div class="wi-message-date" v-if="isNextDay(messages[index]?.createdAt, messages[index + 1]?.createdAt)">
        <p class="wi-text-secondary wi-text-center wi-text-xs wi-m-t-0 wi-m-b-2">{{ moment(messages[index +
            1]?.createdAt).tz('Europe/Rome').format('DD MMMM YYYY') }}</p>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, defineProps, onMounted } from 'vue';
import moment from 'moment-timezone';
import { useStore } from 'vuex';
import authEnums from '@/modules/auth/store/enums';
import { createGesture, GestureDetail } from '@ionic/vue';

const messageItem = ref<HTMLDivElement>();

const store = useStore();
const authUser = computed(() => store.getters[authEnums.namespaced.GETTERS.GetAuthUser]);
/*
onMounted(() => {
    if (messageItem.value && messageItem.value.$el) {
        const targetElement = messageItem.value.$el.closest('.wi-content');
        if (targetElement) {
            const gesture = createGesture({
                el: targetElement,
                onStart: () => onStart(),
                onMove: (detail) => onMove(detail),
                onEnd: () => onEnd(),
                gestureName: 'example',
            });
            gesture.enable(true);
        }
    }
});

const onStart = () => {
    messageItem.value?.$el.classList.add('active');
};

const onMove = (detail: GestureDetail) => {
    if (detail.deltaX <= 50) {
        if(messageItem.value) {
            messageItem.value.$el.style.transform = `translateX(${detail.deltaX}px)`;
        }
    }
};

const onEnd = () => {
    messageItem.value.$el.style.transform = '';
};
*/

const props = defineProps({
    message: {
        type: Object,
        required: true
    },
    messages: {
        type: Array,
        required: true
    },
    index: {
        type: Number,
        required: true
    }
});

const checkIfIsMyMessage = (user: any) => {
    // Implement your logic to check if the message belongs to the current user
    return props.message?.user === authUser.value?._id;
};

const isNextDay = (date1: string, date2: string) => {
    const momentDate1 = moment(date1, 'YYYY-MM-DD').tz('Europe/Rome');
    const momentDate2 = moment(date2, 'YYYY-MM-DD').tz('Europe/Rome');
    return momentDate2.tz('Europe/Rome').diff(momentDate1.tz('Europe/Rome'), 'days') === 1;
};

</script>

<style lang="scss" scoped>

.wi-message {
    &-sender {
        background-color: #ECEBEB;
        color: #000000;
        padding: 9px 16px;
        border-radius: 16pt;
        margin-bottom: 5px;
    }

    &-reciver {
        background-color: white;
        color: #000000;
        padding: 9px 16px;
        border-radius: 16pt;
        margin-bottom: 5px;
    }
}
</style>