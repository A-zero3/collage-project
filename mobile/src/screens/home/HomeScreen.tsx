import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    Image,
    ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { ScreenContainer } from '../../components/ScreenContainer';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import type { HomeStackParamList } from '../../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    const { t } = useTranslation();
    const [query, setQuery] = useState('');

    const handleSearch = useCallback(() => {
        if (query.trim().length > 0) {
            navigation.navigate('RouteSearchResults', { query: query.trim() });
        }
    }, [query, navigation]);

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Top Branding Row */}
            <View style={styles.topRow}>
                <View style={styles.logoRow}>
                    <Image
                        source={require('../../../assets/icon.png')}
                        style={styles.smallLogo}
                        resizeMode="contain"
                    />
                    <Text style={styles.brandName}>SADAK SATHI</Text>
                </View>
                <TouchableOpacity style={styles.notifBtn}>
                    <Text style={styles.notifIcon}>🔔</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Hero Search Section */}
                <View style={styles.hero}>
                    <Text style={styles.heroTitle}>{t('home.heroTitle')}</Text>
                    <View style={styles.searchContainer}>
                        <Input
                            value={query}
                            onChangeText={setQuery}
                            placeholder={t('home.searchPlaceholder')}
                            returnKeyType="search"
                            onSubmitEditing={handleSearch}
                            containerStyle={styles.searchInput}
                            style={styles.searchText}
                        />
                        <TouchableOpacity style={styles.searchIconBtn} onPress={handleSearch}>
                            <Text style={styles.searchEmoji}>🔍</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Map Preview Card */}
                <Card style={styles.mapCard}>
                    <View style={styles.mapPlaceholder}>
                        <Text style={styles.mapLabel}>{t('home.liveTrafficMap')}</Text>
                        {/* Mock Map View */}
                        <Image
                            source={{ uri: 'https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/85.3145,27.7041,13,0/600x400?access_token=mock' }}
                            style={styles.mockMap}
                        />
                        <View style={styles.mapOverlay}>
                            <Badge label="Traffic: High" variant="danger" />
                            <TouchableOpacity
                                style={styles.viewMapBtn}
                                onPress={() => navigation.navigate('MapTab' as any)}
                            >
                                <Text style={styles.viewMapText}>{t('home.viewLiveMap')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Card>

                {/* Quick Actions */}
                <View style={styles.actionsGrid}>
                    <ActionTile
                        emoji="🚌"
                        label={t('home.findRoute')}
                        color={colors.primary}
                        onPress={() => {}}
                    />
                    <ActionTile
                        emoji="🚨"
                        label={t('home.reportIssue')}
                        color={colors.secondary}
                        onPress={() => navigation.navigate('ReportsTab' as any)}
                    />
                    <ActionTile
                        emoji="📰"
                        label={t('home.updates')}
                        color={colors.success}
                        onPress={() => navigation.navigate('EventsTab' as any)}
                    />
                    <ActionTile
                        emoji="⭐"
                        label={t('home.saved')}
                        color={colors.warning}
                        onPress={() => {}}
                    />
                </View>

                {/* Recent Updates */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>{t('home.recentUpdates')}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('EventsTab' as any)}>
                        <Text style={styles.seeAll}>{t('home.seeAll')}</Text>
                    </TouchableOpacity>
                </View>

                <Card style={styles.updateCard}>
                    <View style={styles.updateHeader}>
                        <Badge label={t('events.trafficAlert')} variant="danger" />
                        <Text style={styles.updateTime}>2m ago</Text>
                    </View>
                    <Text style={styles.updateText}>
                        Heavy congestion reported near Koteshwor. Expect 20 min delays.
                    </Text>
                </Card>
            </ScrollView>
        </View>
    );
}

function ActionTile({ emoji, label, color, onPress }: { emoji: string; label: string; color: string; onPress: () => void }) {
    return (
        <TouchableOpacity
            style={[styles.actionTile, { backgroundColor: color + '15' }]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[styles.tileIconCircle, { backgroundColor: color }]}>
                <Text style={styles.tileEmoji}>{emoji}</Text>
            </View>
            <Text style={[styles.tileLabel, { color }]}>{label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.surface },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        paddingTop: spacing.xl,
        paddingBottom: spacing.md,
        backgroundColor: colors.white,
    },
    logoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    smallLogo: {
        width: 32,
        height: 32,
    },
    brandName: {
        fontSize: typography.size.md,
        fontWeight: typography.weight.bold,
        color: colors.primary,
        letterSpacing: 1,
    },
    notifBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surfaceAlt,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notifIcon: { fontSize: 20 },
    scrollContent: { paddingBottom: spacing.xxl },
    hero: {
        padding: spacing.lg,
        backgroundColor: colors.white,
        borderBottomLeftRadius: radius.lg,
        borderBottomRightRadius: radius.lg,
        ...shadows.sm,
    },
    heroTitle: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.md,
        paddingRight: spacing.sm,
    },
    searchInput: { flex: 1, borderBottomWidth: 0 },
    searchText: { fontSize: typography.size.md },
    searchIconBtn: {
        padding: spacing.sm,
    },
    searchEmoji: { fontSize: 20 },
    mapCard: {
        margin: spacing.md,
        padding: 0,
        overflow: 'hidden',
        height: 200,
    },
    mapPlaceholder: { flex: 1 },
    mapLabel: {
        position: 'absolute',
        top: spacing.sm,
        left: spacing.sm,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.6)',
        color: colors.white,
        fontSize: typography.size.xs,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        fontWeight: typography.weight.bold,
    },
    mockMap: { width: '100%', height: '100%' },
    mapOverlay: {
        position: 'absolute',
        bottom: spacing.sm,
        left: spacing.sm,
        right: spacing.sm,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    viewMapBtn: {
        backgroundColor: colors.white,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
        ...shadows.sm,
    },
    viewMapText: {
        color: colors.primary,
        fontSize: typography.size.xs,
        fontWeight: typography.weight.bold,
    },
    actionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: spacing.md,
        gap: spacing.md,
    },
    actionTile: {
        width: '47%',
        padding: spacing.md,
        borderRadius: radius.lg,
        alignItems: 'center',
        gap: spacing.sm,
    },
    tileIconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.sm,
    },
    tileEmoji: { fontSize: 24 },
    tileLabel: {
        fontSize: typography.size.sm,
        fontWeight: typography.weight.bold,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        marginTop: spacing.sm,
        marginBottom: spacing.sm,
    },
    sectionTitle: {
        fontSize: typography.size.lg,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
    },
    seeAll: {
        fontSize: typography.size.sm,
        color: colors.primary,
        fontWeight: typography.weight.medium,
    },
    updateCard: {
        marginHorizontal: spacing.md,
        gap: spacing.sm,
    },
    updateHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    updateTime: {
        fontSize: typography.size.xs,
        color: colors.textMuted,
    },
    updateText: {
        fontSize: typography.size.sm,
        color: colors.textSecondary,
        lineHeight: 20,
    },
});
