export interface DanceStyle {
    dance_style_id: number;
    dance_style_name: string;
}

export interface eventDataProp {
    event_id: number;
    event_date_id: number;

    event_name: string;
    description: string;

    city: string;
    country: string;

    event_price_from: number;
    event_price_to: number;

    event_profile_img: string;
    event_profile_pic: string;

    event_url: string;

    readable_from_date: string;
    readable_to_date: string;

    isFavorite: number; // or boolean if your API returns true/false

    keywords: string[];

    danceStyles: DanceStyle[];
}