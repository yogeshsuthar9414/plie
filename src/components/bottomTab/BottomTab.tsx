import React from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';
import TabBtn from './TabBtn';
import { CalendarDays, Heart, Search, User } from 'lucide-react-native';
import { ROUTES } from '../../navigation/routes';
import { colors } from '../../theme/color';


interface Props {
    state: any;
    navigation: any;
}

const BottomTab = ({ state, navigation }: Props) => {
    const tabs = [
        {
            label: 'Search',
            Icon: Search,
            route: ROUTES.DASHBOARD,
        },
        {
            label: 'Events',
            Icon: CalendarDays,
            route: ROUTES.EVENT,
        },
        {
            label: 'Favorites',
            Icon: Heart,
            route: ROUTES.FAVORITES,
        },
        {
            label: 'Profile',
            Icon: User,
            route: ROUTES.PROFILE,
        },
    ];

    return (
        <View style={styles.container}>
            {tabs.map((item, index) => {

                const { Icon }: any = item;

                return (
                    <TabBtn
                        key={item.route}
                        label={item.label}
                        active={state.index === index}
                        onPress={() => navigation.navigate(item.route)}
                        icon={
                            <Icon
                                size={24}
                                color={
                                    state.index === index
                                        ? `rgb(${colors.primaryColor})`
                                        : colors.gray500
                                }
                            />
                        }
                    />
                )
            })}
        </View>
    );
};

export default BottomTab;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderColor: '#E6E6E6',
        height: 70,
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: -2,
        },
    },
});