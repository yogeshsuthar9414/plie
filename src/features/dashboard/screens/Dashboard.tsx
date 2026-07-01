import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FeatureUnavailable from '../../../components/featureUnavailable/FeatureUnvailable'
import { colors } from '../../../theme/color'

const Dashboard = () => {
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="transparent" barStyle="dark-content" />
            <FeatureUnavailable />
        </View>
    )
}

export default Dashboard

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgColor,
    },
})