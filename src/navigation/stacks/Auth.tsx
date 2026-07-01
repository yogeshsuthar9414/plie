import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../../features/authentication/screens/Login';
import { ROUTES } from '../routes';
import { RootStackParamList } from '../types';

const Auth = () => {
    const Stack = createNativeStackNavigator<RootStackParamList>();
    return (

        <Stack.Navigator initialRouteName={ROUTES.LOGIN} screenOptions={{ headerShown: false }}>
            <Stack.Screen name={ROUTES.LOGIN} component={Login} />
        </Stack.Navigator>
    )
}

export default Auth