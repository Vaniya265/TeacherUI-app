// TeacherUI/createexamform.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, ScrollView, Text, TextInput } from "react-native";

export default function CreateExamForm() {
  const [examName, setExamName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (!examName) {
      setMessage("Please enter exam name.");
      return;
    }
    // Here you can save exam data to Firebase
    setMessage("Exam created successfully!");
    setExamName("");
    setDescription("");
    // Optionally navigate
    // router.push("/home");
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ marginBottom: 5 }}>Exam Name:</Text>
      <TextInput
        value={examName}
        onChangeText={setExamName}
        placeholder="Enter exam name"
        style={{ marginBottom: 15, borderWidth: 1, padding: 10 }}
      />

      <Text style={{ marginBottom: 5 }}>Description:</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description"
        multiline
        style={{ marginBottom: 15, borderWidth: 1, padding: 10, height: 80 }}
      />

      <Button title="Create Exam" onPress={handleSubmit} />

      {message ? <Text style={{ marginTop: 10, color: "green" }}>{message}</Text> : null}
    </ScrollView>
  );
}
