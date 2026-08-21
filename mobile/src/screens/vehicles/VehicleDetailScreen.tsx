import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useVehiclesStore } from '../../features/vehicles/store';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { ScreenContainer } from '../../components/ScreenContainer';
import { colors, spacing, typography } from '../../theme';
import type { HomeStackParamList } from '../../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'VehicleDetail'>;

export default function VehicleDetailScreen({ route }: Props) {
    const { vehicleId } = route.params;
    const { t } = useTranslation();
    const { selectedVehicle, loading, error, fetchVehicleById } = useVehiclesStore();

    useEffect(() => {
        fetchVehicleById(vehicleId);
    }, [vehicleId]);

    if (loading) {
        return <View style={styles.center}><ActivityIndicator color={colors.primary} size="large" /></View>;
    }
    if (error || !selectedVehicle) {
        return <View style={styles.center}><Text style={styles.errorText}>{t('common.error')}</Text></View>;
    }

    const v = selectedVehicle;
    const statusVariant = v.status === 'on_route' ? 'success' : v.status === 'stopped' ? 'warning' : 'neutral';
    const statusLabel = v.status === 'on_route' ? t('routeDetail.onRoute') :
        v.status === 'stopped' ? t('routeDetail.stopped') : t('routeDetail.offDuty');

    const etaMin = Math.round(v.eta_seconds / 60);

    return (
        <ScreenContainer scrollable>
            {/* Hero plate */}
            <View style={styles.plateHero}>
                <Text style={styles.busEmoji}>🚌</Text>
                <Text style={styles.plate}>{v.plate}</Text>
                <Badge label={statusLabel} variant={statusVariant} />
            </View>

            <Card style={styles.card}>
                <Row label={t('vehicleDetail.route')} value={`Route #${v.route_id}`} />
                <Row label={t('vehicleDetail.speed')} value={`${v.speed_kmh} ${t('vehicleDetail.kmh')}`} />
                <Row label={t('vehicleDetail.eta')} value={etaMin > 0 ? `${etaMin} min` : `${v.eta_seconds} sec`} />
                <Row label={t('vehicleDetail.bearing')} value={`${v.bearing}${t('vehicleDetail.degrees')}`} />
            </Card>

            <Card style={styles.card}>
                <Text style={styles.cardTitle}>{t('vehicleDetail.position')}</Text>
                <View style={styles.coords}>
                    <Text style={styles.coordText}>Lat: {v.lat.toFixed(5)}</Text>
                    <Text style={styles.coordText}>Lng: {v.lng.toFixed(5)}</Text>
                </View>
                <View style={styles.mapPlaceholder}>
                    <Text style={styles.mapPlaceholderText}>📍 Map view — see Live Map tab</Text>
                </View>
            </Card>
        </ScreenContainer>
    );
}

function Row({ label, value }: { label: string; value: string }) {
    return (
        <View style={styles.row}>
            <Text style={styles.rowLabel}>{label}</Text>
            <Text style={styles.rowValue}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    errorText: { color: colors.danger, fontSize: typography.size.md },
    plateHero: { alignItems: 'center', paddingVertical: spacing.xl, gap: spacing.sm },
    busEmoji: { fontSize: 60 },
    plate: { fontSize: typography.size.xxl, fontWeight: typography.weight.extrabold, color: colors.textPrimary, letterSpacing: 2 },
    card: { marginBottom: spacing.md, gap: spacing.sm },
    cardTitle: { fontSize: typography.size.md, fontWeight: typography.weight.bold, color: colors.textPrimary, marginBottom: spacing.sm },
    row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs },
    rowLabel: { fontSize: typography.size.md, color: colors.textSecondary },
    rowValue: { fontSize: typography.size.md, fontWeight: typography.weight.semibold, color: colors.textPrimary },
    coords: { flexDirection: 'row', gap: spacing.lg },
    coordText: { fontSize: typography.size.sm, color: colors.textSecondary },
    mapPlaceholder: {
        height: 120, backgroundColor: colors.surfaceAlt, borderRadius: 8,
        alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm,
    },
    mapPlaceholderText: { color: colors.textMuted, fontSize: typography.size.sm },
});
