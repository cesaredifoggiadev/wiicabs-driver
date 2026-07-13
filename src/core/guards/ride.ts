import AuthClient from '@/modules/auth/services/auth-client';
import store from '@/core/store/index';
import router from '@/router';
import storeDefs from '@/modules/auth/store/enums';
import { AuthUser } from '@/modules/auth/store/store';
import { useRoute } from 'vue-router';
import RideClient from '@/modules/rides/services/rides-client';

export async function rideGuard(to: any, from: any, next: any) {

  try {
  
    const result: any = await AuthClient.checkUsertoken();
    
    // NOTA: prima era su status il controllo, ma ricevevo sempre un codice 200
    // malgrado l'autenticazione fosse fallita, in tal caso ho fatto un controllo
    // sulla proprietà success che indica se tale richiesta è andata a buon fine o meno
    if(!!result && !result?.data?.success) throw new Error("Autenticazione fallita");

    const authUser = result?.data?.data;
    store.dispatch(storeDefs.namespaced.ACTIONS.SetProfile, { ...authUser?.user });
    const rideResponse = await RideClient.getSingleRide(to?.params.id);
    const ride = rideResponse.data.data;
    if((ride.status === 'NOT ASSIGNED' && to.name === 'app.accept-ride') || (ride.status !== 'NOT ASSIGNED' && to.name === 'app.ride-status')) {
        next();
    } else {
        router.go(-1);
    }
    next();
  } catch (error) {
    sessionStorage.setItem('token', '')
    router.push('/login');
    console.error(error);
    // TODO: aggiungere tooltip messaggio di errore
  }
  
}