import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ScreenContainer } from '../../components/ScreenContainer';
import { colors, spacing, typography, radius, shadows } from '../../theme';

export default function AboutUsScreen() {
    const { t } = useTranslation();

    return (
        <ScreenContainer scrollable style={styles.root}>
            <View style={styles.banner}>
                <View style={styles.logoRow}>
                    <Image
                        source={require('../../../assets/icon.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.appName}>SADAK SATHI</Text>
                </View>
                <Text style={styles.tagline}>
                    Your Smart Travel Companion in Nepal
                </Text>
                <Text style={styles.subTagline}>
                    Driving public transport navigations & community driven.
                </Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Our Mission</Text>
                <Text style={styles.text}>
                    To empower Nepal commuters with real-time transit data, crowdsourced road alerts, and localized navigation solutions. Fostering a safer and more reliable public transportation ecosystem.
                </Text>

                <Text style={styles.sectionTitle}>Key Features</Text>
                <FeatureItem
                    title="Route Finder"
                    desc="Find the best central bus and tempo routes in Kathmandu Valley."
                />
                <FeatureItem
                    title="Live Tracking"
                    desc="Real-time check public transit coordinates on a live road map."
                />
                <FeatureItem
                    title="Road Reports"
                    desc="Receive alerts about traffic jams, road logging, and other hazards."
                />
                <FeatureItem
                    title="Community Updates"
                    desc="Engage with local commuters for real-time information."
                />

                <View style={styles.contactCard}>
                    <Text style={styles.contactTitle}>Get In Touch</Text>
                    <Text style={styles.contactText}>Email: support@sadaksathi.gov.np</Text>
                    <Text style={styles.contactText}>Phone: +977-1-4200000</Text>
                    <Text style={styles.contactText}>Kathmandu, Nepal</Text>
                </View>
            </View>
        </ScreenContainer>
    );
}

function FeatureItem({ title, desc }: { title: string; desc: string }) {
    return (
        <View style={styles.featureItem}>
            <View style={styles.bullet} />
            <View style={{ flex: 1 }}>
                <Text style={styles.featureTitle}>{title}</Text>
                <Text style={styles.featureDesc}>{desc}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: { backgroundColor: colors.surface },
    banner: {
        backgroundColor: colors.primary,
        padding: spacing.xl,
        alignItems: 'center',
        borderBottomLeftRadius: radius.lg,
        borderBottomRightRadius: radius.lg,
    },
    logoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
    logo: {
        width: 50,
        height: 50,
    },
    appName: {
        fontSize: typography.size.xl,
        fontWeight: typography.weight.bold,
        color: colors.white,
    },
    tagline: {
        fontSize: typography.size.lg,
        fontWeight: typography.weight.bold,
        color: colors.warning,
        textAlign: 'center',
    },
    subTagline: {
        fontSize: typography.size.sm,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        marginTop: 4,
    },
    content: { padding: spacing.lg },
    sectionTitle: {
        fontSize: typography.size.xl,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        marginTop: spacing.lg,
        marginBottom: spacing.md,
    },
    text: {
        fontSize: typography.size.md,
        color: colors.textSecondary,
        lineHeight: 22,
    },
    featureItem: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.md,
    },
    bullet: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.warning,
        marginTop: 8,
    },
    featureTitle: {
        fontSize: typography.size.md,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
    },
    featureDesc: {
        fontSize: typography.size.sm,
        color: colors.textSecondary,
        marginTop: 2,
    },
    contactCard: {
        backgroundColor: colors.white,
        padding: spacing.lg,
        borderRadius: radius.md,
        marginTop: spacing.xxl,
        ...shadows.sm,
        borderLeftWidth: 4,
        borderLeftColor: colors.primary,
    },
    contactTitle: {
        fontSize: typography.size.md,
        fontWeight: typography.weight.bold,
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },
    contactText: {
        fontSize: typography.size.sm,
        color: colors.textSecondary,
        marginBottom: 4,
    },
});
