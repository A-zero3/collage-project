import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Alert } from 'react-native';
import * as Location from 'expo-location';
import { useTranslation } from 'react-i18next';
import { useTrafficStore } from '../../features/traffic/store';
import { useRoutesStore } from '../../features/routes/store';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Badge } from '../../components/Badge';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import { MAP_TILE_URL, DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from '../../utils/mapConfig';
import type { Traffic, Vehicle, IssueCategory } from '../../types';

// MapLibre import — wraps in try/catch for environments where native modules aren't linked
let MapLibreGL: typeof import('@maplibre/maplibre-react-native') | null = null;
try {
    MapLibreGL = require('@maplibre/maplibre-react-native');
} catch (_) {
    MapLibreGL = null;
}

const CATEGORY_EMOJI: Record<IssueCategory, string> = {
    congestion: '🚗',
    accident: '💥',
    road_damage: '🕳️',
    construction: '🚧',
    flooding: '🌊',
};

export default function LiveMapScreen() {
    const { t } = useTranslation();
    const { items: trafficItems, fetchTraffic } = useTrafficStore();
    const { routeVehicles, fetchRouteVehicles } = useRoutesStore();
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [showVehicles, setShowVehicles] = useState(true);
    const [showTraffic, setShowTraffic] = useState(true);

    useEffect(() => {
        fetchTraffic();
        fetchRouteVehicles(1); // load vehicles for route 1 as demo
        (async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;
            const loc = await Location.getCurrentPositionAsync({});
            setUserLocation({ lat: loc.coords.latitude, lng: loc.coords.longitude });
        })();
    }, []);

    // Fallback view when MapLibre native module isn't available (e.g., Expo Go without dev client)
    const MapFallback = () => (
        <View style={styles.mapFallback}>
            <Text style={styles.mapFallbackEmoji}>🗺️</Text>
            <Text style={styles.mapFallbackTitle}>{t('map.loadingMap')}</Text>
            <Text style={styles.mapFallbackSub}>
                MapLibre requires expo-dev-client.{'\n'}Tile source: openfreemap.org
            </Text>
            <View style={styles.mockMarkers}>
                <Text style={styles.mockMarkersTitle}>Kathmandu Valley — Mock Vehicles</Text>
                {routeVehicles.map((v) => (
                    <View key={v.id} style={styles.mockMarkerRow}>
                        <Text style={styles.mockMarkerText}>🚌 {v.plate}</Text>
                        <Badge label={`${Math.round(v.eta_seconds / 60)} min`} variant="primary" />
                    </View>
                ))}
                <Text style={[styles.mockMarkersTitle, { marginTop: spacing.md }]}>
                    Active Road Issues
                </Text>
                {trafficItems.map((item) => (
                    <View key={item.id} style={styles.mockMarkerRow}>
                        <Text style={styles.mockMarkerText}>
                            {CATEGORY_EMOJI[item.category]} {item.description.slice(0, 40)}…
                        </Text>
                        <Badge
                            label={item.severity}
                            variant={item.severity === 'high' ? 'danger' : item.severity === 'medium' ? 'warning' : 'neutral'}
                        />
                    </View>
                ))}
            </View>
        </View>
    );

    const renderMap = () => {
        if (!MapLibreGL) return <MapFallback />;
        const { MapView, Camera, MarkerView, UserLocation: UL } = MapLibreGL;
        return (
            <MapView
                style={styles.map}
                // @ts-ignore - type mismatch in library wrapper
                styleURL={MAP_TILE_URL}
                logoEnabled={false}
                attributionEnabled
            >
                <Camera
                    zoomLevel={DEFAULT_MAP_ZOOM}
                    centerCoordinate={DEFAULT_MAP_CENTER}
                />
                <UL visible showsUserHeadingIndicator />

                {showVehicles && routeVehicles.map((v) => (
                    <MarkerView key={`v-${v.id}`} coordinate={[v.lng, v.lat]}>
                        <View style={styles.vehicleMarker}><Text>🚌</Text></View>
                    </MarkerView>
                ))}

                {showTraffic && trafficItems.map((item) => (
                    <MarkerView key={`t-${item.id}`} coordinate={[item.lng, item.lat]}>
                        <View style={styles.trafficMarker}><Text>{CATEGORY_EMOJI[item.category]}</Text></View>
                    </MarkerView>
                ))}
            </MapView>
        );
    };

    return (
        <View style={styles.root}>
            {renderMap()}

            {/* Layer toggles overlay */}
            <View style={styles.togglePanel}>
                <TouchableOpacity
                    style={[styles.toggle, showVehicles && styles.toggleActive]}
                    onPress={() => setShowVehicles((v) => !v)}
                >
                    <Text style={styles.toggleText}>🚌 {t('map.vehicles')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.toggle, showTraffic && styles.toggleActive]}
                    onPress={() => setShowTraffic((v) => !v)}
                >
                    <Text style={styles.toggleText}>⚠️ {t('map.traffic')}</Text>
                </TouchableOpacity>
            </View>

            {/* Location status */}
            {userLocation && (
                <View style={styles.locationPill}>
                    <Text style={styles.locationText}>
                        📍 {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.surface },
    map: { flex: 1 },
    vehicleMarker: {
        backgroundColor: colors.white, borderRadius: 20, padding: 4,
        ...shadows.sm, borderWidth: 1, borderColor: colors.primary,
    },
    trafficMarker: {
        backgroundColor: colors.white, borderRadius: 20, padding: 4,
        ...shadows.sm, borderWidth: 1, borderColor: colors.danger,
    },
    togglePanel: {
        position: 'absolute', top: spacing.md, right: spacing.md,
        gap: spacing.sm,
    },
    toggle: {
        backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: radius.md,
        paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
        ...shadows.sm, borderWidth: 1, borderColor: colors.border,
    },
    toggleActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    toggleText: { fontSize: typography.size.sm, fontWeight: typography.weight.medium, color: colors.textPrimary },
    locationPill: {
        position: 'absolute', bottom: spacing.xl, alignSelf: 'center',
        backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: radius.full,
        paddingVertical: spacing.xs, paddingHorizontal: spacing.md,
        ...shadows.sm,
    },
    locationText: { fontSize: typography.size.xs, color: colors.textSecondary },
    // Fallback styles
    mapFallback: {
        flex: 1, backgroundColor: '#EEF2FF', alignItems: 'center',
        justifyContent: 'flex-start', padding: spacing.xl,
    },
    mapFallbackEmoji: { fontSize: 64, marginBottom: spacing.md },
    mapFallbackTitle: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.primary },
    mapFallbackSub: { fontSize: typography.size.sm, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.xl },
    mockMarkers: { width: '100%', gap: spacing.sm },
    mockMarkersTitle: { fontSize: typography.size.md, fontWeight: typography.weight.bold, color: colors.textPrimary },
    mockMarkerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.sm, padding: spacing.sm },
    mockMarkerText: { fontSize: typography.size.sm, color: colors.textPrimary, flex: 1, marginRight: spacing.sm },
});
