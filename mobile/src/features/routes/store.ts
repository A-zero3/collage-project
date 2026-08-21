import { create } from 'zustand';
import { routesApi } from '../../services/api/routesService';
import type { Route, Vehicle } from '../../types';

interface RoutesState {
    routes: Route[];
    loading: boolean;
    error: string | null;
    selectedRoute: Route | null;
    routeVehicles: Vehicle[];
    vehiclesLoading: boolean;
    fetchRoutes: (query: string) => Promise<void>;
    fetchRouteById: (id: number) => Promise<void>;
    fetchRouteVehicles: (routeId: number) => Promise<void>;
    clearRoutes: () => void;
}

export const useRoutesStore = create<RoutesState>((set) => ({
    routes: [],
    loading: false,
    error: null,
    selectedRoute: null,
    routeVehicles: [],
    vehiclesLoading: false,

    fetchRoutes: async (query) => {
        set({ loading: true, error: null });
        try {
            const routes = await routesApi.search(query);
            set({ routes, loading: false });
        } catch (e) {
            set({ loading: false, error: (e as Error).message });
        }
    },

    fetchRouteById: async (id) => {
        set({ loading: true, error: null, selectedRoute: null });
        try {
            const route = await routesApi.getById(id);
            set({ selectedRoute: route, loading: false });
        } catch (e) {
            set({ loading: false, error: (e as Error).message });
        }
    },

    fetchRouteVehicles: async (routeId) => {
        set({ vehiclesLoading: true });
        try {
            const routeVehicles = await routesApi.getVehicles(routeId);
            set({ routeVehicles, vehiclesLoading: false });
        } catch (e) {
            set({ vehiclesLoading: false });
        }
    },

    clearRoutes: () => set({ routes: [], selectedRoute: null, routeVehicles: [] }),
}));
