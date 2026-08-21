import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useRoutesStore } from '../../features/routes/store';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { ScreenContainer } from '../../components/ScreenContainer';
import { colors, spacing, typography, radius } from '../../theme';
import type { HomeStackParamList, Route } from '../../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'RouteSearchResults'>;

export default function RouteSearchResultsScreen({ navigation, route }: Props) {
    const { query } = route.params;
    const { t, i18n } = useTranslation();
    const { routes, loading, error, fetchRoutes } = useRoutesStore();
    const isNe = i18n.language === 'ne';

    useEffect(() => {
        fetchRoutes(query);
    }, [query]);

    const renderItem = ({ item }: { item: Route }) => (
        <TouchableOpacity onPress={() => navigation.navigate('RouteDetail', { routeId: item.id })} activeOpacity={0.8}>
            <Card style={styles.card}>
                <View style={styles.cardHeader}>
                    <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                    <Text style={styles.routeName} numberOfLines={1}>
                        {isNe ? item.name_ne : item.name}
                    </Text>
                </View>
                <Text style={styles.desc} numberOfLines={2}>
                    {isNe ? item.description_ne : item.description}
                </Text>
                <View style={styles.meta}>
                    <Badge label={t('routes.stopCount', { count: item.stops.length })} variant="primary" />
                    <Text style={styles.fare}>
                        {item.fare_npr} {t('routes.npr')}
                    </Text>
                </View>
            </Card>
        </TouchableOpacity>
    );

    return (
        <ScreenContainer scrollable={false} noPadding>
            <View style={styles.header}>
                <Text style={styles.heading}>{t('routes.searchResults')}</Text>
                <Text style={styles.queryText}>"{query}"</Text>
            </View>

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
            {!loading && !error && routes.length === 0 && (
                <View style={styles.center}>
                    <Text style={styles.emptyText}>{t('routes.noResults', { query })}</Text>
                </View>
            )}
            {!loading && routes.length > 0 && (
                <FlatList
                    data={routes}
                    keyExtractor={(r) => String(r.id)}
                    contentContainerStyle={styles.list}
                    renderItem={renderItem}
                />
            )}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
        paddingBottom: spacing.lg,
    },
    heading: { color: colors.white, fontSize: typography.size.xl, fontWeight: typography.weight.bold },
    queryText: { color: 'rgba(255,255,255,0.75)', fontSize: typography.size.md, marginTop: 2 },
    list: { padding: spacing.md, gap: spacing.md },
    card: { gap: spacing.sm },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    colorDot: { width: 12, height: 12, borderRadius: 6 },
    routeName: { flex: 1, fontSize: typography.size.md, fontWeight: typography.weight.bold, color: colors.textPrimary },
    desc: { fontSize: typography.size.sm, color: colors.textSecondary, lineHeight: 18 },
    meta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
    fare: { fontSize: typography.size.sm, color: colors.success, fontWeight: typography.weight.semibold },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
    emptyText: { color: colors.textSecondary, fontSize: typography.size.md, textAlign: 'center' },
    errorText: { color: colors.danger, fontSize: typography.size.md },
});
