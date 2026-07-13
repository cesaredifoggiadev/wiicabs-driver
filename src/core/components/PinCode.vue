<template>
    <div class="wi-flex wi-flex-column">
        <div class="wi-pin-code" @click="this.$refs.pincode.$el.setFocus()" >
            <PinCodeItems :focused="pincode?.length == 0" :value="pincode[0]" />
            <PinCodeItems :focused="pincode?.length == 1" :value="pincode[1]" />
            <PinCodeItems :focused="pincode?.length == 2" :value="pincode[2]" />
            <PinCodeItems :focused="pincode?.length == 3" :value="pincode[3]" />
            <PinCodeItems :focused="pincode?.length == 4" :value="pincode[4]" />
            <PinCodeItems :focused="pincode?.length == 5" :value="pincode[5]" />
        </div>
        <p class="wi-text-xs wi-color-secondary wi-m-y-1">Non ho ricevuto il codice. <span class="wi-text-extra-bold wi-color-black wi-text-italic" @click="$emit('action:resendCode')">Rinvia il codice di verifica</span></p>
        <ion-input inputmode="numeric" style="opacity: 0; height: 0;" ref="pincode" v-model="pincode" maxlength="6"></ion-input>
    </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from 'vue';
import PinCodeItems from './PinCodeItems.vue';
import { IonInput } from '@ionic/vue';

export default defineComponent({
  name: 'PinCode',
  data() {
    return {
      pincode: '',
      focused: true,
    };
  },
  props: {
    modelValue: {
      type: String,
      required: false,
      default: '',
    },
  },
  components: {
   PinCodeItems,
   IonInput
  },
  watch: {
    pincode: {
      handler(newValue) {
        this.$emit('update:modelValue', newValue);
        if(newValue.length == 6) {
          this.$emit('pin-code-input', this.pincode);
        }
      },
      deep: true
    }
  },
  methods: {
    setFocused(value: number) {
        if(this.pincode[value - 1]) {
            (this.$refs[value--] as any).$el.setFocus();
        } else {
            (this.$refs[value] as any).$el.setFocus();
        }
    }
  }
});
</script>

<style scoped>
ion-input {
  position: absolute;
  width: 0;
}
</style>