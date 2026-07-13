import constants from '@/modules/notification/store/constants';

/**
 * PUBLIC ACTIONS, MUTATIONS AND GETTERS EXPOSED TO THE COMPONENTS
 */
const enums = {
  ACTIONS: {
    setAllNotification: 'setAllNotification',
    readAllNotification: 'ReadAllNotification',
  },
  GETTERS: {
    getAllNotification: 'getAllNotification', 
    GetLoading: 'GetLoading',
  },
  MUTATIONS: {
    updateAllNotification: 'updateAllNotification',
  },
};
export default {
  namespaced: {
    ACTIONS: {
      ReadAllNotification: `${constants.MODULE_NAME}/${enums.ACTIONS.readAllNotification}`,
      SetAllNotification: `${constants.MODULE_NAME}/${enums.ACTIONS.setAllNotification}`,
    },
    GETTERS: {
      GetAllNotification: `${constants.MODULE_NAME}/${enums.GETTERS.getAllNotification}`,
      GetLoading: `${constants.MODULE_NAME}/${enums.GETTERS.GetLoading}`   
    },
    MUTATIONS: {
      UpdateAllNotification: `${constants.MODULE_NAME}/${enums.MUTATIONS.updateAllNotification}`,   
    },
  },
  enums,
};
