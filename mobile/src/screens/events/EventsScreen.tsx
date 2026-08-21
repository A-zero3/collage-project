import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    ActivityIndicator,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useEventsStore } from '../../features/events/store';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import type { Event } from '../../types';

const CATEGORIES = [
    { id: 'all', label: 'All Updates' },
    { id: 'traffic', label: 'Traffic' },
    { id: 'road_issue', label: 'Road Issues' },
];

export default function EventsScreen() {
    const { t } = useTranslation();
    const { events, loading, fetchEvents } = useEventsStore();
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        fetchEvents(activeTab === 'all' ? undefined : activeTab);
    }, [activeTab]);

    const renderEventItem = ({ item }: { item: Event }) => (
        <Card style={styles.eventCard}>
            <View style={styles.eventHeader}>
                <Image source={{ uri: item.user.photo_url || '' }} style={styles.userAvatar} />
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>{item.user.full_name}</Text>
                    <Text style={styles.timeAgo}>10m ago</Text>
                </View>
                {item.is_urgent && (
                    <Badge label={t('events.trafficAlert')} variant="danger" />
                )}
            </View>

            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventDesc}>{item.description}</Text>

            {item.image_url && (
                <Image source={{ uri: item.image_url }} style={styles.eventImage} resizeMode="cover" />
            )}

            <View style={styles.eventFooter}>
                <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>❤️ {item.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>💬 {item.comments_count} Comments</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>🔗 Share</Text>
                </TouchableOpacity>
            </View>
        </Card>
    );

    return (
        <ScreenContainer noPadding>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Events & Updates</Text>
            </View>

            <View style={styles.tabBar}>
                {CATEGORIES.map((cat) => (
                    <TouchableOpacity
                        key={cat.id}
                        style={[styles.tab, activeTab === cat.id && styles.activeTab]}
                        onPress={() => setActiveTab(cat.id)}
                    >
                        <Text style={[styles.tabText, activeTab === cat.id && styles.activeTabText]}>
                            {cat.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={events}
                    renderItem={renderEventItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
        paddingBottom: spacing.sm,
        backgroundColor: colors.white,
    },
    headerTitle: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
    },
    tabBar: {
        flexDirection: 'row',
        paddingHorizontal: spacing.md,
        gap: spacing.sm,
        marginBottom: spacing.sm,
        backgroundColor: colors.white,
        paddingBottom: spacing.sm,
    },
    tab: {
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.md,
        borderRadius: radius.full,
        backgroundColor: colors.surfaceAlt,
    },
    activeTab: {
        backgroundColor: colors.primary,
    },
    tabText: {
        fontSize: typography.size.sm,
        color: colors.textSecondary,
        fontWeight: typography.weight.medium,
    },
    activeTabText: {
        color: colors.white,
    },
    listContent: {
        padding: spacing.md,
        gap: spacing.md,
    },
    eventCard: {
        padding: spacing.md,
        gap: spacing.sm,
    },
    eventHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    userAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surfaceAlt,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: typography.size.md,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
    },
    timeAgo: {
        fontSize: typography.size.xs,
        color: colors.textMuted,
    },
    eventTitle: {
        fontSize: typography.size.lg,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        marginTop: spacing.xs,
    },
    eventDesc: {
        fontSize: typography.size.md,
        color: colors.textSecondary,
        lineHeight: 20,
    },
    eventImage: {
        width: '100%',
        height: 200,
        borderRadius: radius.md,
        marginTop: spacing.sm,
    },
    eventFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.sm,
        paddingTop: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionText: {
        fontSize: typography.size.sm,
        color: colors.textSecondary,
        fontWeight: typography.weight.medium,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
