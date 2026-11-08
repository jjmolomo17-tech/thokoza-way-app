import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import GraveDetailsScreen from "../screens/GraveDetailsScreen";
import NavigationScreen from "../screens/NavigationScreen";

import DownloadsScreen from "../screens/DownloadsScreen";
import MemorialVaultScreen from "../screens/MemorialVaultScreen";
import RegistrationScreen from "../screens/RegistrationScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#006838",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ title: "AVBOB Thokoza Way" }}
      />

      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Search"
        component={SearchScreen}
      />

      <Stack.Screen
        name="GraveDetails"
        component={GraveDetailsScreen}
        options={{ title: "Grave Details" }}
      />

      <Stack.Screen
        name="Navigation"
        component={NavigationScreen}
      />

      <Stack.Screen
        name="Downloads"
        component={DownloadsScreen}
      />

      <Stack.Screen
        name="MemorialVault"
        component={MemorialVaultScreen}
        options={{ title: "Memorial Vault" }}
      />

      <Stack.Screen
        name="Registration"
        component={RegistrationScreen}
        options={{ title: "Register Grave" }}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
      />
    </Stack.Navigator>
  );
}