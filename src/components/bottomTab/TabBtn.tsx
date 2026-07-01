import React from 'react';
import {
    TouchableOpacity,
    View,
    Text,
    StyleSheet,
} from 'react-native';

interface Props {
    label: string;
    icon: React.ReactNode;
    active?: boolean;
    onPress: () => void;
}

const TabBtn = ({
    label,
    icon,
    active,
    onPress,
}: Props) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.7}>

            <View>{icon}</View>

            <Text
                style={[
                    styles.label,
                    active && styles.activeLabel,
                ]}>
                {label}
            </Text>

        </TouchableOpacity>
    );
};

export default TabBtn;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 8,
    },

    label: {
        fontSize: 11,
        marginTop: 4,
        color: '#777',
    },

    activeLabel: {
        color: '#000',
        fontWeight: '600',
    },
});