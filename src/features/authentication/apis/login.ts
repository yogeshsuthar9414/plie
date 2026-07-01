import { apiRequest } from "../../../services/api/apiRequest";
import * as urls from "../../../services/api/urls";
import toastNotify from "../../../utils/ToastNotify";

export const loginUser = async (arr: { email: string, password: string }) => {
    try {
        const payload = {
            email: arr.email,
            password: arr.password,
        };


        const result = await apiRequest("POST", urls.login, payload);
        if (result.success) {
            toastNotify(result.message, 'success');
            return result.data;
        } else {
            toastNotify(result.message, 'error');
            return null;
        }
    } catch (error) {
        console.log(error)
    }
}