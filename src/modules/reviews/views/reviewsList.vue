<script lang="ts">
import { defineComponent } from 'vue';
import { IonContent, IonPage, IonBackButton, IonButtons, IonTitle, IonHeader, IonToolbar } from '@ionic/vue';
import { caretBack } from 'ionicons/icons';
import { radioButtonOnOutline, ellipsisVertical, locationOutline } from 'ionicons/icons';
import { mapActions, mapGetters } from 'vuex'
import enums from '@/modules/reviews/store/enums';

export default defineComponent({
  name: 'ProfitList',
  components: {
    IonPage,
    IonContent,
    IonBackButton,
    IonButtons,
    IonTitle,
    IonHeader,
    IonToolbar,

  },
  setup() {
    return {
      caretBack,
      ellipsisVertical,
      locationOutline,
      radioButtonOnOutline
    };
  },

  computed: {
    ...mapGetters({
      getReviews: enums.enums.GETTERS.GetReviews,
    }),
  },
  methods: {
    ...mapActions({
      setReviews: enums.enums.ACTIONS.SetReviews,
    }),
  },
  created() {
    this.getReviews;
  },
})

</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons class="wi-m-0" slot="start">
          <ion-back-button></ion-back-button>
        </ion-buttons>
        <ion-title class="wi-m-0 wi-text-bold">Cosa dicono di me</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content   class="wi-m-0">
        <div>
            ciao
        </div>
    </ion-content>
  </ion-page>
</template>

<style lang="scss" scoped>
// IMPORTANTE cambiare le classi css con quelle della nostra libreria scss 


</style>