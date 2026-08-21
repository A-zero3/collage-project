import { create } from 'zustand';
import type { User } from '../../types';

interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (phone: string, password: string) => Promise<boolean>;
    signUp: (data: any) => Promise<boolean>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,

    login: async (phone, password) => {
        set({ loading: true, error: null });
        try {
            // Mock login delay
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Mock successful login
            const mockUser: User = {
                id: '1',
                full_name: 'Bikram Adhikari',
                email: 'bikram@gmail.com',
                phone: phone,
                photo_url: 'https://i.pravatar.cc/150?u=bikram',
                member_since: 'Jan 2024',
                stats: {
                    trips: 34,
                    reports: 12,
                    posts: 420
                }
            };

            set({ isAuthenticated: true, user: mockUser, loading: false });
            return true;
        } catch (e) {
            set({ loading: false, error: 'Login failed' });
            return false;
        }
    },

    signUp: async (data) => {
        set({ loading: true, error: null });
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            const mockUser: User = {
                id: '2',
                full_name: data.full_name,
                email: data.email,
                phone: data.phone,
                photo_url: null,
                member_since: 'Aug 2026',
                stats: {
                    trips: 0,
                    reports: 0,
                    posts: 0
                }
            };
            set({ isAuthenticated: true, user: mockUser, loading: false });
            return true;
        } catch (e) {
            set({ loading: false, error: 'Signup failed' });
            return false;
        }
    },

    logout: () => set({ isAuthenticated: false, user: null }),
}));
