import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function ClassScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>🏫 Class Screen</Text>
      <Button
        title="Go to Home"
        onPress={() => router.push("/home")}
      />
    </View>
  );
}
