import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { typography } from '../../theme/typography'
import { colors } from '../../theme/color'

const Header = () => {
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.userNm}>Hello, Yogesh!</Text>
                <Text style={styles.subTitle}>Are you ready for dance ?</Text>
            </View>
        </View>
    )
}

export default Header

const styles = StyleSheet.create({

    container: {
        height: 100,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 25,
        paddingTop: 25,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#ECECEC",
    },
    userNm: {
        fontSize: typography.h3,
        fontWeight: "bold",
        color: colors.gray900
    },
    subTitle: {
        fontSize: typography.body,
        color: colors.gray500
    },
})