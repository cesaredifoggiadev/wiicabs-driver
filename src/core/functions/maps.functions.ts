import { Geolocation } from '@capacitor/geolocation';
import { toastController } from '@ionic/vue';
import { informationCircle } from 'ionicons/icons';
import { Position } from '@/modules/rides/index';

export const getCurrentPosition = async () : Promise<Position | undefined> => {
    try {
      console.log('getCurrentPosition')
      const permissions = await Geolocation.requestPermissions();
      if (permissions?.coarseLocation === 'granted') {
        const requestPosition =  await Geolocation.getCurrentPosition();
        const position: Position = {
            lat: requestPosition.coords.latitude,
            lng: requestPosition.coords.longitude
        }
        return position;
      } else {
        const toast = await toastController
          .create({
            message: 'Per utilizzare il servizio al meglio ti consigliamo di attivare il Gps.',
            duration: 3000,
            icon: informationCircle,
            position: 'top',
          });
        toast.present();
      }
    } catch (error) {
      const toast = await toastController
        .create({
          message: 'Per utilizzare il servizio al meglio ti consigliamo di attivare il Gps.',
          duration: 3000,
          icon: informationCircle,
          position: 'top',
        })
      toast.present();
    }
}
