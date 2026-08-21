import { create } from 'zustand';
import { trafficApi } from '../../services/api/trafficService';
import type { Traffic } from '../../types';

interface TrafficState {
    items: Traffic[];
    loading: boolean;
    error: string | null;
    fetchTraffic: (bbox?: string) => Promise<void>;
}

export const useTrafficStore = create<TrafficState>((set) => ({
    items: [],
    loading: false,
    error: null,

    fetchTraffic: async (bbox) => {
        set({ loading: true, error: null });
        try {
            const items = await trafficApi.getAll(bbox);
            set({ items, loading: false });
        } catch (e) {
            set({ loading: false, error: (e as Error).message });
        }
    },
}));
