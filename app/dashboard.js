import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        ✅ Dashboard is showing
      </Text>

      {/* Create Exam Button */}
      <Button
        title="➕ Create Exam"
        onPress={() => router.push("/tabs/createexam")}
 // this path must match your file
      />
    </View>
  );
}
