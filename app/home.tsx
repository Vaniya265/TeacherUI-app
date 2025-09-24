import { Button, Text, View } from "react-native";
import { useAuth } from "../authContext";

export default function Home() {
  const { logout, user } = useAuth();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Welcome {user?.email}</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}
