
import vuexDefinitions, { ReviewsState } from '@/modules/reviews/store/enums';

export default {
  [vuexDefinitions.enums.GETTERS.GetReviews]:
    (state: ReviewsState) => state.reviewsList,
};
