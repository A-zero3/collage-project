/**
 * Typed API endpoint functions — routes service.
 * All functions return typed shapes from src/types/index.ts.
 */

import apiClient from './axiosInstance';
import type { Route, Vehicle } from '../../types';

export const routesApi = {
    search: async (query: string): Promise<Route[]> => {
        const res = await apiClient.get<Route[]>('/routes/', { params: { query } });
        return res.data;
    },

    getById: async (id: number): Promise<Route> => {
        const res = await apiClient.get<Route>(`/routes/${id}/`);
        return res.data;
    },

    getVehicles: async (routeId: number): Promise<Vehicle[]> => {
        const res = await apiClient.get<Vehicle[]>(`/routes/${routeId}/vehicles/`);
        return res.data;
    },
};
