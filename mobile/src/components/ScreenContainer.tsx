import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    StyleSheet,
    ViewStyle,
    RefreshControl,
} from 'react-native';
import { colors, spacing } from '../theme';

interface ScreenContainerProps {
    children: React.ReactNode;
    scrollable?: boolean;
    style?: ViewStyle;
    contentStyle?: ViewStyle;
    refreshing?: boolean;
    onRefresh?: () => void;
    noPadding?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
    children,
    scrollable = true,
    style,
    contentStyle,
    refreshing = false,
    onRefresh,
    noPadding = false,
}) => {
    const inner = (
        <View style={[styles.content, noPadding && { padding: 0 }, contentStyle]}>
            {children}
        </View>
    );

    return (
        <SafeAreaView style={[styles.safe, style]}>
            {scrollable ? (
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        onRefresh ? (
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                tintColor={colors.primary}
                            />
                        ) : undefined
                    }
                >
                    {inner}
                </ScrollView>
            ) : (
                inner
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: colors.surface,
    },
    scroll: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        padding: spacing.md,
    },
});
