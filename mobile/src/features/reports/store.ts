import { create } from 'zustand';
import { reportsApi } from '../../services/api/reportsService';
import type { Report, CreateReportPayload } from '../../types';

interface ReportsState {
    reports: Report[];
    loading: boolean;
    submitting: boolean;
    error: string | null;
    submitSuccess: boolean;
    fetchMyReports: (userId: string) => Promise<void>;
    submitReport: (payload: CreateReportPayload) => Promise<Report | null>;
    resetSubmitState: () => void;
}

export const useReportsStore = create<ReportsState>((set) => ({
    reports: [],
    loading: false,
    submitting: false,
    error: null,
    submitSuccess: false,

    fetchMyReports: async (userId) => {
        set({ loading: true, error: null });
        try {
            const reports = await reportsApi.getByUser(userId);
            set({ reports, loading: false });
        } catch (e) {
            set({ loading: false, error: (e as Error).message });
        }
    },

    submitReport: async (payload) => {
        set({ submitting: true, error: null, submitSuccess: false });
        try {
            const report = await reportsApi.create(payload);
            set((state) => ({
                reports: [report, ...state.reports],
                submitting: false,
                submitSuccess: true,
            }));
            return report;
        } catch (e) {
            set({ submitting: false, error: (e as Error).message, submitSuccess: false });
            return null;
        }
    },

    resetSubmitState: () => set({ submitSuccess: false, error: null }),
}));
