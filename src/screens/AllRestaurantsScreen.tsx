import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  PermissionsAndroid,
  Platform,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Geolocation from "react-native-geolocation-service";
import { RootStackParamList } from "../navigations/Types";

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "AllRestaurants"
>;

export type Restaurant = {
  id: string;
  title: string;
  address: string;
  contact_phone: string;
  category: string;
  latitude?: number;
  longitude?: number;
  image?: string | null;
};

interface RestaurantItemProps {
  restaurant: Restaurant;
  onPress: (restaurant: Restaurant) => void;
}

const RestaurantItem: React.FC<RestaurantItemProps> = ({
  restaurant,
  onPress,
}) => (
  <View style={styles.cardWrapper}>
<TouchableOpacity onPress={() => onPress(restaurant)}>
      {restaurant.image && (
        <Image source={{ uri: restaurant.image }} style={styles.cardImage} />
      )}
      <Text style={styles.cardTitle}>{restaurant.title}</Text>
      <Text style={styles.cardText}>📍 {restaurant.address}</Text>
      <Text style={styles.cardText}>📞 {restaurant.contact_phone}</Text>
      <Text style={styles.cardText}>🏷️ {restaurant.category}</Text>
      <Text style={styles.viewMore}>View Menu</Text>
    </TouchableOpacity>
  </View>
);

export default function AllRestaurantsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filtered, setFiltered] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const categories = [
    "All Categories",
    "Fast Food",
    "Italian",
    "Chinese",
    "Indian",
    "Japanese",
    "Cafe",
    "Desserts",
  ];

  useEffect(() => {
    const data: Restaurant[] = [
      {
        id: "1",
        title: "Bhojan Griha",
        address: "Dillibazar, Kathmandu",
        contact_phone: "01-4223456",
        category: "Nepali",
        latitude: 27.708,
        longitude: 85.323,
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      },
      {
        id: "2",
        title: "Pizza Italia",
        address: "Thamel, Kathmandu",
        contact_phone: "01-4412345",
        category: "Italian",
        latitude: 27.715,
        longitude: 85.312,
        image:
          "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      },
    ];

    setRestaurants(data);
    setFiltered(data);
    setLoading(false);
  }, []);

  const handleSearch = () => {
    const result = restaurants.filter(
      (r) =>
        r.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All Categories" || r.category === category)
    );
    setFiltered(result);
  };

  const handleReset = () => {
    setSearch("");
    setCategory("All Categories");
    setFiltered(restaurants);
  };

  const handleNearMe = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert("Location permission required");
        return;
      }
    }

    Geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        const nearby = restaurants.filter((r) => {
          if (!r.latitude || !r.longitude) return false;
          const dist =
            Math.abs(r.latitude - latitude) +
            Math.abs(r.longitude - longitude);
          return dist < 0.5;
        });

        setFiltered(nearby);
        if (nearby.length === 0)
          Alert.alert("No nearby restaurants found");
      },
      () => Alert.alert("Location error"),
      { enableHighAccuracy: true }
    );
  };

  const openRestaurant = (restaurant: Restaurant) => {
    navigation.navigate("RestaurantDetail", {
      restaurantId: restaurant.id,
      name: restaurant.title,
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#dc2626" />
        <Text>Loading restaurants...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>Search Restaurants</Text>

        <View style={styles.controls}>
          <Picker
            selectedValue={category}
            onValueChange={setCategory}
            style={styles.picker}
          >
            {categories.map((c) => (
              <Picker.Item label={c} value={c} key={c} />
            ))}
          </Picker>

          <TextInput
            style={styles.input}
            placeholder="Search food or restaurant"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "#dc2626" }]}
            onPress={handleNearMe}
          >
            <Text style={styles.btnText}>📍 Near Me</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "#2563eb" }]}
            onPress={handleSearch}
          >
            <Text style={styles.btnText}>Search</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: "#555" }]}
            onPress={handleReset}
          >
            <Text style={styles.btnText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {filtered.map((item) => (
          <RestaurantItem
            key={item.id}
            restaurant={item}
            onPress={openRestaurant}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", margin: 15 },
  controls: { flexDirection: "row", marginHorizontal: 15 },
  picker: { flex: 1, backgroundColor: "#fff" },
  input: {
    flex: 2,
    backgroundColor: "#fff",
    marginLeft: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  buttons: { flexDirection: "row", margin: 15 },
  btn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "600" },
  cardWrapper: {
    marginHorizontal: 15,
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 160,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#dc2626",
  },
  cardText: { fontSize: 14, color: "#444" },
  viewMore: { marginTop: 8, color: "#2563eb", fontWeight: "600" },
});
