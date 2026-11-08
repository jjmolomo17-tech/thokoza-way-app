import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";

export default function RegistrationScreen() {
  const [name, setName] = useState("");
  const [section, setSection] = useState("");
  const [plot, setPlot] = useState("");

  const saveRecord = () => {
    Alert.alert(
      "Success",
      "Grave Registered Successfully"
    );
  };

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
        Register Grave
      </Text>

      <TextInput
        placeholder="Deceased Name"
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          marginBottom: 15,
          borderRadius: 8,
        }}
      />

      <TextInput
        placeholder="Section"
        value={section}
        onChangeText={setSection}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          marginBottom: 15,
          borderRadius: 8,
        }}
      />

      <TextInput
        placeholder="Plot Number"
        value={plot}
        onChangeText={setPlot}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          marginBottom: 15,
          borderRadius: 8,
        }}
      />

      <TouchableOpacity
        onPress={saveRecord}
        style={{
          backgroundColor: "#006838",
          padding: 15,
          borderRadius: 8,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Save Registration
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}