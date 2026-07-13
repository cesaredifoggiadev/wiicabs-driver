<template>
    <div class="wi-history-list">
        <HistoryItem v-for="(element, index) in list" :data="element" :key="`${index}_${element.id}`" @action="onActionHandler">{{ element.name }}</HistoryItem>
    </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
import { HistoryItemSchema } from "../../schemas/HistoryItem.schema";
import HistoryItem from "./HistoryItem.vue";

// properties
const props = defineProps({
  list: {
    type: Array<HistoryItemSchema>,
    default: []
  }
});


// methods
const onActionHandler = (data: HistoryItemSchema) => {
  console.log("click history Item", {data});
}

</script>

<style lang="scss" scoped>
  .wi-history-list {
    position: relative;
    overflow-x: scroll;
    display: flex;
    padding: 20px;
    padding-left: 40px;
    gap: 15px;

  }

</style>