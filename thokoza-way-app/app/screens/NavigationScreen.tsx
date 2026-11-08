import { useEffect, useState } from "react";

import * as Location from "expo-location";

import {
  View,
  Text
} from "react-native";

export default function NavigationScreen() {

  const [location, setLocation] =
    useState<any>(null);

  useEffect(() => {

    async function getLocation() {

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        return;
      }

      const userLocation =
        await Location.getCurrentPositionAsync();

      setLocation(userLocation.coords);
    }

    getLocation();

  }, []);

  return (
    <View style={{ padding: 20 }}>

      <Text>
        Offline Navigation Screen
      </Text>

      {location && (
        <>
          <Text>
            Latitude:
            {location.latitude}
          </Text>

          <Text>
            Longitude:
            {location.longitude}
          </Text>
        </>
      )}

    </View>
  );
}