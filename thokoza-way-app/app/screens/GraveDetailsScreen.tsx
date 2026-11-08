import { View, Text, Button } from "react-native";

export default function GraveDetailsScreen({
  route,
  navigation
}: any) {

  const { grave } = route.params;

  return (
    <View style={{ padding: 20 }}>

      <Text>
        Name: {grave.name}
      </Text>

      <Text>
        Section: {grave.section}
      </Text>

      <Button
        title="Start Navigation"
        onPress={() =>
          navigation.navigate("Navigation")
        }
      />

    </View>
  );
}