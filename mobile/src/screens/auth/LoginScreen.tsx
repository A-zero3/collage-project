import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    StatusBar,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../features/auth/store';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import type { AuthStackParamList } from '../../types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    const { t } = useTranslation();
    const { login, loading } = useAuthStore();
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if (!phone || !password) {
            Alert.alert(t('common.error'), 'Please fill all fields');
            return;
        }
        const success = await login(phone, password);
        if (!success) {
            Alert.alert(t('common.error'), 'Login failed. Please check your credentials.');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.root}
        >
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Image
                        source={require('../../../assets/icon.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.appName}>SADAK SATHI</Text>
                    <Text style={styles.subtitle}>सडक साथी</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>PHONE NUMBER OR EMAIL</Text>
                    <Input
                        value={phone}
                        onChangeText={setPhone}
                        placeholder="+977 9841514567"
                        keyboardType="phone-pad"
                        containerStyle={styles.inputContainer}
                    />

                    <Text style={styles.label}>PASSWORD</Text>
                    <Input
                        value={password}
                        onChangeText={setPassword}
                        placeholder="••••••••"
                        secureTextEntry
                        containerStyle={styles.inputContainer}
                    />

                    <TouchableOpacity style={styles.forgotPassword}>
                        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <Button
                        title={loading ? "LOGGING IN..." : "Log In"}
                        onPress={handleLogin}
                        loading={loading}
                        style={styles.loginBtn}
                    />

                    <View style={styles.dividerRow}>
                        <View style={styles.divider} />
                        <Text style={styles.orText}>or</Text>
                        <View style={styles.divider} />
                    </View>

                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialBtn}>
                            <Text style={styles.socialBtnText}>Google</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.socialBtn, styles.fbBtn]}>
                            <Text style={styles.socialBtnText}>Facebook</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Don't have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                            <Text style={styles.signUpText}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.primary },
    scrollContent: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl },
    header: { alignItems: 'center', marginBottom: spacing.xxl },
    logo: {
        width: 120,
        height: 120,
        marginBottom: spacing.md,
    },
    appName: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.extrabold,
        color: colors.white,
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: typography.size.md,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    form: { gap: spacing.md },
    label: {
        fontSize: typography.size.xs,
        fontWeight: typography.weight.bold,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: -spacing.xs,
    },
    inputContainer: { backgroundColor: 'rgba(255,255,255,0.1)', borderBottomWidth: 0 },
    forgotPassword: { alignSelf: 'flex-end' },
    forgotPasswordText: { color: colors.warning, fontSize: typography.size.sm },
    loginBtn: {
        backgroundColor: colors.warning,
        marginTop: spacing.md,
        height: 54,
        borderRadius: radius.md,
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: spacing.lg,
        gap: spacing.md,
    },
    divider: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
    orText: { color: 'rgba(255,255,255,0.6)', fontSize: typography.size.sm },
    socialRow: { flexDirection: 'row', gap: spacing.md },
    socialBtn: {
        flex: 1,
        height: 48,
        borderRadius: radius.md,
        backgroundColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.sm,
    },
    fbBtn: { backgroundColor: '#1877F2' },
    socialBtnText: { fontWeight: typography.weight.bold, color: colors.textPrimary },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing.xl,
    },
    footerText: { color: 'rgba(255,255,255,0.7)', fontSize: typography.size.md },
    signUpText: { color: colors.warning, fontWeight: typography.weight.bold, fontSize: typography.size.md },
});
