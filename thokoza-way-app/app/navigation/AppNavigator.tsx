import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import GraveDetailsScreen from "../screens/GraveDetailsScreen";
import NavigationScreen from "../screens/NavigationScreen";

const Stack =
  createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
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
      />

      <Stack.Screen
        name="Navigation"
        component={NavigationScreen}
      />

    </Stack.Navigator>
  );
}