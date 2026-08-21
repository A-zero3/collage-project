import React, { useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    StatusBar,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import { changeLanguage, LANGUAGE_KEY, type Language } from '../../i18n/setup';
import type { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export default function OnboardingScreen({ navigation }: Props) {
    const { t } = useTranslation();

    const handleSelectLanguage = useCallback(
        async (lang: Language) => {
            await changeLanguage(lang);
            await AsyncStorage.setItem(LANGUAGE_KEY, lang);
            navigation.replace('MainApp');
        },
        [navigation],
    );

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Brand header */}
            <View style={styles.header}>
                <Image
                    source={require('../../../assets/icon.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.appName}>{t('onboarding.welcome')}</Text>
                <Text style={styles.tagline}>{t('onboarding.tagline')}</Text>
            </View>

            {/* Language selector */}
            <View style={styles.card}>
                <Text style={styles.prompt}>{t('onboarding.selectLanguage')}</Text>

                <TouchableOpacity
                    style={[styles.langBtn, styles.langBtnPrimary]}
                    onPress={() => handleSelectLanguage('en')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.langBtnText}>🇬🇧  {t('onboarding.english')}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.langBtn, styles.langBtnSecondary]}
                    onPress={() => handleSelectLanguage('ne')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.langBtnText}>🇳🇵  {t('onboarding.nepali')}</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.footer}>{t('settings.madeIn')}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.xl,
        gap: spacing.xl,
    },
    header: { alignItems: 'center', gap: spacing.md },
    logo: {
        width: 140,
        height: 140,
        marginBottom: spacing.sm,
    },
    appName: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.extrabold,
        color: colors.white,
        textAlign: 'center',
    },
    tagline: {
        fontSize: typography.size.md,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        lineHeight: 22,
    },
    card: {
        backgroundColor: colors.white,
        borderRadius: radius.lg,
        padding: spacing.xl,
        width: '100%',
        gap: spacing.md,
        ...shadows.lg,
    },
    prompt: {
        fontSize: typography.size.lg,
        fontWeight: typography.weight.semibold,
        color: colors.textPrimary,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    langBtn: {
        borderRadius: radius.md,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        alignItems: 'center',
    },
    langBtnPrimary: { backgroundColor: colors.primary },
    langBtnSecondary: { backgroundColor: colors.secondary },
    langBtnText: {
        fontSize: typography.size.lg,
        fontWeight: typography.weight.bold,
        color: colors.white,
    },
    footer: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: typography.size.sm,
    },
});
