import React, { useState, useEffect } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    Alert, ActivityIndicator, Image,
} from 'react-native';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { useTranslation } from 'react-i18next';
import { useReportsStore } from '../../features/reports/store';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import type { IssueCategory } from '../../types';

const CATEGORIES: IssueCategory[] = ['congestion', 'accident', 'road_damage', 'construction', 'flooding'];

const CATEGORY_EMOJI: Record<IssueCategory, string> = {
    congestion: '🚗', accident: '💥', road_damage: '🕳️', construction: '🚧', flooding: '🌊',
};

export default function ReportIssueScreen() {
    const { t } = useTranslation();
    const { submitting, submitSuccess, error, submitReport, resetSubmitState } = useReportsStore();

    const [category, setCategory] = useState<IssueCategory>('accident');
    const [description, setDescription] = useState('');
    const [lat, setLat] = useState<number>(27.7041);
    const [lng, setLng] = useState<number>(85.3145);
    const [locationReady, setLocationReady] = useState(false);
    const [photoUri, setPhotoUri] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status === 'granted') {
                const loc = await Location.getCurrentPositionAsync({});
                setLat(loc.coords.latitude);
                setLng(loc.coords.longitude);
            }
            setLocationReady(true);
        })();
    }, []);

    useEffect(() => {
        if (submitSuccess) {
            Alert.alert('✅', t('report.submitSuccess'));
            setDescription('');
            setPhotoUri(null);
            resetSubmitState();
        }
        if (error) {
            Alert.alert('❌', t('report.submitError'));
            resetSubmitState();
        }
    }, [submitSuccess, error]);

    const handlePickPhoto = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            quality: 0.7,
        });
        if (!result.canceled && result.assets.length > 0) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    const handleSubmit = async () => {
        if (!description.trim()) {
            Alert.alert(t('report.description'), t('common.error'));
            return;
        }
        await submitReport({ category, description, lat, lng, photo_url: photoUri });
    };

    return (
        <ScrollView style={styles.root} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {/* Category selector */}
            <Text style={styles.sectionTitle}>{t('report.category')}</Text>
            <View style={styles.categoryGrid}>
                {CATEGORIES.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.categoryBtn, category === cat && styles.categoryBtnActive]}
                        onPress={() => setCategory(cat)}
                        activeOpacity={0.75}
                    >
                        <Text style={styles.categoryEmoji}>{CATEGORY_EMOJI[cat]}</Text>
                        <Text style={[styles.categoryLabel, category === cat && styles.categoryLabelActive]}>
                            {t(`report.categories.${cat}`)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Description */}
            <Text style={styles.sectionTitle}>{t('report.description')}</Text>
            <Input
                value={description}
                onChangeText={setDescription}
                placeholder={t('report.descriptionPlaceholder')}
                multiline
                numberOfLines={4}
                style={styles.textArea}
                containerStyle={{ marginBottom: spacing.md }}
            />

            {/* Location */}
            <Text style={styles.sectionTitle}>{t('report.location')}</Text>
            <Card style={styles.locationCard}>
                <Text style={styles.locationText}>
                    {locationReady ? `📍 ${lat.toFixed(5)}, ${lng.toFixed(5)}` : '⏳ Acquiring GPS…'}
                </Text>
                <Text style={styles.locationSub}>{t('report.locationAuto')}</Text>
            </Card>

            {/* Photo */}
            <Text style={styles.sectionTitle}>{t('report.photo')}</Text>
            {photoUri ? (
                <View style={styles.photoContainer}>
                    <Image source={{ uri: photoUri }} style={styles.photo} />
                    <TouchableOpacity onPress={() => setPhotoUri(null)} style={styles.removePhoto}>
                        <Text style={styles.removePhotoText}>{t('report.removePhoto')}</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity style={styles.photoBtn} onPress={handlePickPhoto} activeOpacity={0.8}>
                    <Text style={styles.photoBtnText}>📷  {t('report.addPhoto')}</Text>
                </TouchableOpacity>
            )}

            {/* Submit */}
            <Button
                title={submitting ? t('common.loading') : t('common.submit')}
                onPress={handleSubmit}
                loading={submitting}
                variant="secondary"
                size="lg"
                fullWidth
                style={{ marginTop: spacing.xl }}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.surface },
    content: { padding: spacing.md, gap: spacing.sm },
    sectionTitle: {
        fontSize: typography.size.md, fontWeight: typography.weight.bold,
        color: colors.textPrimary, marginBottom: spacing.sm, marginTop: spacing.md,
    },
    categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.sm },
    categoryBtn: {
        borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md,
        paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
        alignItems: 'center', gap: 4, backgroundColor: colors.white, minWidth: '30%', flexShrink: 0,
    },
    categoryBtnActive: { borderColor: colors.secondary, backgroundColor: colors.secondaryLight },
    categoryEmoji: { fontSize: 24 },
    categoryLabel: { fontSize: typography.size.xs, color: colors.textSecondary, textAlign: 'center' },
    categoryLabelActive: { color: colors.secondary, fontWeight: typography.weight.semibold },
    textArea: { height: 100, textAlignVertical: 'top', paddingTop: spacing.sm },
    locationCard: { marginBottom: spacing.sm, gap: 4 },
    locationText: { fontSize: typography.size.md, color: colors.textPrimary, fontWeight: typography.weight.medium },
    locationSub: { fontSize: typography.size.xs, color: colors.textMuted },
    photoContainer: { gap: spacing.sm },
    photo: { width: '100%', height: 200, borderRadius: radius.md, backgroundColor: colors.surfaceAlt },
    removePhoto: { alignSelf: 'flex-start' },
    removePhotoText: { color: colors.danger, fontSize: typography.size.sm },
    photoBtn: {
        borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md,
        borderStyle: 'dashed', paddingVertical: spacing.lg,
        alignItems: 'center', backgroundColor: colors.white,
    },
    photoBtnText: { color: colors.textSecondary, fontSize: typography.size.md },
});
