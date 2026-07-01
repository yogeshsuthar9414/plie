import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { ReactNode } from 'react'



const AuthLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="transparent" barStyle="dark-content" />

            <ScrollView
                showsVerticalScrollIndicator={false}  
                contentContainerStyle={{ paddingBottom: 30 }}>

                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.logo}>Pliē</Text>

                    <View style={styles.imageBox}>
                        {/* If want to add image */}
                        {/* <Image
                            source={require('Image Path')}
                            style={{ width: 70, height: 70 }}
                            resizeMode="contain"
                        /> */}
                    </View>
                </View>


                {/* Children Components */}
                {children}

            </ScrollView>
        </View>
    )
}

export default AuthLayout;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    header: {
        backgroundColor: '#D9D9D9',
        alignItems: 'center',
        paddingTop: 80,
        paddingBottom: 100,
    },
    logo: {
        fontSize: 56,
        fontWeight: '300',
        color: '#000',
    },
    imageBox: {
        marginTop: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
})