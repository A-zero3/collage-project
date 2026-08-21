import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { colors, spacing, radius, typography } from '../theme';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    fullWidth?: boolean;
}

const variantStyles: Record<Variant, { bg: string; text: string; border?: string }> = {
    primary: { bg: colors.primary, text: colors.white },
    secondary: { bg: colors.secondary, text: colors.white },
    outline: { bg: colors.transparent, text: colors.primary, border: colors.primary },
    ghost: { bg: colors.transparent, text: colors.primary },
    danger: { bg: colors.danger, text: colors.white },
};

const sizeStyles: Record<Size, { py: number; px: number; fontSize: number; height: number }> = {
    sm: { py: 6, px: 12, fontSize: typography.size.sm, height: 34 },
    md: { py: 12, px: 20, fontSize: typography.size.md, height: 46 },
    lg: { py: 16, px: 28, fontSize: typography.size.lg, height: 54 },
};

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    style,
    textStyle,
    fullWidth = false,
}) => {
    const vs = variantStyles[variant];
    const ss = sizeStyles[size];
    const isDisabled = disabled || loading;

    return (
        <TouchableOpacity
            activeOpacity={0.75}
            onPress={onPress}
            disabled={isDisabled}
            style={[
                styles.base,
                {
                    backgroundColor: vs.bg,
                    borderColor: vs.border ?? 'transparent',
                    borderWidth: vs.border ? 1.5 : 0,
                    paddingVertical: ss.py,
                    paddingHorizontal: ss.px,
                    height: ss.height,
                    opacity: isDisabled ? 0.5 : 1,
                    alignSelf: fullWidth ? 'stretch' : 'flex-start',
                },
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={vs.text} size="small" />
            ) : (
                <Text style={[styles.text, { color: vs.text, fontSize: ss.fontSize }, textStyle]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    text: {
        fontWeight: typography.weight.semibold,
        letterSpacing: 0.2,
    },
});
