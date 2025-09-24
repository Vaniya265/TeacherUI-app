import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function CreateExam() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = () => {
    alert(`Exam Created:\nTitle: ${title}\nDate: ${date}`);
    setTitle("");
    setDate("");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Create Exam</Text>

      <Text>Exam Title</Text>
      <TextInput
        style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter exam title"
      />

      <Text>Exam Date</Text>
      <TextInput
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
        value={date}
        onChangeText={setDate}
        placeholder="Enter exam date"
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
