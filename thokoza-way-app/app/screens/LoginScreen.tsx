import { useState } from "react";

import {
  View,
  TextInput,
  Button,
  Alert,
} from "react-native";

import { supabase } from "../lib/supabase";

export default function LoginScreen({
  navigation,
}: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login() {
    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      Alert.alert(error.message);
      return;
    }

    navigation.navigate("Home");
  }

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
        }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
        }}
      />

      <Button
        title="Login"
        onPress={login}
      />
    </View>
  );
}