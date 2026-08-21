import apiClient from './axiosInstance';
import type { Traffic } from '../../types';

export const trafficApi = {
    getAll: async (bbox?: string): Promise<Traffic[]> => {
        const params: Record<string, string> = {};
        if (bbox) params.bbox = bbox;
        const res = await apiClient.get<Traffic[]>('/traffic/', { params });
        return res.data;
    },
};
