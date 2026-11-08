import React from "react";

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function SettingsScreen() {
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
        Settings
      </Text>

      <View
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 10,
        }}
      >
        <Text>
          User: Joy Molomo
        </Text>

        <Text>
          Role: Mourner
        </Text>

        <Text>
          Version: 1.0
        </Text>

        <Text
          style={{
            marginTop: 15,
            fontWeight: "bold",
          }}
        >
          Privacy
        </Text>

        <Text>
          POPIA Compliant
        </Text>

        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: "#006838",
            padding: 12,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
            }}
          >
            Sign Out
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}