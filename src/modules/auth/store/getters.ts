import vuexDefinitions from '@/modules/auth/store/enums';

export default {
  [vuexDefinitions.enums.GETTERS.GetPhone]:
    (state: any | null) => state.phone || null,
  [vuexDefinitions.enums.GETTERS.GetUsername]:
    (state: any | null) => state.username || null,
  [vuexDefinitions.enums.GETTERS.GetToken]:
    (state: any | null) => state.token || null,
  [vuexDefinitions.enums.GETTERS.GetErrorProfile]:
    (state: any | null) => state.errorProfile || null,
  [vuexDefinitions.enums.GETTERS.GetDisabledNext]:
    (state: any | null) => state.disabledNext || null,
  [vuexDefinitions.enums.GETTERS.GetLoading]:
    (state: any | null) => state.loading || null,
  [vuexDefinitions.enums.GETTERS.GetAuthUser]:
    (state: any | null) => state.authUser || null,
};
