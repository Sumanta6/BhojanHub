// -------------------------------------------------------------
// BASIC RESTAURANT CARD TYPE
// -------------------------------------------------------------
export interface Restaurant {
  id: number;
  name: string;
  distance?: string;
  deliveryTime?: string;
  location: string;
  rating?: string;
  reviews?: string;
  latitude: number;
  longitude: number;
  image?: string | null;
  address: string;
  category: string;
}

// -------------------------------------------------------------
// BASIC RESTAURANT LIST TYPE
// -------------------------------------------------------------
export interface RestaurantBasic {
  id: number;
  title: string;
  address: string;
  contact_phone: string;
  category: string;
  latitude: number;
  longitude: number;
  image?: string | null;
  permalink?: string;
  whatsapp?: string;
  email?: string;
  amenities?: string[];
}

// -------------------------------------------------------------
// FULL RESTAURANT DETAIL TYPE
// -------------------------------------------------------------
export interface FullRestaurantDetail {
  id: number;
  title: string;
  description: string;
  featured_image?: string;

  address?: string;
  latitude?: number;
  longitude?: number;

  contact_phone?: string;
  contact_email?: string;
  whatsapp?: string;

  google_map_link?: string;
  permalink?: string;

  gallery?: string[];
  menu_items?: string[];

  amenities?: string[];
  payment_methods?: string[];
  categories?: string[];

  opening_hours: {
    Monday: string;
    Tuesday: string;
    Wednesday: string;
    Thursday: string;
    Friday: string;
    Saturday: string;
    Sunday: string;
  };

  [key: string]: any;
}

// -------------------------------------------------------------
// ROOT STACK PARAM LIST (IMPORTANT)
// -------------------------------------------------------------
export type RootStackParamList = {
  Home: undefined;
  AboutUs: undefined;

  AllRestaurants: undefined;

  RestaurantDetail: {
    restaurantId: string;
    name: string;
  };

  Login: undefined;
  Register: undefined;

  RegisterBusiness: undefined;
  MapSearch: undefined;
};
