import { create } from 'zustand';
import { vehiclesApi } from '../../services/api/vehiclesService';
import type { Vehicle } from '../../types';

interface VehiclesState {
    selectedVehicle: Vehicle | null;
    loading: boolean;
    error: string | null;
    fetchVehicleById: (id: number) => Promise<void>;
}

export const useVehiclesStore = create<VehiclesState>((set) => ({
    selectedVehicle: null,
    loading: false,
    error: null,

    fetchVehicleById: async (id) => {
        set({ loading: true, error: null, selectedVehicle: null });
        try {
            const vehicle = await vehiclesApi.getById(id);
            set({ selectedVehicle: vehicle, loading: false });
        } catch (e) {
            set({ loading: false, error: (e as Error).message });
        }
    },
}));
