import { View, Button } from "react-native";

export default function HomeScreen({ navigation }: any) {

  return (
    <View style={{ padding: 20 }}>

      <Button
        title="Search Graves"
        onPress={() =>
          navigation.navigate("Search")
        }
      />

    </View>
  );

}

