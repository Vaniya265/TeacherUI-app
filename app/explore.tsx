import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>🔍 Explore</Text>
      <Button
        title="Go to Home"
        onPress={() => router.push("/home")}
      />
    </View>
  );
}
