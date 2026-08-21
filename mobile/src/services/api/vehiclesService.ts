import apiClient from './axiosInstance';
import type { Vehicle } from '../../types';

export const vehiclesApi = {
    getById: async (id: number): Promise<Vehicle> => {
        const res = await apiClient.get<Vehicle>(`/vehicles/${id}/`);
        return res.data;
    },
};
