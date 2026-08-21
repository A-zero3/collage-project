import { create } from 'zustand';
import type { Event } from '../../types';

interface EventsState {
    events: Event[];
    loading: boolean;
    error: string | null;
    fetchEvents: (category?: string) => Promise<void>;
}

export const useEventsStore = create<EventsState>((set) => ({
    events: [],
    loading: false,
    error: null,

    fetchEvents: async (category) => {
        set({ loading: true, error: null });
        try {
            // Mock API delay
            await new Promise((resolve) => setTimeout(resolve, 800));

            const mockEvents: Event[] = [
                {
                    id: 'evt-1',
                    user: {
                        id: 'u-1',
                        full_name: 'Anup Sharma',
                        photo_url: 'https://i.pravatar.cc/150?u=anup',
                    },
                    category: 'traffic',
                    title: 'Chabahil-Chowk: Heavy Congestion',
                    description: 'An emergency pipeline repair has blocked one lane heading to Boudha. Expect delays of 20-30 mins.',
                    image_url: 'https://images.unsplash.com/photo-1545147986-a9d6f210df77?q=80&w=500&auto=format&fit=crop',
                    likes: 24,
                    comments_count: 5,
                    created_at: '2026-08-21T10:00:00Z',
                    is_urgent: true,
                },
                {
                    id: 'evt-2',
                    user: {
                        id: 'u-2',
                        full_name: 'Niranjan Thapa',
                        photo_url: 'https://i.pravatar.cc/150?u=niranjan',
                    },
                    category: 'road_issue',
                    title: 'Huge Pothole near Gwarko Flyover',
                    description: 'Major hazard for two-wheelers right at the descent of the Gwarko flyover structure. Please drive carefully!',
                    image_url: 'https://images.unsplash.com/photo-1596739040847-2c131a38196d?q=80&w=500&auto=format&fit=crop',
                    likes: 12,
                    comments_count: 3,
                    created_at: '2026-08-21T09:15:00Z',
                }
            ];

            set({
                events: category ? mockEvents.filter(e => e.category === category) : mockEvents,
                loading: false
            });
        } catch (e) {
            set({ loading: false, error: 'Failed to fetch events' });
        }
    },
}));
