import {
    createNavigationContainerRef,
    CommonActions,
} from "@react-navigation/native";
import { ROUTES } from "./routes";

export const navigationRef = createNavigationContainerRef();

export function resetToLogin() {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: ROUTES.LOGIN }],
            })
        );
    }
}