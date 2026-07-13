<template>
  <div class="wi-icon">
    <div :class="'wi-icon-image wi-icon-' + icon" :style="'height:' + height + ';' + 'width:' +  width + ';'"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'WiIcon',
  props: {
    icon: {
      default: false,
    },
    height: {
      default: '23px',
    },
    width: {
      default: '23px'
    }
  },
});
</script>

<style lang="scss" scoped>
  .wi-icon {
    &-car { background-image: url('@/assets/wicon/car.png'); }
    &-wallet { background-image: url('@/assets/wicon/wallet.png'); }
    &-taxy-gray { background-image: url('@/assets/wicon/taxy-gray.png'); }
    &-wallet-gray { background-image: url('@/assets/wicon/wallet-gray.png'); }
    &-info { background-image: url('@/assets/wicon/info.png'); }
    &-notification { background-image: url('@/assets/wicon/notification.png'); }
    &-chat { background-image: url('@/assets/wicon/chat.png'); }
    &-door { background-image: url('@/assets/wicon/door.png'); }
    &-commercial { background-image: url('@/assets/wicon/commercial.png'); }
    &-clock { background-image: url('@/assets/wicon/clock.png'); }
    &-revert-clock { background-image: url('@/assets/wicon/revert-clock.png'); }
    &-house { background-image: url('@/assets/wicon/house.png'); }
    &-upload {background-image: url('@/assets/wicon/upload-icon.png');}
    &-add-photo { background-image: url('@/assets/wicon/add_a_photo.png'); }
    &-maestro { background-image: url('@/assets/card/maestro.svg'); }
    &-mastercard { background-image: url('@/assets/card/mastercard.svg'); }
    &-mir { background-image: url('@/assets/card/mir.svg'); }
    &-paypal { background-image: url('@/assets/card/paypal.svg'); }
    &-unionpay { background-image: url('@/assets/card/unionpay.svg'); }
    &-visa { background-image: url('@/assets/card/visa.svg'); }
    &-view { background-image: url('@/assets/wicon/visualizza.png'); }
    &-cash { background-image: url('@/assets/wicon/cash.png'); }
    &-dropp_off_address { background-image: url('@/assets/wicon/dropp_off_address.png'); }
    &-marker_black { background-image: url('@/assets/wicon/marker_black.png'); }
    &-profits { background-image: url('@/assets/wicon/profits.png'); }
  }
</style>