import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import LayoutTutorial from '@/core/layout/LayoutTutorial.vue';
import LayoutMain from '@/core/layout/AppMain.vue';
import Sidebar from '@/core/components/AppSidebar.vue';
import WiIcon from '@/core/components/Icon.vue';
import DateModal from '@/core/components/modals/DateModal.vue';
import AppSelect from '@/core/components/AppSelect.vue';
import { IonicVue } from '@ionic/vue';
import infoVehicle from '@/modules/profile/components/InfoVehicles.vue'
import wiProfilePic from '@/modules/profile/components/AppProfilePic.vue'
import moment from 'moment-timezone';

/* Core CSS required for Ionic components to work properly */
import '@ionic/vue/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

/* Theme variables */
import './theme/variables.scss';
import './assets/scss/main.scss';
import './assets/icon/style.css';
import './assets/icon/flag/css/flag-icons.css';
import store from './core/store';

// Initialize Firebase
const app = createApp(App)
  .use(IonicVue, {
    swipeBackEnabled: false,
    hardwareBackButton: false,
    mode: 'ios'
  })
  .use(router);

app.use(store);
moment.locale('it');
moment.tz.setDefault('Europe/Rome');
app.component('layout-tutorial', LayoutTutorial);
app.component('main-page', LayoutMain);
app.component('wi-sidebar', Sidebar);
app.component('wi-icon', WiIcon);
app.component('info-vehicle', infoVehicle);
app.component('wi-select', AppSelect);
app.component('wi-profile-pic', wiProfilePic);

router.isReady().then(() => {
  app.mount('#app');
});
