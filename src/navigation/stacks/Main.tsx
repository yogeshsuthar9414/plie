import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { ROUTES } from '../routes';
import BottomTabNav from '../tabs/BottomNav';

const Main = () => {

    const Stack = createNativeStackNavigator<RootStackParamList>();

    return (
        <Stack.Navigator initialRouteName={ROUTES.MAIN} screenOptions={{ headerShown: false }}>
            <Stack.Screen name={ROUTES.MAIN} component={BottomTabNav} />
        </Stack.Navigator>
    )
}

export default Main

const styles = StyleSheet.create({})