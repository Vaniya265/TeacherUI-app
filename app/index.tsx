// app/index.tsx
import { useRouter } from "expo-router";
import React from "react";
import { Button, Image, StyleSheet, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
      />
      <Button title="Login" onPress={() => router.push("/auth/login")} />
      <View style={{ height: 16 }} />
      <Button title="Signup" onPress={() => router.push("/auth/signup")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 32,
    resizeMode: "contain",
  },
});
