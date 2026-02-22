import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    ActivityIndicator,
    TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import StudentUpdate from "../../components/studentUpdate";

export default function Students() {
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async (query = "") => {
        try {
            const token = await AsyncStorage.getItem("token");

            const url = query
                ? `https://ta1-q6pt.onrender.com/api/students?search=${query}`
                : "https://ta1-q6pt.onrender.com/api/students";

            const res = await fetch(url, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();
            setStudents(data.students);
        } catch (error) {
            alert("Failed to load students");
        } finally {
            setLoading(false);
        }
    };

    // ✅ Show update component
    if (selectedId) {
        return (
            <StudentUpdate
                id={selectedId}
                onBack={() => {
                    setSelectedId(null);
                    fetchStudents();
                }}
            />
        );
    }

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Students</Text>

            <TextInput
                placeholder="Search by course..."
                style={styles.search}
                value={search}
                onChangeText={(text) => {
                    setSearch(text);
                    fetchStudents(text);
                }}
            />

            <FlatList
                data={students}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.card}>

                        {/* LEFT SMALL UPDATE BUTTON */}


                        {/* STUDENT DETAILS */}
                        <View style={styles.details}>
                            <Text style={styles.name}>{item.name}</Text>

                            <Text style={styles.info}>📧 {item.email}</Text>
                            <Text style={styles.info}>🎓 {item.course}</Text>

                            <View>
                                <Text style={styles.small}>Age: {item.age}</Text>
                                <Text style={styles.small}>GPA: {item.gpa}</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.updateBtn}
                            onPress={() => setSelectedId(item.id.toString())}
                        >
                            <Text style={styles.updateText}>Update</Text>
                        </TouchableOpacity>

                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f3f4f6",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
        color: "#1e3a8a",
    },
    search: {
        borderWidth: 1,
        padding: 12,
        borderRadius:5,
        marginBottom: 20,
        backgroundColor: "#fff",
    },
    card: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#ffffff",
        borderRadius:5,
        padding: 15,
        marginBottom: 15,
        elevation: 4,
    },
    updateBtn: {
        backgroundColor: "#2563eb",
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius:5,
        alignSelf: "flex-start",
        marginRight: 15,
    },
    updateText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 12,
    },
    details: {
        flex: 1,
    },
    name: {
        fontSize: 17,
        fontWeight: "bold",
        marginBottom: 4,
        color: "#111827",
    },
    info: {
        fontSize: 14,
        color: "#4b5563",
        marginBottom: 2,
    },
    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 6,
    },
    small: {
        fontSize: 13,
        color: "#6b7280",
    },
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});