<template>
  <div>
    <div class="wi__popover__wrapper wi-w-100">
      <!-- Strat Slot -->
      <ion-input
       @ionInput="(val) => setSearch(val.target.value)"
       class="wi-input"
       type="text"
       placeholder="Inserisci la tua search"
       :value="initValue"
      >
      </ion-input>
      <!-- Ends Slot -->
      <div class="wi__popover__content" v-if="isOpen">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineEmits, defineProps, ref, watch } from 'vue';
import { IonInput } from '@ionic/vue';

const emit = defineEmits<{
  updateSearch: [value: string],
  deleteSearch: [value: string],
}>();
const isOpen = ref(false);
const debounceTimer = ref<number | null>(null);
const props = defineProps({
  autocomplete: {
    type: Boolean,
    default: false
  },
  label: {
    type: String,
    default: '',
  },
  initValue: {
    type: String,
    default: '',
  },
  forceClose: {
    type: Boolean,
    default: true,
  },
});

const setSearch = (val: string) => {
  if (debounceTimer.value) {
    clearTimeout(debounceTimer.value);
  }

  // Imposta un nuovo timer per eseguire l'azione dopo il debounce
  debounceTimer.value = setTimeout(() => {
    // Esegui l'azione desiderata qui
    isOpen.value = true
    emit('updateSearch', val ?? "");
  }, 300); // Ritardo di 500 millisecondi
}

watch(() => props.forceClose, (oldValue: boolean, newValue: boolean) => {
  isOpen.value = newValue;
});
</script>

<style lang="scss" scoped>
.wi {
  &__popover__title {
    font-size: 24px;
    line-height: 36px;
    text-decoration: none;
    color: rgb(228, 68, 68);
    text-align: center;
  }
  &__popover__wrapper {
    position: relative;
    display: inline-block;
  }
  &__popover__content {
    opacity: 0;
    visibility: hidden;
    position: absolute;
    transform: translate(0, 0);
    background-color: white;
    width: auto;
    border: 1px solid #E9E9E9;
  }
  &__popover__wrapper:hover .wi__popover__content {
    z-index: 10;
    opacity: 1;
    visibility: visible;
    transform: translate(0, 0px);
    width: 100%;
    transition: all 0.5s cubic-bezier(0.75, -0.02, 0.2, 0.97);
  }
}

</style>