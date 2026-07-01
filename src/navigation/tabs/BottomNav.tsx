import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../../features/dashboard/screens/Dashboard';
import { ROUTES } from '../routes';
import BottomTab from '../../components/bottomTab/BottomTab';
import { Search, SearchAlert, View } from 'lucide-react-native';
import { colors } from '../../theme/color';
import Header from '../../components/header/Header';
import Event from '../../features/events/screens/Event';
import Favourites from '../../features/events/screens/Favourites';

const Tab = createBottomTabNavigator();

export default function BottomTabNav() {
    return (
        <Tab.Navigator
            initialRouteName="dashboard"
            screenOptions={{
                // headerShown: false,
                header: () => (
                    <Header />
                ),
            }}
            tabBar={(props) => <BottomTab {...props} />}
        >
            <Tab.Screen name={ROUTES.DASHBOARD} component={Dashboard} />

            <Tab.Screen
                name={ROUTES.EVENT}
                component={Event}
            />

            <Tab.Screen
                name={ROUTES.FAVORITES}
                component={Favourites}
            />

            <Tab.Screen
                name={ROUTES.PROFILE}
                component={Dashboard}
            />
        </ Tab.Navigator>
    );
}