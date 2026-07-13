import constants from '@/modules/auth/store/constants';

/**
 * PUBLIC ACTIONS, MUTATIONS AND GETTERS EXPOSED TO THE COMPONENTS
 */
const enums = {
  ACTIONS: {
    SetAuthUser: 'SetAuthUser',
    SetToken: 'SetToken',
    SetPhone: 'SetPhone',
    SetUsername: 'SetUsername',
    ClearToken: 'ClearToken',
    ClearPhone: 'ClearPhone',
    ClearVerificationId: 'ClearVerificationId',
    SetProfile: 'SetProfile',
    SetProfilePic: 'SetProfilePic',
    CreateProfile: 'CreateProfile',
    SetName: 'SetName',
  },
  GETTERS: {
    GetToken: 'GetToken',
    GetPhone: 'GetPhone',
    GetUsername: 'GetUsername',
    GetErrorProfile: 'GetErrorProfile',
    GetLoading: 'GetLoading',
    GetProfilePic: 'GetProfilePic',
    GetDisabledNext: 'GetDisabledNext',
    GetAuthUser: 'GetAuthUser',
  },
  MUTATIONS: {
    UpdateToken: 'UpdateToken',
    UpdatePhone: 'UpdatePhone',
    UpdateUsername: 'UpdateUsername',
    UpdateProfile: 'UpdateProfile',
    UpdateProfilePic: 'UpdateProfilePic',
    UpdateError: 'UpdateError',
  },
};
export default {
  namespaced: {
    ACTIONS: {
      SetToken: `${constants.MODULE_NAME}/${enums.ACTIONS.SetToken}`,
      ClearToken: `${constants.MODULE_NAME}/${enums.ACTIONS.ClearToken}`,
      SetPhone: `${constants.MODULE_NAME}/${enums.ACTIONS.SetPhone}`,
      SetUsername: `${constants.MODULE_NAME}/${enums.ACTIONS.SetUsername}`,
      ClearPhone: `${constants.MODULE_NAME}/${enums.ACTIONS.ClearPhone}`,
      SetProfile: `${constants.MODULE_NAME}/${enums.ACTIONS.SetProfile}`,
      SetProfilePic: `${constants.MODULE_NAME}/${enums.ACTIONS.SetProfilePic}`,
      CreateProfile: `${constants.MODULE_NAME}/${enums.ACTIONS.CreateProfile}`,
    },
    GETTERS: {
      GetToken: `${constants.MODULE_NAME}/${enums.GETTERS.GetToken}`,
      GetPhone: `${constants.MODULE_NAME}/${enums.GETTERS.GetPhone}`,
      GetUsername: `${constants.MODULE_NAME}/${enums.GETTERS.GetUsername}`,
      GetErrorProfile: `${constants.MODULE_NAME}/${enums.GETTERS.GetErrorProfile}`,
      GetDisabledNext: `${constants.MODULE_NAME}/${enums.GETTERS.GetDisabledNext}`,
      GetProfilePic: `${constants.MODULE_NAME}/${enums.GETTERS.GetProfilePic}`,
      GetLoading: `${constants.MODULE_NAME}/${enums.GETTERS.GetLoading}`,
      GetAuthUser: `${constants.MODULE_NAME}/${enums.GETTERS.GetAuthUser}`
    },
    MUTATIONS: {
      UpdateToken: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateToken}`,
      UpdatePhone: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdatePhone}`,
      UpdateProfile: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateProfile}`,
      UpdateProfilePic: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateProfilePic}`,
    },
  },
  enums,
};
