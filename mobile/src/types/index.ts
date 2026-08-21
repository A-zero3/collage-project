/**
 * Shared TypeScript types — mirror DRF serializer fields exactly.
 * Field names must match backend/api/serializers.py 1:1.
 * Phase 2: extend with User, Auth types when authentication is added.
 */

// ── Primitives ────────────────────────────────────────────────────────────────

export interface Stop {
    id: number;
    name: string;
    name_ne: string;
    lat: number;
    lng: number;
    sequence: number;
}

export interface Route {
    id: number;
    name: string;
    name_ne: string;
    description: string;
    description_ne: string;
    stops: Stop[];
    fare_npr: number;
    color: string;
}

export type VehicleStatus = 'on_route' | 'stopped' | 'off_duty';

export interface Vehicle {
    id: number;
    plate: string;
    route_id: number;
    lat: number;
    lng: number;
    bearing: number;
    speed_kmh: number;
    eta_seconds: number;
    status: VehicleStatus;
}

export type IssueCategory =
    | 'congestion'
    | 'accident'
    | 'road_damage'
    | 'construction'
    | 'flooding';

export type Severity = 'low' | 'medium' | 'high';

export interface Traffic {
    id: number;
    category: IssueCategory;
    description: string;
    description_ne: string;
    lat: number;
    lng: number;
    severity: Severity;
    reported_at: string;
}

export type ReportStatus = 'pending' | 'verified' | 'rejected';

export interface Report {
    id: string;
    user_id: string;
    category: IssueCategory;
    description: string;
    description_ne: string;
    lat: number;
    lng: number;
    status: ReportStatus;
    created_at: string;
    photo_url: string | null;
}

export interface User {
    id: string;
    full_name: string;
    email: string;
    phone: string;
    photo_url: string | null;
    member_since: string;
    stats: {
        trips: number;
        reports: number;
        posts: number;
    };
}

export interface Event {
    id: string;
    user: {
        id: string;
        full_name: string;
        photo_url: string | null;
    };
    category: 'traffic' | 'road_issue' | 'community';
    title: string;
    description: string;
    image_url: string | null;
    likes: number;
    comments_count: number;
    created_at: string;
    is_urgent?: boolean;
}

// ── API input types ───────────────────────────────────────────────────────────

export interface CreateReportPayload {
    user_id?: string;
    category: IssueCategory;
    description: string;
    description_ne?: string;
    lat: number;
    lng: number;
    photo_url?: string | null;
}

// ── Navigation param lists ────────────────────────────────────────────────────

export type RootStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
    MainApp: undefined;
};

export type AuthStackParamList = {
    Login: undefined;
    SignUp: undefined;
};

export type HomeStackParamList = {
    Home: undefined;
    RouteSearchResults: { query: string };
    RouteDetail: { routeId: number };
    VehicleDetail: { vehicleId: number; stopId?: number };
};

export type MapStackParamList = {
    LiveMap: { routeId?: number } | undefined;
};

export type EventsStackParamList = {
    Events: undefined;
};

export type ReportStackParamList = {
    MyReports: undefined;
    ReportIssue: { lat?: number; lng?: number };
};

export type SettingsStackParamList = {
    Profile: undefined;
    Settings: undefined;
    AboutUs: undefined;
};

export type MainTabParamList = {
    HomeTab: undefined;
    MapTab: undefined;
    EventsTab: undefined;
    ReportsTab: undefined;
    SettingsTab: undefined;
};
