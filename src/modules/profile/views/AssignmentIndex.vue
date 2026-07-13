<template>
    <main-page title="Visualizza assegnazioni">
        <div class="wi-content">
            <div class="wi-profile-data">
                <div class="wi-profile-items" v-for="assignment in assignments" :key="assignment?._id">
                    <ion-card>
                        <ion-card-header>
                            <ion-card-title>Targa veicolo {{ assignment.vehicle.plate  }}</ion-card-title>
                        </ion-card-header>

                        <ion-card-content>
                            <div class="wi-flex wi-flex-column">
                                <h4 class="wi-text-bold">Periodo Assegnazione</h4>
                                <p>da: {{ moment(assignment?.start) }}</p>
                                <p>a: {{ moment(assignment?.end) }}</p>
                                <h4 class="wi-text-bold">Veicolo</h4>
                                <p>Modello: {{ assignment.vehicle.make }}</p>
                                <p>Marca: {{ assignment.vehicle.model }}</p>
                                <p>Anno: {{ assignment.vehicle.year }}</p>
                            </div>
                        </ion-card-content>
                    </ion-card>
                </div>
            </div>
        </div>
    </main-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import AuthClient from '@/modules/auth/services/auth-client';
import moment from 'moment';

const assignments = ref([])

onMounted(async () => {
    const response = await AuthClient.getAllAssignment()
    assignments.value = response.data.data
})
</script>
<style lang="scss" scoped>
.wi-input {
    margin-top: 5px;
}
</style>