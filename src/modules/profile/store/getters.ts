import vuexDefinitions from '@/modules/profile/store/enums';
import { SearchModel } from './store';

export default {
  [vuexDefinitions.enums.GETTERS.GetBrands]:
    (state: any | null) => state.brands || null,
  [vuexDefinitions.enums.GETTERS.GetBrand]:
    (state: any | null) => state.brand || null,
  [vuexDefinitions.enums.GETTERS.GetModels]:
    (state: any | null) => state.models || null,
  [vuexDefinitions.enums.GETTERS.GetVehicle]:
    (state: any | null) => state.brand || null,
  [vuexDefinitions.enums.GETTERS.GetPersonalDocuments]:
    (state: any | null) => state.personal_documents || null,
  [vuexDefinitions.enums.GETTERS.GetVehicleDocuments]:
    (state: any | null) => state.vehicle_documents || null,
  [vuexDefinitions.enums.GETTERS.GetDriverData]:
    (state: any | null) => state.payload_create_driver || null,
};
