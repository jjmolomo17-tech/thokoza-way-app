import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function DownloadsScreen() {
  const packs = [
    {
      id: 1,
      name: "Johannesburg Memorial Park",
      size: "4.2 MB",
    },
    {
      id: 2,
      name: "Benoni Cemetery",
      size: "3.8 MB",
    },
    {
      id: 3,
      name: "Soweto Cemetery",
      size: "4.6 MB",
    },
  ];

  return (
    <ScrollView
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#F9FAFB",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          color: "#006838",
          marginBottom: 20,
        }}
      >
        Cemetery Packs
      </Text>

      {packs.map((pack) => (
        <View
          key={pack.id}
          style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 10,
            marginBottom: 15,
          }}
        >
          <Text
            style={{
              fontWeight: "bold",
            }}
          >
            {pack.name}
          </Text>

          <Text>
            Size: {pack.size}
          </Text>

          <TouchableOpacity
            style={{
              marginTop: 10,
              backgroundColor: "#006838",
              padding: 10,
              borderRadius: 8,
            }}
          >
            <Text
              style={{
                color: "white",
                textAlign: "center",
              }}
            >
              Download
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}