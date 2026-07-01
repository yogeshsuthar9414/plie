import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import EventCard from '../components/EventCard'
import { useEvent } from '../hooks/useEvent';

const Favourites = () => {

  const { favourite } = useEvent();

  return (
    <View style={styles.container}>

      <FlatList
        data={favourite}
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
  )
}

export default Favourites

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F5F7",
  },
});