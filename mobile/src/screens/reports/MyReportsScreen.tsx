import React, { useEffect } from 'react';
import {
    View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useReportsStore } from '../../features/reports/store';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { ScreenContainer } from '../../components/ScreenContainer';
import { colors, spacing, typography } from '../../theme';
import type { Report, IssueCategory, ReportStatus } from '../../types';

const MOCK_USER_ID = 'mock_user';

const CATEGORY_EMOJI: Record<IssueCategory, string> = {
    congestion: '🚗', accident: '💥', road_damage: '🕳️', construction: '🚧', flooding: '🌊',
};

export default function MyReportsScreen() {
    const { t } = useTranslation();
    const { reports, loading, error, fetchMyReports } = useReportsStore();

    useEffect(() => {
        fetchMyReports(MOCK_USER_ID);
    }, []);

    const renderItem = ({ item }: { item: Report }) => {
        const statusVariant = item.status as ReportStatus;
        const statusLabel = t(`myReports.status.${item.status}`);
        const date = new Date(item.created_at).toLocaleDateString();

        return (
            <Card style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.categoryEmoji}>{CATEGORY_EMOJI[item.category]}</Text>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.categoryLabel}>{t(`report.categories.${item.category}`)}</Text>
                        <Text style={styles.date}>{date}</Text>
                    </View>
                    <Badge label={statusLabel} variant={statusVariant} />
                </View>
                <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
                <Text style={styles.coords}>📍 {item.lat.toFixed(4)}, {item.lng.toFixed(4)}</Text>
            </Card>
        );
    };

    return (
        <ScreenContainer scrollable={false} noPadding>
            {loading && (
                <View style={styles.center}>
                    <ActivityIndicator color={colors.primary} size="large" />
                </View>
            )}
            {error && !loading && (
                <View style={styles.center}>
                    <Text style={styles.errorText}>{t('common.error')}</Text>
                </View>
            )}
            {!loading && !error && reports.length === 0 && (
                <View style={styles.center}>
                    <Text style={styles.emptyEmoji}>📋</Text>
                    <Text style={styles.emptyText}>{t('myReports.empty')}</Text>
                </View>
            )}
            {!loading && reports.length > 0 && (
                <FlatList
                    data={reports}
                    keyExtractor={(r) => r.id}
                    contentContainerStyle={styles.list}
                    renderItem={renderItem}
                />
            )}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
    emptyEmoji: { fontSize: 56, marginBottom: spacing.md },
    emptyText: { color: colors.textSecondary, fontSize: typography.size.md, textAlign: 'center' },
    errorText: { color: colors.danger, fontSize: typography.size.md },
    list: { padding: spacing.md, gap: spacing.md },
    card: { gap: spacing.sm },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    categoryEmoji: { fontSize: 28 },
    categoryLabel: { fontSize: typography.size.md, fontWeight: typography.weight.semibold, color: colors.textPrimary },
    date: { fontSize: typography.size.xs, color: colors.textMuted, marginTop: 2 },
    description: { fontSize: typography.size.sm, color: colors.textSecondary, lineHeight: 18 },
    coords: { fontSize: typography.size.xs, color: colors.textMuted },
});
