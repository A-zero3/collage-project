import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';
import { changeLanguage, type Language } from '../../i18n/setup';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Card } from '../../components/Card';
import { colors, spacing, typography, radius } from '../../theme';

export default function SettingsScreen() {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language as Language;

    const handleLanguage = async (lang: Language) => {
        await changeLanguage(lang);
    };

    return (
        <ScreenContainer scrollable>
            {/* Language */}
            <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
            <Card style={styles.card}>
                <TouchableOpacity
                    style={styles.langRow}
                    onPress={() => handleLanguage('en')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.langFlag}>🇬🇧</Text>
                    <Text style={[styles.langLabel, currentLang === 'en' && styles.langLabelActive]}>
                        {t('settings.english')}
                    </Text>
                    {currentLang === 'en' && <Text style={styles.tick}>✓</Text>}
                </TouchableOpacity>

                <View style={styles.divider} />

                <TouchableOpacity
                    style={styles.langRow}
                    onPress={() => handleLanguage('ne')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.langFlag}>🇳🇵</Text>
                    <Text style={[styles.langLabel, currentLang === 'ne' && styles.langLabelActive]}>
                        {t('settings.nepali')}
                    </Text>
                    {currentLang === 'ne' && <Text style={styles.tick}>✓</Text>}
                </TouchableOpacity>
            </Card>

            {/* About */}
            <Text style={styles.sectionTitle}>{t('settings.about')}</Text>
            <Card style={styles.card}>
                <Row label={t('settings.appName')} value="Sadak Sathi" />
                <Row label={t('settings.version')} value="1.0.0" />
                <Row label={t('settings.phase')} value="1 — Scaffold (No Auth, No DB)" />
            </Card>

            {/* Footer */}
            <Text style={styles.footer}>{t('settings.madeIn')}</Text>
            <Text style={styles.footerSub}>
                Powered by OpenStreetMap · MapLibre · Django · React Native
            </Text>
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
    sectionTitle: {
        fontSize: typography.size.md,
        fontWeight: typography.weight.bold,
        color: colors.textSecondary,
        marginTop: spacing.lg,
        marginBottom: spacing.sm,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    card: { gap: spacing.sm },
    langRow: {
        flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.md,
    },
    langFlag: { fontSize: 24 },
    langLabel: { flex: 1, fontSize: typography.size.md, color: colors.textPrimary },
    langLabelActive: { color: colors.primary, fontWeight: typography.weight.bold },
    tick: { color: colors.primary, fontSize: typography.size.lg, fontWeight: typography.weight.bold },
    divider: { height: 1, backgroundColor: colors.border },
    row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs },
    rowLabel: { fontSize: typography.size.sm, color: colors.textSecondary },
    rowValue: { fontSize: typography.size.sm, color: colors.textPrimary, fontWeight: typography.weight.medium },
    footer: { textAlign: 'center', fontSize: typography.size.md, color: colors.textMuted, marginTop: spacing.xl },
    footerSub: { textAlign: 'center', fontSize: typography.size.xs, color: colors.textMuted, marginTop: spacing.xs },
});
