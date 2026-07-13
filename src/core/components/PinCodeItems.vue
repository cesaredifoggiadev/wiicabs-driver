<template>
    <div class="wi-pin-code-items wi-m-e-1" :class="{ 'wi-pin-code-items-focus' : focused }">
        {{ value }}
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'PinCodeItems',
  props: {
    focused: {
        default: false,
    },
    value: {
        default: '',
    }
  },
});
</script>