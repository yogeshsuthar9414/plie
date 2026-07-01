import CryptoJS from "crypto-js";

const secretKey = "DEHDAHSH1D2D3S"

export const encryptData = (value: unknown): string | null => {
    try {
        const json = JSON.stringify(value);
        return CryptoJS.AES.encrypt(json, secretKey).toString();
    } catch (error) {
        console.log(" Encrypt to data", error);
        return null
    }
};

export const decryptData = <T>(cipherText: string): T | null => {
    try {
        const bytes = CryptoJS.AES.decrypt(cipherText, secretKey);

        const decrypted = bytes.toString(CryptoJS.enc.Utf8);

        if (!decrypted) return null;

        return JSON.parse(decrypted) as T;
    } catch {
        return null;
    }
};