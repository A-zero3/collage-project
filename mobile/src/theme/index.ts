/**
 * Sadak Sathi — Central Theme
 * All colors, spacing, typography and shadow tokens live here.
 * Phase 2: can be extended with a dark-mode variant.
 */

export const colors = {
    primary: '#1A56DB',       // Nepal blue
    primaryDark: '#1340A8',
    primaryLight: '#E8EFFF',
    secondary: '#E63946',     // accent red (Nepal flag)
    secondaryLight: '#FDEAEB',
    success: '#2A9D5C',
    successLight: '#E6F7EF',
    warning: '#F4A261',
    warningLight: '#FEF3E8',
    danger: '#E63946',
    dangerLight: '#FDEAEB',
    info: '#3B9EE8',

    // Neutrals
    white: '#FFFFFF',
    surface: '#F8F9FA',
    surfaceAlt: '#EFF2F6',
    border: '#DDE3ED',
    textPrimary: '#1C1C1E',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    textInverse: '#FFFFFF',

    // Category colors for traffic/reports
    congestion: '#F4A261',
    accident: '#E63946',
    road_damage: '#8B5CF6',
    construction: '#F59E0B',
    flooding: '#3B9EE8',

    // Status colors
    pending: '#F4A261',
    verified: '#2A9D5C',
    rejected: '#E63946',

    transparent: 'transparent',
} as const;

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
} as const;

export const radius = {
    sm: 6,
    md: 12,
    lg: 18,
    full: 9999,
} as const;

export const typography = {
    // Font families
    fontFamily: 'System',

    // Sizes
    size: {
        xs: 11,
        sm: 13,
        md: 15,
        lg: 17,
        xl: 20,
        xxl: 24,
        xxxl: 30,
    },

    // Weights (React Native uses string-typed weights)
    weight: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
        extrabold: '800' as const,
    },

    // Line heights
    lineHeight: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },
} as const;

export const shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
        elevation: 2,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.10,
        shadowRadius: 8,
        elevation: 4,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 16,
        elevation: 8,
    },
} as const;

const theme = { colors, spacing, radius, typography, shadows };
export default theme;
