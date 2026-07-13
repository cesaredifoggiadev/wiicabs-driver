<template>
    <div class="wi-history-item" @click="onClickHandler">
        <wi-icon height="15px" width="15px" icon="revert-clock" class="wi-m-e-1"></wi-icon>
        <slot>{{ data?.name }}</slot>
    </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { HistoryItemSchema } from "../../schemas/HistoryItem.schema";

// emits
const emits = defineEmits(['action']);

// properties
const props = defineProps<{data?: HistoryItemSchema}>();

// methods
const onClickHandler = (ev : Event) => {
  ev.preventDefault();
  emits('action', {...props.data});
}

</script>

<style scoped lang="scss">
  .wi-history-item {
    font-size: 16px;
    color: #121212;
    font-family: 'Lato', sans-serif;
    font-weight: bold;
    min-width: 115px;
    min-height: 34px;
    text-align: center;
    text-overflow: ellipsis;
    padding: 3px;
    background-color: white;
    box-shadow: 0px 3px 6px #00000029;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 2px;
    cursor: pointer;
  }
</style>