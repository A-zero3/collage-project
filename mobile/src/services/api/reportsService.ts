import apiClient from './axiosInstance';
import type { Report, CreateReportPayload } from '../../types';

export const reportsApi = {
    getByUser: async (userId: string): Promise<Report[]> => {
        const res = await apiClient.get<Report[]>('/reports/', {
            params: { user_id: userId },
        });
        return res.data;
    },

    create: async (payload: CreateReportPayload): Promise<Report> => {
        const res = await apiClient.post<Report>('/reports/', payload);
        return res.data;
    },
};
