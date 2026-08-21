import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from './en.json';
import ne from './ne.json';

export const LANGUAGE_KEY = '@sadak_sathi_language';
export const SUPPORTED_LANGUAGES = ['en', 'ne'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

const savedLanguage = async (): Promise<Language> => {
    try {
        const val = await AsyncStorage.getItem(LANGUAGE_KEY);
        if (val === 'en' || val === 'ne') return val;
    } catch (_) {
        // ignore
    }
    return 'en';
};

export const initI18n = async (): Promise<void> => {
    const lng = await savedLanguage();
    await i18n.use(initReactI18next).init({
        lng,
        fallbackLng: 'en',
        resources: {
            en: { translation: en },
            ne: { translation: ne },
        },
        interpolation: { escapeValue: false },
    });
};

export const changeLanguage = async (lang: Language): Promise<void> => {
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
    await i18n.changeLanguage(lang);
};

export default i18n;
