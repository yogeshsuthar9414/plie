import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
} from "react-native";

import {
    ChevronRight,
    Heart,
    CalendarDays,
    MapPin,
    Share,
} from "lucide-react-native";
import { typography } from "../../../theme/typography";
import { colors } from "../../../theme/color";
import { useEvent } from "../hooks/useEvent";
import { eventDataProp } from "../types/event";

interface Props {
    item: eventDataProp;
}

export default function EventCard({ item }: Props) {

    const { addFavouriteItem, removeFavouriteItem, isFavourite } = useEvent();
    const isFavoriteItem = isFavourite(item.event_date_id);

    return (
        <TouchableOpacity activeOpacity={0.8} style={styles.card}>
            <Image
                source={{
                    uri: item?.event_profile_img
                }}
                style={{ width: 70, height: 70 }}
                resizeMode="contain"
            />

            <View style={styles.content}>
                <View style={styles.row}>
                    <Text numberOfLines={1} style={styles.title}>
                        {item.event_name}
                    </Text>
                    <ChevronRight size={20} color="#777" />
                </View>

                <View style={styles.row}>
                    <View style={styles.row}>
                        <CalendarDays size={13} color={`rgb(${colors.primaryColor})`} />
                        <Text style={styles.greenText}>{item.readable_from_date} {item.readable_to_date && `- ${item.readable_to_date}`}</Text>
                    </View>

                    <View style={[styles.row, { marginLeft: "auto" }]}>
                        <MapPin size={13} color="#777" />
                        <Text style={styles.location}>{item.city}, {item.country}</Text>
                    </View>
                </View>

                <Text style={styles.price}>{parseFloat(item.event_price_from.toString()).toFixed(2)} - {parseFloat(item.event_price_to.toString()).toFixed(2)}</Text>

                <View style={styles.row}>
                    <View style={styles.tags}>
                        {item?.keywords?.map((tag: string) => (
                            <View key={tag} style={styles.tag}>
                                <Text style={styles.tagText}>{tag}</Text>
                            </View>
                        ))}
                    </View>
                    <View style={[styles.row, { gap: 8, marginLeft: "auto" }]}>
                        <Share size={20} color={colors.gray700} />
                        <TouchableOpacity onPress={() => isFavoriteItem ? removeFavouriteItem(item.event_date_id) : addFavouriteItem(item)}>
                            <Heart size={22} color={isFavoriteItem ? `rgb(${colors.primaryColor})` : colors.gray700} fill={isFavoriteItem ? `rgb(${colors.primaryColor})` : "#fff"} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: "#FFF",
        borderRadius: 14,
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 8,
        elevation: 3,
    },

    imagePlaceholder: {
        width: 70,
        height: 70,
        borderRadius: 10,
        backgroundColor: "#2563EB",
        justifyContent: "center",
        alignItems: "center",
    },

    initials: {
        color: "#FFF",
        fontSize: typography.h3,
        fontWeight: "700",
    },

    content: {
        flex: 1,
        marginHorizontal: 12,
    },

    title: {
        fontSize: typography.h4,
        fontWeight: "700",
        color: "#222",
        flex: 1
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },

    greenText: {
        color: `rgb(${colors.primaryColor})`,
        marginLeft: 6,
        fontSize: typography.small,
    },

    location: {
        color: colors.gray500,
        marginLeft: 6,
        fontSize: typography.small,
    },

    price: {
        marginTop: 5,
        color: colors.gray500,
    },

    tags: {
        flexDirection: "row",
        flexWrap: "wrap",
    },

    tag: {
        backgroundColor: colors.gray100,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        marginRight: 8,
        marginBottom: 6,
    },

    tagText: {
        fontSize: typography.small,
        color: "#444",
    },
});