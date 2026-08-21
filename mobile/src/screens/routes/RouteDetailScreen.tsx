import React, { useEffect } from 'react';
import {
    View, Text, FlatList, StyleSheet, TouchableOpacity,
    ActivityIndicator, ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useRoutesStore } from '../../features/routes/store';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { ScreenContainer } from '../../components/ScreenContainer';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import type { HomeStackParamList, Vehicle, Stop } from '../../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'RouteDetail'>;

const formatEta = (seconds: number, t: ReturnType<typeof useTranslation>['t']): string => {
    if (seconds < 60) return t('routeDetail.etaSeconds', { seconds });
    return t('routeDetail.etaMinutes', { minutes: Math.round(seconds / 60) });
};

const statusVariant = (s: Vehicle['status']) => {
    if (s === 'on_route') return 'success';
    if (s === 'stopped') return 'warning';
    return 'neutral';
};

export default function RouteDetailScreen({ navigation, route }: Props) {
    const { routeId } = route.params;
    const { t, i18n } = useTranslation();
    const isNe = i18n.language === 'ne';
    const { selectedRoute, loading, error, routeVehicles, vehiclesLoading,
        fetchRouteById, fetchRouteVehicles } = useRoutesStore();

    useEffect(() => {
        fetchRouteById(routeId);
        fetchRouteVehicles(routeId);
    }, [routeId]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator color={colors.primary} size="large" />
            </View>
        );
    }
    if (error || !selectedRoute) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{t('common.error')}</Text>
            </View>
        );
    }

    return (
        <ScreenContainer scrollable refreshing={false}>
            {/* Route header */}
            <View style={[styles.routeHeader, { borderLeftColor: selectedRoute.color }]}>
                <Text style={styles.routeName}>{isNe ? selectedRoute.name_ne : selectedRoute.name}</Text>
                <Text style={styles.routeDesc}>{isNe ? selectedRoute.description_ne : selectedRoute.description}</Text>
                <View style={styles.routeMeta}>
                    <Badge label={`${selectedRoute.fare_npr} NPR`} variant="primary" />
                    <Badge label={t('routes.stopCount', { count: selectedRoute.stops.length })} variant="neutral" />
                </View>
            </View>

            {/* Stops */}
            <Text style={styles.sectionTitle}>{t('routeDetail.stops')}</Text>
            {selectedRoute.stops.map((stop: Stop, idx: number) => (
                <View key={stop.id} style={styles.stopRow}>
                    <View style={styles.stopIndicator}>
                        <View style={[styles.stopDot, { backgroundColor: selectedRoute.color }]} />
                        {idx < selectedRoute.stops.length - 1 && <View style={[styles.stopLine, { backgroundColor: selectedRoute.color }]} />}
                    </View>
                    <View style={styles.stopInfo}>
                        <Text style={styles.stopName}>{isNe ? stop.name_ne : stop.name}</Text>
                        <Text style={styles.stopSeq}>{stop.sequence}</Text>
                    </View>
                </View>
            ))}

            {/* Vehicles */}
            <Text style={styles.sectionTitle}>{t('routeDetail.vehicles')}</Text>
            {vehiclesLoading && <ActivityIndicator color={colors.primary} />}
            {!vehiclesLoading && routeVehicles.length === 0 && (
                <Text style={styles.emptyText}>{t('routeDetail.noVehicles')}</Text>
            )}
            {routeVehicles.map((v) => (
                <TouchableOpacity
                    key={v.id}
                    onPress={() => navigation.navigate('VehicleDetail', { vehicleId: v.id })}
                    activeOpacity={0.8}
                >
                    <Card style={styles.vehicleCard}>
                        <View style={styles.vehicleRow}>
                            <Text style={styles.vehiclePlate}>🚌  {v.plate}</Text>
                            <Badge
                                label={v.status === 'on_route' ? t('routeDetail.onRoute') :
                                    v.status === 'stopped' ? t('routeDetail.stopped') : t('routeDetail.offDuty')}
                                variant={statusVariant(v.status)}
                            />
                        </View>
                        <View style={styles.vehicleRow}>
                            <Text style={styles.vehicleEta}>{formatEta(v.eta_seconds, t)}</Text>
                            <Text style={styles.vehicleSpeed}>{v.speed_kmh} {t('vehicleDetail.kmh')}</Text>
                        </View>
                    </Card>
                </TouchableOpacity>
            ))}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    errorText: { color: colors.danger, fontSize: typography.size.md },
    routeHeader: {
        borderLeftWidth: 4, paddingLeft: spacing.md,
        marginBottom: spacing.lg, gap: spacing.sm,
    },
    routeName: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.textPrimary },
    routeDesc: { fontSize: typography.size.sm, color: colors.textSecondary, lineHeight: 18 },
    routeMeta: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
    sectionTitle: {
        fontSize: typography.size.lg, fontWeight: typography.weight.bold,
        color: colors.textPrimary, marginBottom: spacing.md, marginTop: spacing.md,
    },
    stopRow: { flexDirection: 'row', marginBottom: 2 },
    stopIndicator: { alignItems: 'center', width: 24, marginRight: spacing.sm },
    stopDot: { width: 12, height: 12, borderRadius: 6, marginTop: 6 },
    stopLine: { width: 2, flex: 1, marginTop: 2, opacity: 0.4 },
    stopInfo: { flexDirection: 'row', justifyContent: 'space-between', flex: 1, paddingBottom: spacing.md },
    stopName: { fontSize: typography.size.md, color: colors.textPrimary },
    stopSeq: { fontSize: typography.size.sm, color: colors.textMuted },
    vehicleCard: { marginBottom: spacing.sm, gap: spacing.sm },
    vehicleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    vehiclePlate: { fontSize: typography.size.md, fontWeight: typography.weight.semibold, color: colors.textPrimary },
    vehicleEta: { fontSize: typography.size.sm, color: colors.primary, fontWeight: typography.weight.medium },
    vehicleSpeed: { fontSize: typography.size.sm, color: colors.textSecondary },
    emptyText: { color: colors.textMuted, fontSize: typography.size.md, textAlign: 'center', padding: spacing.md },
});
