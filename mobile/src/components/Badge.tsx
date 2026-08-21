import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type BadgeVariant =
    | 'primary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'pending'
    | 'verified'
    | 'rejected'
    | 'congestion'
    | 'accident'
    | 'road_damage'
    | 'construction'
    | 'flooding'
    | 'neutral';

const VARIANT_COLORS: Record<BadgeVariant, { bg: string; text: string }> = {
    primary: { bg: colors.primaryLight, text: colors.primary },
    success: { bg: colors.successLight, text: colors.success },
    warning: { bg: colors.warningLight, text: '#B45309' },
    danger: { bg: colors.dangerLight, text: colors.danger },
    pending: { bg: colors.warningLight, text: '#B45309' },
    verified: { bg: colors.successLight, text: colors.success },
    rejected: { bg: colors.dangerLight, text: colors.danger },
    congestion: { bg: '#FEF3E8', text: '#B45309' },
    accident: { bg: colors.dangerLight, text: colors.danger },
    road_damage: { bg: '#F3ECFF', text: '#6D28D9' },
    construction: { bg: '#FFFBEB', text: '#92400E' },
    flooding: { bg: '#EFF6FF', text: '#1D4ED8' },
    neutral: { bg: colors.surfaceAlt, text: colors.textSecondary },
};

interface BadgeProps {
    label: string;
    variant?: BadgeVariant;
    style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'neutral', style }) => {
    const { bg, text } = VARIANT_COLORS[variant];
    return (
        <View style={[styles.badge, { backgroundColor: bg }, style]}>
            <Text style={[styles.label, { color: text }]}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        borderRadius: radius.full,
        paddingVertical: spacing.xs / 2,
        paddingHorizontal: spacing.sm,
        alignSelf: 'flex-start',
    },
    label: {
        fontSize: typography.size.xs,
        fontWeight: typography.weight.semibold,
        letterSpacing: 0.3,
    },
});
