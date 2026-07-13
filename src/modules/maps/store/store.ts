import { Position } from '@capacitor/geolocation';
import { RootState } from "@/core/store";
import { useGenerateStore } from "@/core/functions/store.functions";

export interface MapState {
  coordinates: Position | null,
}

export const mapState : MapState = {
  coordinates: null,
}

export default useGenerateStore<MapState, RootState>(mapState);
