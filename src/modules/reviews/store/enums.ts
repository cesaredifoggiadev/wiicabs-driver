import constants from '@/modules/reviews/store/constants';


export interface Reviews{
    review: string
}


export interface ReviewsState {
  reviewsList: Reviews[] | null,
}

/**
 * PUBLIC ACTIONS, MUTATIONS AND GETTERS EXPOSED TO THE COMPONENTS
 */

const enums = {
  ACTIONS: {
    SetReviews: 'setReviews',
  },
  GETTERS: {
    GetReviews: 'getReviews',
  },
  MUTATIONS: {
    UpdateReviews: 'updateReviews',
  },
};

export default {
  namespaced: {
    ACTIONS: {
      SetReviews: `${constants.MODULE_NAME}/${enums.ACTIONS.SetReviews}`,
    },
    GETTERS: {
      GetReviews: `${constants.MODULE_NAME}/${enums.GETTERS.GetReviews}`,
    },
    MUTATIONS: {
      UpdateReviews: `${constants.MODULE_NAME}/${enums.MUTATIONS.UpdateReviews}`,
    },
  },
  enums,
};
