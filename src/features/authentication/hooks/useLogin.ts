import { useCallback, useState } from "react";
import { loginUser } from "../apis/login";
import storageService from "../../../services/storage/storageService";
import { login } from "../../../store/slices/authSlice";
import { useDispatch } from "react-redux";

export const useLogin = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();


    // User Login
    const onLogin = useCallback(async () => {

        if (!email || !password) {
            return;
        }

        try {
            setLoading(true);

            const response = await loginUser({ email, password });

            if (response) {
                const { token, user } = response;
                storageService.saveToken(token);
                storageService.saveUser(user);

                dispatch(login());
            } else {
                setEmail("");
                setPassword("");
            }
        } catch (e) {
            console.log("error", e);
        } finally {
            setLoading(false);
        }
    }, [email, password, dispatch]);

    return {
        email,
        password,
        loading,
        setEmail,
        setPassword,
        onLogin,
    };
};