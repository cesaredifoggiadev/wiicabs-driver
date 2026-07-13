import vuexDefinitions from '@/modules/profile/store/enums';
import { ProfileState, Brand, Vehicle, PersonalDocument, PayloadCreateDriver} from './store';
import { RootState } from '@/core/store';

export default {
  [vuexDefinitions.enums.MUTATIONS.UpdateBrands](
    state: ProfileState, 
    brands: Brand[]
  ): void {
    state.brands = brands;
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateBrand](
    state: ProfileState, 
    brand: Brand,
  ): void {
    state.brand = brand;
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateModels](
    state: ProfileState,
    models: Array<string>
  ): void {
    state.models = models
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateVehicles](
    state: ProfileState,
    rootState: RootState,
    vehicles: Vehicle[]
  ): void {
    state.vehicles = vehicles
    vehicles.forEach(el => rootState.auth.authUser?.userDriver.vehicles.push(el))
  },
  [vuexDefinitions.enums.MUTATIONS.AddVehicle](
    state: ProfileState,
    vehicles: Vehicle
  ): void {
    state.vehicles?.push(vehicles);
  },
  [vuexDefinitions.enums.MUTATIONS.UpdateDriverData](
    state: ProfileState,
    payload: PayloadCreateDriver
  ): void {
    state.payload_create_driver = payload
  },
};
