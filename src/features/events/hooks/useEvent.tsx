import { useCallback, useEffect, useState } from "react";
import { getEvents } from "../apis/event";
import { eventDataProp } from "../types/event";
import { useDispatch, useSelector } from "react-redux";
import { addFavourite, removeFavourite } from "../../../store/slices/favouriteSlice";

export const useEvent = () => {

    const [eventData, setEventData] = useState<eventDataProp[]>([]);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const favourite = useSelector((state: any) => state.favourite.favourite);


    // User Login
    const getEventsData = useCallback(async () => {
        try {
            setLoading(true);

            const response = await getEvents();
            if (response) {
                setEventData(response.events);
            } else {
                setEventData([]);
            }
        } catch (e) {
            console.log("error", e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getEventsData();
    }, [])

    const addFavouriteItem = (event: eventDataProp) => {
        dispatch(addFavourite(event) as any);
    }

    const removeFavouriteItem = (event_id: number) => {
        dispatch(removeFavourite(event_id) as any);
    }

    const isFavourite = (event_id: number) => {
        // const isAvailable = favourite.some()
        const isAvailable = favourite.some((items: eventDataProp) => items.event_date_id === event_id);
        return isAvailable;
    }

    return {
        eventData,
        loading,
        addFavouriteItem,
        removeFavouriteItem,
        isFavourite,
        favourite
    };
};