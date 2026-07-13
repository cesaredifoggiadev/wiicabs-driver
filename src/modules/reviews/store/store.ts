import { ReviewsState } from '@/modules/reviews/store/enums';
import actions from '@/modules/reviews/store/actions';
import getters from '@/modules/reviews/store/getters';
import mutations from '@/modules/reviews/store/mutations';
import { InjectionKey } from 'vue';
import { Store } from 'vuex';


export const reviewsState = {
  reviewsList: []
}

export const key: InjectionKey<Store<ReviewsState>> = Symbol()

export default ({
  state: (): ReviewsState => (reviewsState),
  getters: {
    ...getters,
  },
  mutations: {
    ...mutations,
  },
  actions: {
    ...actions,
  },
})
