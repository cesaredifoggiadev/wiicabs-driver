import constants from '@/modules/profile/store/constants';

/**
 * PUBLIC ACTIONS, MUTATIONS AND GETTERS EXPOSED TO THE COMPONENTS
 */
const enums = {
  ACTIONS: {
    SetVehicle: 'SetVehicle',
    SetVehicles: 'SetVehicles',
    SetBrand: 'SetBrand',
    UpdateVehicles: 'UpdateVehicles',
    GetBrands: 'GetBrands',
    SearchBrand: 'SearchBrand',
    GetModels: 'GetModels',
    CreateVehicle: 'CreateVehicle',
    SetDriverData: 'SetDriverData',
    SearchModel: 'SearchModel',
    DeleteVehicle: 'DeleteVehicle',
    SetProfilePic: 'SetProfilePic',
  },
  GETTERS: {
    GetVehicle: 'GetVehicle',
    GetBrands: 'GetBrands',
    GetBrand: 'GetBrand',
    GetModels: 'GetModels',
    GetVehicleDocuments: 'GetVehicleDocuments',
    GetPersonalDocuments: 'GetPersonalDocuments',
    GetDriverData: 'GetDriverData',
    GetProfilePic: 'GetProfilePic',
  },
  MUTATIONS: {
    UpdateVehicles: 'UpdateVehicles',
    AddVehicle: 'AddVehicle',
    UpdateBrands: 'UpdateBrands',
    UpdateBrand: 'UpdateBrand',
    UpdateModels: 'UpdateModels',
    UpdateVehicleDocuments: 'UpdateVehicleDocuments',
    UpdatePersonalDocuments: 'UpdatePersonalDocuments',
    UpdateDriverData: 'UpdateDriverData',
    UpdateProfilePic: 'UpdateProfilePic',
  },
};
export default {
  
  namespaced: {
    ACTIONS: {
      SetVehicle: `${constants.MODULE_NAME}/${enums.ACTIONS.SetVehicle}`,
      SetVehicles: `${constants.MODULE_NAME}/${enums.ACTIONS.SetVehicles}`,
      UpdateVehicles: `${constants.MODULE_NAME}/${enums.ACTIONS.UpdateVehicles}`,
      SearchModel: `${constants.MODULE_NAME}/${enums.ACTIONS.SearchModel}`,
      SetBrand: `${constants.MODULE_NAME}/${enums.ACTIONS.SetBrand}`,
      GetBrands: `${constants.MODULE_NAME}/${enums.ACTIONS.GetBrands}`,
      SearchBrand: `${constants.MODULE_NAME}/${enums.ACTIONS.SearchBrand}`,
      CreateVehicle: `${constants.MODULE_NAME}/${enums.ACTIONS.CreateVehicle}`,
      SetDriverData: `${constants.MODULE_NAME}/${enums.ACTIONS.SetDriverData}`,
      DeleteVehicle: `${constants.MODULE_NAME}/${enums.ACTIONS.DeleteVehicle}`,
      SetProfilePic: `${constants.MODULE_NAME}/${enums.ACTIONS.SetProfilePic}`,
    },
    GETTERS: {
      GetVehicle: `${constants.MODULE_NAME}/${enums.GETTERS.GetVehicle}`,
      GetBrand: `${constants.MODULE_NAME}/${enums.GETTERS.GetBrand}`,
      GetBrands: `${constants.MODULE_NAME}/${enums.GETTERS.GetBrands}`,
      GetVehicleDocuments: `${constants.MODULE_NAME}/${enums.GETTERS.GetVehicleDocuments}`,
      GetModels: `${constants.MODULE_NAME}/${enums.GETTERS.GetModels}`,
      GetPersonalDocuments: `${constants.MODULE_NAME}/${enums.GETTERS.GetPersonalDocuments}`,
      GetDriverData: `${constants.MODULE_NAME}/${enums.GETTERS.GetDriverData}`,
      GetProfilePic: `${constants.MODULE_NAME}/${enums.GETTERS.GetProfilePic}`,

    },
    MUTATIONS: {
      UpdateVehicles: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateVehicles}`,
      AddVehicle: `${constants.MODULE_NAME}/${enums.MUTATIONS.AddVehicle}`,
      UpdateBrands: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateBrands}`,
      UpdateBrand: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateBrand}`,
      UpdateVehicleDocuments: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateVehicleDocuments}`,
      UpdatePersonalDocuments: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdatePersonalDocuments}`,
      UpdateDriverData: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateDriverData}`,
      UpdateProfilePic: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateProfilePic}`,

    },
  },
  enums,
};
