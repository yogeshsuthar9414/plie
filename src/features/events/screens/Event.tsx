import React from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
} from "react-native";
import EventCard from "../components/EventCard";
import { useEvent } from "../hooks/useEvent";
import { eventDataProp } from "../types/event";

const events = [
    {
        id: "1",
        title: "ADICTO Berlin Festival",
        date: "24 Feb 2026 • 8:00 PM",
        location: "Berlin, Germany",
        price: "€30",
        tags: ["Workshop", "Bachata"],
    },
    {
        id: "2",
        title: "Bachata Open Level",
        date: "27 Feb 2026 • 8:00 PM",
        location: "Berlin, Germany",
        price: "€12",
        tags: ["Course", "Bachata"],
    },
    {
        id: "3",
        title: "SSD Rovinj",
        date: "7 Jun - 13 Jun",
        location: "Croatia",
        price: "€465",
        tags: ["Festival", "Bachata"],
    },
];


const Event = () => {

    const { eventData, loading } = useEvent();

    

    return (
        <View style={styles.container}>

            <FlatList
                data={eventData}
                keyExtractor={(_, id) => id.toString()}
                renderItem={({ item }) => (
                    <EventCard item={item} />
                )}
                contentContainerStyle={{
                    paddingVertical: 10,
                }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

export default Event

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F5F7",
    },
});