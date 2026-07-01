import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react';
import { loginFormType } from '../types/loginType';
import TextField from '../../../components/ui/TextField';
import Button from '../../../components/ui/Button';


const LoginForm: React.FC<loginFormType> = ({ emailId, setEmailId, password, setPassword, loginFun, loading }) => {
    return (
        <View style={styles.formContainer}>

            <View>
                <TextField
                    value={emailId}
                    maxLength={100}
                    required
                    id="emailId"
                    placeholder="email@gmail.com"
                    onChangeText={(e: any) => {
                        setEmailId(e)
                    }}
                    label="Email Id"
                    autoFocus
                />
            </View>

            <View style={{ marginTop: 10 }}>
                <TextField
                    label="Password"
                    placeholder="Password"
                    id="password"
                    required
                    maxLength={32}
                    value={password}
                    onChangeText={(e: string) => {
                        setPassword(e)
                    }}
                    secureTextEntry
                />
            </View>

            <TouchableOpacity>
                <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>

            <Button label="Sign In" align={"flex-end"} disabled={loading} onPress={loginFun} />

            <View style={styles.signupRow}>
                <Text>Not a member? </Text>
                <TouchableOpacity>
                    <Text style={styles.signup}>
                        Sign Up Here
                    </Text>
                </TouchableOpacity>
            </View>



        </View>
    )
}

export default LoginForm;


const styles = StyleSheet.create({
    formContainer: {
        paddingHorizontal: 35,
        marginTop: 30,
    },

    forgot: {
        alignSelf: 'flex-end',
        marginTop: 8,
        color: '#777',
        fontSize: 12,
    },

    signupRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 15,
    },

    signup: {
        textDecorationLine: 'underline',
        fontWeight: '600',
    },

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
})