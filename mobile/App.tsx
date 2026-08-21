import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initI18n, LANGUAGE_KEY } from './src/i18n/setup';
import AppNavigator from './src/app/AppNavigator';
import { colors } from './src/theme';

export default function App() {
    const [isReady, setIsReady] = useState(false);
    const [showOnboarding, setShowOnboarding] = useState(true);

    useEffect(() => {
        async function loadApp() {
            try {
                await initI18n();
                // Check if language is already set — if so, skip onboarding
                const savedLang = await AsyncStorage.getItem(LANGUAGE_KEY);
                if (savedLang) setShowOnboarding(false);
            } catch (e) {
                console.warn(e);
            } finally {
                setIsReady(true);
            }
        }
        loadApp();
    }, []);

    if (!isReady) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <AppNavigator showOnboarding={showOnboarding} />
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary, // matches splash screen
    },
});
