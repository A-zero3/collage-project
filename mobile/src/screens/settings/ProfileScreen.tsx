import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuthStore } from '../../features/auth/store';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Card } from '../../components/Card';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import type { SettingsStackParamList } from '../../types';

type Props = NativeStackScreenProps<SettingsStackParamList, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
    const { t } = useTranslation();
    const { user, logout } = useAuthStore();

    if (!user) return null;

    return (
        <ScreenContainer scrollable style={styles.root}>
            <View style={styles.header}>
                <Image source={{ uri: user.photo_url || '' }} style={styles.avatar} />
                <Text style={styles.userName}>{user.full_name}</Text>
                <Text style={styles.memberSince}>{t('profile.memberSince', { date: user.member_since })}</Text>
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.stats.trips}</Text>
                    <Text style={styles.statLabel}>{t('profile.myTrips')}</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.stats.reports}</Text>
                    <Text style={styles.statLabel}>{t('profile.reports')}</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.stats.posts}</Text>
                    <Text style={styles.statLabel}>{t('profile.commPosts')}</Text>
                </View>
            </View>

            <View style={styles.menu}>
                <MenuItem
                    icon="📝"
                    label={t('profile.myPosts')}
                    onPress={() => {}}
                />
                <MenuItem
                    icon="⚠️"
                    label={t('profile.myReports')}
                    onPress={() => navigation.navigate('MyReports' as any)}
                />
                <MenuItem
                    icon="🔖"
                    label={t('profile.savedRoutes')}
                    onPress={() => {}}
                />
                <MenuItem
                    icon="⚙️"
                    label={t('profile.settings')}
                    onPress={() => navigation.navigate('Settings')}
                />
                <MenuItem
                    icon="ℹ️"
                    label={t('profile.aboutUs')}
                    onPress={() => navigation.navigate('AboutUs')}
                />
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                <Text style={styles.logoutText}>{t('profile.logout')}</Text>
            </TouchableOpacity>
        </ScreenContainer>
    );
}

function MenuItem({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
    return (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <Text style={styles.menuIcon}>{icon}</Text>
            <Text style={styles.menuLabel}>{label}</Text>
            <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    root: { backgroundColor: colors.surface },
    header: { alignItems: 'center', paddingVertical: spacing.xl },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: colors.white,
        backgroundColor: colors.surfaceAlt,
        ...shadows.md,
    },
    userName: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        marginTop: spacing.md,
    },
    memberSince: {
        fontSize: typography.size.sm,
        color: colors.textMuted,
        marginTop: 4,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: colors.primary,
        marginHorizontal: spacing.md,
        borderRadius: radius.lg,
        paddingVertical: spacing.lg,
        ...shadows.md,
    },
    statItem: { alignItems: 'center' },
    statValue: {
        fontSize: typography.size.xl,
        fontWeight: typography.weight.extrabold,
        color: colors.white,
    },
    statLabel: {
        fontSize: typography.size.xs,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 4,
    },
    menu: {
        marginTop: spacing.xl,
        paddingHorizontal: spacing.md,
        gap: spacing.sm,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        padding: spacing.md,
        borderRadius: radius.md,
        ...shadows.sm,
    },
    menuIcon: { fontSize: 20, marginRight: spacing.md },
    menuLabel: {
        flex: 1,
        fontSize: typography.size.md,
        color: colors.textPrimary,
        fontWeight: typography.weight.medium,
    },
    chevron: { fontSize: 24, color: colors.textMuted },
    logoutBtn: {
        marginTop: spacing.xxl,
        marginHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.danger,
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    logoutText: {
        color: colors.danger,
        fontWeight: typography.weight.bold,
        fontSize: typography.size.md,
    },
});
