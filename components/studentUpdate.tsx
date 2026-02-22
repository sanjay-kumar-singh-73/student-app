import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Props {
  id: string;
  onBack: () => void;
}

export default function StudentUpdate({ id, onBack }: Props) {
  const [student, setStudent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
  }, []);

  const fetchStudent = async () => {
    const token = await AsyncStorage.getItem("token");

    const res = await fetch(
      `https://ta1-q6pt.onrender.com/api/students/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    setStudent(data.student);
    setLoading(false);
  };

  const updateStudent = async () => {
    const token = await AsyncStorage.getItem("token");

    const res = await fetch(
      `https://ta1-q6pt.onrender.com/api/students/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(student),
      }
    );

    if (res.ok) {
      alert("Student updated successfully ✅");
      onBack();
    } else {
      alert("Update failed ❌");
    }
  };

  if (loading)
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Update Student</Text>

      <TextInput
        style={styles.input}
        value={student.name}
        onChangeText={(text) => setStudent({ ...student, name: text })}
      />
      <TextInput
        style={styles.input}
        value={student.email}
        onChangeText={(text) => setStudent({ ...student, email: text })}
      />
      <TextInput
        style={styles.input}
        value={student.age.toString()}
        onChangeText={(text) =>
          setStudent({ ...student, age: Number(text) })
        }
      />
      <TextInput
        style={styles.input}
        value={student.course}
        onChangeText={(text) => setStudent({ ...student, course: text })}
      />
      <TextInput
        style={styles.input}
        value={student.gpa.toString()}
        onChangeText={(text) =>
          setStudent({ ...student, gpa: Number(text) })
        }
      />

      <TouchableOpacity style={styles.button} onPress={updateStudent}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#6b7280", marginTop: 10 }]}
        onPress={onBack}
      >
        <Text style={styles.buttonText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9fafb" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2563eb",
  },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius:5,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius:5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});