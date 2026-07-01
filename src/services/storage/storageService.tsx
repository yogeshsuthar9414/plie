import AsyncStorage from "@react-native-async-storage/async-storage";
import { encryptData, decryptData } from "../crypto/encryption";

export interface IUser {
    id: number;
    name: string;
    email: string;
}

class StorageService {
    async saveToken(token: string): Promise<void> {
        const encrypted = encryptData(token);
        encrypted && await AsyncStorage.setItem("token", encrypted);
    }

    async getToken(): Promise<string | null> {
        const value = await AsyncStorage.getItem("token");

        if (!value) return null;

        return decryptData<string>(value);
    }


    async saveUser(user: IUser): Promise<void> {
        const encrypted = encryptData(user);

        encrypted && await AsyncStorage.setItem("user", encrypted);
    }

    async getUser(): Promise<IUser | null> {
        const value = await AsyncStorage.getItem("user");

        if (!value) return null;

        return decryptData<IUser>(value);
    }

    async removeToken(): Promise<void> {
        await AsyncStorage.removeItem("token");
    }

    async removeUser(): Promise<void> {
        await AsyncStorage.removeItem("user");
    }

    async clearAll(): Promise<void> {
        await this.removeToken();
        await this.removeUser();
    }



    async provideToken() {
        try {
            const value = await this.getToken();
            return value;
        } catch (error) {
            console.log("Provide Token", error)
        }
    }

    async provideUserData() {
        try {
            const value = await this.getUser();
            return value;
        } catch (error) {
            console.log("Provide User Data", error)
        }
    }
}

export default new StorageService();