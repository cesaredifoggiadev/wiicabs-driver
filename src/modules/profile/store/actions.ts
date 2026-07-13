import { RootState } from '@/core/store';
import vuexDefinitions from '@/modules/profile/store/enums';
import { ActionContext } from 'vuex'
import { Brand, ProfileState, PersonalDocument, Vehicle } from './store';
import DriverClient from '@/modules/profile/services/driver-client'
import { loadingController, toastController } from '@ionic/vue';
import { alertCircleOutline } from 'ionicons/icons';
import { WiFile } from '@/core/interfaces';

type DriverActionContext = ActionContext<ProfileState, RootState>

export default {
  [vuexDefinitions.enums.ACTIONS.GetBrands]: async (context: DriverActionContext, value: string): Promise<void> => {
    try {
      const response = await DriverClient.getAllBrands(value);
      console.log(response)
      context.commit(vuexDefinitions.enums.MUTATIONS.UpdateBrands, response?.data?.data);
    } catch(error) {
      throw new Error("Errore Api");
    }
  },
  [vuexDefinitions.enums.ACTIONS.SetVehicle]: (context: DriverActionContext, vehicle: Vehicle): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.AddVehicle, vehicle);
  },
  [vuexDefinitions.enums.ACTIONS.DeleteVehicle]: (context: DriverActionContext, vehicle: Vehicle): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateDriverData, vehicle);
  },
  [vuexDefinitions.enums.ACTIONS.UpdateVehicles]: async (context: DriverActionContext, payload: { value: Vehicle} & { index?: number }) => {
    try {
      const vehicleIndex = payload.index;
      if (vehicleIndex !== undefined) {
        const vehicleToUpdate = context.state.vehicles?.[vehicleIndex];
        context.state.vehicles?.splice(vehicleIndex, 1);
        if(payload.value?._id) {
          await DriverClient.updateVehicle({ 
            year: payload.value.year, 
            make: payload.value.make, 
            model: payload.value.model,
            driver: payload.value.driver,
            plate: payload.value.plate,
            type: payload.value.type,
            seats: payload.value.seats,
            book_document: payload.value.book_document,
            vehicle_document: payload.value.vehicle_document,
            vehicle_document_name: payload.value.vehicle_document_name,
            book_document_name: payload.value.book_document_name,
            licenze_document: payload.value.licenze_document,
            licenze_document_name: payload.value.licenze_document_name,
          }, payload.value?._id);
        }
        if (vehicleToUpdate) {
          Object.assign(vehicleToUpdate, payload.value);
          context.state.vehicles?.splice(vehicleIndex, 0, vehicleToUpdate);
        }
        context.commit(vuexDefinitions.enums.MUTATIONS.UpdateVehicles, context.state.vehicles);
      }
    } catch(e: any) {
      console.log(e);
    }
  },
  [vuexDefinitions.enums.ACTIONS.SetVehicles]: async (context: DriverActionContext): Promise<void> => {
    const loading = await loadingController.create({
      spinner: 'crescent'
    })
    try {
      loading.present();
      const vehicles_payload: string[] = [];
      console.log(context.state.vehicles);
      context.state.vehicles?.forEach( async (el) => {
        let result;
        if(el._id) {
          const id = el._id;
          delete el._id;
          delete el.isEnabled;
          delete el.__v;
          result = await DriverClient.updateVehicle(el, id);
        } else {

          result = await DriverClient.createVehicle(el);
        }

        vehicles_payload.push(result.data.data._id);
      })
      console.log(vehicles_payload);
    } catch(e: any) {
      if(e.response.data.message === 'VEHICLE.ERROR' && ! e.response.data.errorMessage) {
        const toast = await toastController
          .create({
            message: e,
            duration: 3000,
            icon: alertCircleOutline,
            position: 'top',
            color: 'danger'
          });
        toast.present();
        context.state.loading = false;
      }
    } finally {
      await loadingController.dismiss();
    }
  },
  [vuexDefinitions.enums.ACTIONS.SetBrand]: (context: DriverActionContext, brand: Brand): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateBrand, brand);
  },
  [vuexDefinitions.enums.ACTIONS.SearchModel]: (context: DriverActionContext, search: string): void => {
    const models = context.state.brand?.models ?? [];
    const stringaDiRiferimento = search; // Stringa di riferimento
    const regex = new RegExp(stringaDiRiferimento, "i"); // "i" indica che la ricerca è senza distinzione tra maiuscole e minuscole

    // 3. Itera sull'array e cerca le corrispondenze
    const results = [];
    for (const elemento of models) {
      if (elemento.match(regex)) {
        results.push(elemento);
      }
    }
    // TODO: Applicare la ricerca tramite regex
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateModels, results);
  },
  [vuexDefinitions.enums.ACTIONS.CreateVehicle]: async (context: DriverActionContext, vehicle: Vehicle): Promise<void> => {
    await DriverClient.createVehicle(vehicle);
  },
  [vuexDefinitions.enums.ACTIONS.SetBrand]: (context: DriverActionContext, brand: Brand): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateBrand, brand);
  },
  [vuexDefinitions.enums.ACTIONS.GetModels]: (context: DriverActionContext): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateModels, null);
  },
  [vuexDefinitions.enums.ACTIONS.GetModels]: (context: DriverActionContext): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateModels, null);
  },
  [vuexDefinitions.enums.ACTIONS.SetDriverData]: (context: DriverActionContext, payload: any): void => {
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateDriverData, {
      ...payload
    });
  },
  [vuexDefinitions.enums.ACTIONS.SetProfilePic]: async (context: DriverActionContext, profilePic: WiFile): Promise<void> => {
    const result =  await DriverClient.profilePic(profilePic)
    console.log(result)
    context.commit(vuexDefinitions.enums.MUTATIONS.UpdateProfilePic, result.data.data.profile_pic);
  },
};
