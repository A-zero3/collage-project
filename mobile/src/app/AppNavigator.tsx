import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../features/auth/store';

// Screens
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import HomeScreen from '../screens/home/HomeScreen';
import RouteSearchResultsScreen from '../screens/routes/RouteSearchResultsScreen';
import RouteDetailScreen from '../screens/routes/RouteDetailScreen';
import VehicleDetailScreen from '../screens/vehicles/VehicleDetailScreen';
import LiveMapScreen from '../screens/map/LiveMapScreen';
import EventsScreen from '../screens/events/EventsScreen';
import ReportIssueScreen from '../screens/reports/ReportIssueScreen';
import MyReportsScreen from '../screens/reports/MyReportsScreen';
import ProfileScreen from '../screens/settings/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import AboutUsScreen from '../screens/settings/AboutUsScreen';

import { colors, typography } from '../theme';
import type {
    RootStackParamList,
    AuthStackParamList,
    HomeStackParamList,
    MapStackParamList,
    EventsStackParamList,
    ReportStackParamList,
    SettingsStackParamList,
    MainTabParamList,
} from '../types';

const Root = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const MapStack = createNativeStackNavigator<MapStackParamList>();
const EventsStack = createNativeStackNavigator<EventsStackParamList>();
const ReportStack = createNativeStackNavigator<ReportStackParamList>();
const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

const screenOptions = {
    headerStyle: { backgroundColor: colors.primary },
    headerTintColor: colors.white,
    headerTitleStyle: { fontWeight: typography.weight.bold } as const,
};

function AuthNavigator() {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name="Login" component={LoginScreen} />
            <AuthStack.Screen name="SignUp" component={SignUpScreen} />
        </AuthStack.Navigator>
    );
}

function HomeNavigator() {
    const { t } = useTranslation();
    return (
        <HomeStack.Navigator screenOptions={screenOptions}>
            <HomeStack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <HomeStack.Screen name="RouteSearchResults" component={RouteSearchResultsScreen} options={{ title: t('routes.searchResults'), headerShown: false }} />
            <HomeStack.Screen name="RouteDetail" component={RouteDetailScreen} options={{ title: t('routeDetail.title') }} />
            <HomeStack.Screen name="VehicleDetail" component={VehicleDetailScreen} options={{ title: t('vehicleDetail.title') }} />
        </HomeStack.Navigator>
    );
}

function MapNavigator() {
    const { t } = useTranslation();
    return (
        <MapStack.Navigator screenOptions={screenOptions}>
            <MapStack.Screen name="LiveMap" component={LiveMapScreen} options={{ title: t('map.title') }} />
        </MapStack.Navigator>
    );
}

function EventsNavigator() {
    return (
        <EventsStack.Navigator screenOptions={{ headerShown: false }}>
            <EventsStack.Screen name="Events" component={EventsScreen} />
        </EventsStack.Navigator>
    );
}

function ReportNavigator() {
    const { t } = useTranslation();
    return (
        <ReportStack.Navigator screenOptions={screenOptions}>
            <ReportStack.Screen name="ReportIssue" component={ReportIssueScreen} options={{ title: t('report.title') }} />
            <ReportStack.Screen name="MyReports" component={MyReportsScreen} options={{ title: t('myReports.title') }} />
        </ReportStack.Navigator>
    );
}

function SettingsNavigator() {
    const { t } = useTranslation();
    return (
        <SettingsStack.Navigator screenOptions={screenOptions}>
            <SettingsStack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
            <SettingsStack.Screen name="Settings" component={SettingsScreen} options={{ title: t('settings.title') }} />
            <SettingsStack.Screen name="AboutUs" component={AboutUsScreen} options={{ title: 'About Us' }} />
        </SettingsStack.Navigator>
    );
}

function MainTabs() {
    const { t } = useTranslation();
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarStyle: {
                    borderTopColor: colors.border,
                    backgroundColor: colors.white,
                    height: 60,
                    paddingBottom: 10,
                },
                tabBarLabelStyle: { fontSize: typography.size.xs, fontWeight: typography.weight.medium },
                tabBarIcon: ({ focused, color }) => {
                    const icons: Record<string, string> = {
                        HomeTab: '🏠',
                        MapTab: '🗺️',
                        EventsTab: '📰',
                        ReportsTab: '📋',
                        SettingsTab: '👤',
                    };
                    return <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.6 }}>{icons[route.name]}</Text>;
                },
            })}
        >
            <Tab.Screen name="HomeTab" component={HomeNavigator} options={{ title: t('home.title') }} />
            <Tab.Screen name="MapTab" component={MapNavigator} options={{ title: t('map.title') }} />
            <Tab.Screen name="EventsTab" component={EventsNavigator} options={{ title: 'Events' }} />
            <Tab.Screen name="ReportsTab" component={ReportNavigator} options={{ title: 'Reports' }} />
            <Tab.Screen name="SettingsTab" component={SettingsNavigator} options={{ title: 'Profile' }} />
        </Tab.Navigator>
    );
}

interface AppNavigatorProps {
    showOnboarding: boolean;
}

export default function AppNavigator({ showOnboarding }: AppNavigatorProps) {
    const { isAuthenticated } = useAuthStore();

    return (
        <Root.Navigator screenOptions={{ headerShown: false }}>
            {showOnboarding ? (
                <Root.Screen name="Onboarding" component={OnboardingScreen} />
            ) : null}
            {!isAuthenticated ? (
                <Root.Screen name="Auth" component={AuthNavigator} />
            ) : (
                <Root.Screen name="MainApp" component={MainTabs} />
            )}
        </Root.Navigator>
    );
}
