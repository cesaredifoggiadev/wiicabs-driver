import { RootState } from '@/core/store';
import vuexDefinitions, { ReviewsState } from '@/modules/reviews/store/enums';
import { ActionContext } from 'vuex'



type ReviewsActionContext = ActionContext<ReviewsState, RootState>
export default{ 
    [vuexDefinitions.enums.ACTIONS.SetReviews]:
    async (context: ReviewsActionContext, ): Promise<void> => {
        // const profitsList = await ReviewsClient.getAllProfits();  // ATTENZIONE: ReviewsClient da errore perche non esiste ancora il service client che fa la chiamata axios
        // context.commit(vuexDefinitions.enums.MUTATIONS.UpdateReviews, profitsList.data.data);
    }
}