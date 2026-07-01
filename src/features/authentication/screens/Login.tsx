import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LoginForm from '../components/LoginForm';
import AuthLayout from '../components/AuthLayout';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../../navigation/types';
import { useDispatch } from 'react-redux';
import { login } from '../../../store/slices/authSlice';
import { useLogin } from '../hooks/useLogin';

const Login = () => {

    const { email, setEmail, password, setPassword, loading, onLogin } = useLogin();

    return (
        <AuthLayout>
            {/* Form */}

            <LoginForm
                emailId={email}
                setEmailId={setEmail}
                password={password}
                setPassword={setPassword}
                loginFun={onLogin}
                loading={loading}
            />

            {/* Divider */}

            <View style={styles.dividerRow}>
                <View style={styles.line} />
                <Text style={styles.dividerText}>
                    or Sign In with:
                </Text>
                <View style={styles.line} />
            </View>

            {/* Social */}

            <View style={styles.socialRow}>

                <TouchableOpacity style={styles.socialButton}>
                    <Image
                        source={require('../../../assets/google.png')}
                        style={styles.socialIcon}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                    <Image
                        source={require('../../../assets/apple.png')}
                        style={styles.socialIcon}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                    <Image
                        source={require('../../../assets/facebook.png')}
                        style={styles.socialIcon}
                    />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={{ marginTop: 40, marginRight: 35 }}>
                <Text style={styles.guest}>
                    Enter as Guest
                </Text>
            </TouchableOpacity>
        </AuthLayout>
    )
}

export default Login

const styles = StyleSheet.create({
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 50,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#CFCFCF',
    },

    dividerText: {
        marginHorizontal: 10,
        color: '#777',
        fontSize: 13,
    },

    socialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 35,
    },

    socialButton: {
        width: 48,
        height: 48,
        borderRadius: 6,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        marginHorizontal: 10,
    },

    socialIcon: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },

    guest: {
        alignSelf: 'flex-end',
        color: '#999',
        fontSize: 13,
    },
});