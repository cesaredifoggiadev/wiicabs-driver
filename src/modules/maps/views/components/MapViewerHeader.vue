<template>
  <div class="wi-maps-header" :class="{ 'wi-maps-header-full': fullHeight}">
    <slot></slot>
  </div>
</template>

<script lang="ts" setup>

const props = defineProps({
  fullHeight: {
    type: Boolean,
    default: false,
  }
})
</script>

<style scoped lang="scss">
  .wi-maps-header {
    width: 30%;
    padding: 35px 20px;
    margin-top: 29px;
    display: flex;
    justify-content: start;
    align-items: center;
    position: absolute;
    top: 0;
    z-index: 99999;
    left: 0;
    background-color: transparent;
  }
  .wi-maps-header-full {
    width: 100% !important;
  }
</style>