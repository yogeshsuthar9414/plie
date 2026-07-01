import { apiRequest } from "../../../services/api/apiRequest";
import * as urls from "../../../services/api/urls";
import toastNotify from "../../../utils/ToastNotify";

export const getEvents = async () => {
    try {
        const payload = {};

        const result = await apiRequest("POST", urls.eventList, payload);
        if (result.success) {
            return result.data;
        } else {
            toastNotify(result.message, 'error');
            return null;
        }
    } catch (error) {
        console.log(error)
    }
}