import { useState } from "react";

import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity
} from "react-native";

const graveRecords = [
  {
    id: "1",
    name: "Sipho Dlamini",
    section: "4G"
  },
  {
    id: "2",
    name: "Nomsa Mokoena",
    section: "7A"
  }
];

export default function SearchScreen({
  navigation
}: any) {

  const [query, setQuery] = useState("");

  const filtered = graveRecords.filter(record =>
    record.name
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Search grave"
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(
                "GraveDetails",
                { grave: item }
              )
            }
          >
            <Text>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}