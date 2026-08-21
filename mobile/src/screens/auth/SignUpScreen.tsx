import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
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
import { colors, spacing, typography, radius } from '../../theme';
import type { AuthStackParamList } from '../../types';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export default function SignUpScreen({ navigation }: Props) {
    const { t } = useTranslation();
    const { signUp, loading } = useAuthStore();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [agree, setAgree] = useState(false);

    const handleSignUp = async () => {
        if (!fullName || !email || !phone || !password) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }
        if (!agree) {
            Alert.alert('Error', 'Please agree to terms and conditions');
            return;
        }
        const success = await signUp({ full_name: fullName, email, phone, password });
        if (!success) {
            Alert.alert('Error', 'Signup failed');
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
                    <Text style={styles.appName}>SADAK SATHI</Text>
                    <Text style={styles.title}>Create Account</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>FULL NAME</Text>
                    <Input
                        value={fullName}
                        onChangeText={setFullName}
                        placeholder="Sambhav Shakya"
                        containerStyle={styles.inputContainer}
                    />

                    <Text style={styles.label}>EMAIL ADDRESS</Text>
                    <Input
                        value={email}
                        onChangeText={setEmail}
                        placeholder="shakya.sam@gmail.com"
                        keyboardType="email-address"
                        containerStyle={styles.inputContainer}
                    />

                    <Text style={styles.label}>PHONE NUMBER</Text>
                    <Input
                        value={phone}
                        onChangeText={setPhone}
                        placeholder="+977 9801230000"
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

                    <TouchableOpacity
                        style={styles.agreeRow}
                        onPress={() => setAgree(!agree)}
                        activeOpacity={0.8}
                    >
                        <View style={[styles.checkbox, agree && styles.checkboxActive]}>
                            {agree && <Text style={styles.checkIcon}>✓</Text>}
                        </View>
                        <Text style={styles.agreeText}>
                            I agree to the Terms & Conditions and Privacy Policy
                        </Text>
                    </TouchableOpacity>

                    <Button
                        title={loading ? "CREATING ACCOUNT..." : "Sign Up"}
                        onPress={handleSignUp}
                        loading={loading}
                        style={styles.signUpBtn}
                    />

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginText}>Log In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.primary },
    scrollContent: { flexGrow: 1, padding: spacing.xl },
    header: { alignItems: 'center', marginVertical: spacing.xl },
    appName: {
        fontSize: typography.size.md,
        fontWeight: typography.weight.bold,
        color: 'rgba(255,255,255,0.6)',
        letterSpacing: 2,
        marginBottom: spacing.md,
    },
    title: {
        fontSize: typography.size.xxl,
        fontWeight: typography.weight.extrabold,
        color: colors.white,
    },
    form: { gap: spacing.md },
    label: {
        fontSize: typography.size.xs,
        fontWeight: typography.weight.bold,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: -spacing.xs,
    },
    inputContainer: { backgroundColor: 'rgba(255,255,255,0.1)', borderBottomWidth: 0 },
    agreeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginVertical: spacing.sm },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: colors.warning,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxActive: { backgroundColor: colors.warning },
    checkIcon: { color: colors.primary, fontSize: 12, fontWeight: 'bold' },
    agreeText: { color: 'rgba(255,255,255,0.8)', fontSize: typography.size.xs, flex: 1 },
    signUpBtn: {
        backgroundColor: colors.warning,
        height: 54,
        borderRadius: radius.md,
        marginTop: spacing.sm,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing.xl,
    },
    footerText: { color: 'rgba(255,255,255,0.7)', fontSize: typography.size.md },
    loginText: { color: colors.warning, fontWeight: typography.weight.bold, fontSize: typography.size.md },
});
