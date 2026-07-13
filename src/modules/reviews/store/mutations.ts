import vuexDefinitions, { ReviewsState, Reviews } from '@/modules/reviews/store/enums';

export default {
  [vuexDefinitions.enums.MUTATIONS.UpdateReviews](
    state: ReviewsState, 
    reviews: Reviews[]
  ): void {
    state.reviewsList = reviews;
  },
}