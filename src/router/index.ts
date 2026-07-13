import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import { globalGuard } from '@/core/guards/global';
import { authGuard } from '@/core/guards/auth';
import { registerGuard } from '@/core/guards/register';
import { guestGuard } from '@/core/guards/guest';
import { rideGuard } from '@/core/guards/ride';
import { loadingController } from '@ionic/vue';
import AssignmentIndex from '@/modules/profile/views/AssignmentIndex.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '',
    redirect: '/intro',
  },
  {
    path: '/intro',
    component: () => import ('../views/IntroPage.vue'),
    name: 'app.tutorial',
    beforeEnter: () => {
      const isFirstAccess = localStorage.getItem('firstAccess');
      if(isFirstAccess == 'true') {
        router.push('/login');
      }
    }
  },
  {
    path: '/reset-password',
    component: () => import ('../modules/auth/views/ResetPassword.vue'),
    beforeEnter: guestGuard
  },
  {
    path: '/verify-code-password',
    component: () => import ('../modules/auth/views/VerifyCodePassword.vue'),
    beforeEnter: guestGuard
  },
  {
    path: '/login-password',
    component: () => import ('../modules/auth/views/LoginPassword.vue'),
    beforeEnter: guestGuard
  },
  {
    path: '/login',
    component: () => import ('../modules/auth/views/LoginPage.vue'),
    beforeEnter: guestGuard
  },
  {
    path: '/verify-code',
    component: () => import ('../modules/auth/views/VerifyCode.vue'),
    beforeEnter: guestGuard
  },
  {
    path: '/register-profile',
    component: () => import ('../modules/auth/views/CreateProfile.vue'),
    beforeEnter: registerGuard,
  },
  {
    path: '/add-vehicle',
    component: () => import ('../modules/profile/views/VehicleList.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/profile-vehicle',
    component: () => import ('../views/AddVehicles.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/add-document',
    component: () => import ('../modules/profile/views/DriverDocuments.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/profile',
    name: 'app.profile',
    component: () => import ('../modules/profile/views/AppIndex.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/profile-name',
    name: 'app.profile.name',
    component: () => import ('../modules/profile/views/AppName.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/profile-surname',
    name: 'app.profile.surname',
    component: () => import ('../modules/profile/views/AppSurname.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/add-payment',
    component: () => import ('../modules/profile/views/AddPaymentMethod.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/personal-data',
    component: () => import ('../modules/profile/views/PersonalData.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/profile-payment',
    component: () => import ('../modules/auth/views/AddPaymentMethod.vue'),
    beforeEnter: authGuard
  },
  {
    path: '/active-notification',
    component: () => import ('../views/ActiveNotification.vue'),
  },
  {
    path: '/all-notification',
    name: 'app.notification',
    component: () => import ('../modules/notification/views/AllNotification.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/chat',
    name: 'app.chat',
    component: () => import ('../modules/chat/views/AllChat.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/chat/:id',
    name: 'app.chat.single',
    component: () => import ('../modules/chat/views/SingleChat.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/select-region/:hasTutorial',
    component: () => import ('../modules/profile/views/SelectRegion.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/home',
    name: 'app.home',
    component: () => import ('../views/AppHome.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/terms',
    name: 'app.terms',
    component: () => import ('../views/AppTerms.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/rides',
    name: 'app.rides',
    component: () => import('../modules/rides/views/RidesList.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/request-rides',
    name: 'app.request.rides',
    component: () => import('../modules/rides/views/RideNotAssigned.vue'),
    beforeEnter: authGuard,
  },
  {
    path: '/ride-status/:id',
    name: 'app.ride-status',
    component: () => import('../modules/rides/views/RideStatus.vue'),
    beforeEnter: rideGuard,
  },
  {
    path: '/accept-ride/:id',
    name: 'app.accept-ride',
    component: () => import('../modules/rides/views/AcceptRide.vue'),
    beforeEnter: rideGuard,
  },
  {
    path: '/profits',
    name: 'app.profits',
    component: () => import('../modules/profits/views/ProfitsIList.vue'),
  },
  {
    path: '/payouts',
    name: 'app.payouts',
    component: () => import('../modules/payouts/views/PayoutsList.vue'),
  },
  {
    path: '/show-assignment',
    name: 'Assignments',
    component: AssignmentIndex,
    beforeEnter: authGuard,
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});


router.beforeEach(async (to, from, next) => {
  next();
});

export default router
