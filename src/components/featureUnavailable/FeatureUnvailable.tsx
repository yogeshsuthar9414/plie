import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Wrench } from "lucide-react-native";
import { colors } from "../../theme/color";

interface FeatureUnavailableProps {
    title?: string;
    message?: string;
}

const FeatureUnavailable = ({
    title = "Coming Soon",
    message = "This feature is not available at the moment. We're working hard to bring it to you soon.",
}: FeatureUnavailableProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.iconContainer}>
                <Wrench size={60} color={`rgb(${colors.primaryColor})`} strokeWidth={2} />
            </View>

            <Text style={styles.title}>{title}</Text>

            <Text style={styles.message}>{message}</Text>
        </View>
    );
};

export default FeatureUnavailable;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },

    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#EFF6FF",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 10,
    },

    message: {
        fontSize: 15,
        color: "#6B7280",
        textAlign: "center",
        lineHeight: 22,
    },
});