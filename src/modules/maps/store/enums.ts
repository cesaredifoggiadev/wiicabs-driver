import { useGenerateEnums } from "@/core/functions/store.functions";
import constants from '@/modules/maps/store/constants';
import { mapState } from "./store";
/**
 * PUBLIC ACTIONS, MUTATIONS AND GETTERS EXPOSED TO THE COMPONENTS
 */
export default useGenerateEnums(mapState, constants.MODULE_NAME);