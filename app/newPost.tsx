    import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { postData } from "../services/api";

export default function NewPost() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) {
      Platform.OS === "web"
        ? window.alert("❌ Title cannot be empty.")
        : Alert.alert("❌ Error", "Title cannot be empty.");
      return;
    }
    if (!body.trim()) {
      Platform.OS === "web"
        ? window.alert("❌ Body cannot be empty.")
        : Alert.alert("❌ Error", "Body cannot be empty.");
      return;
    }

    setLoading(true);
    postData({ title, body, userId: 1 })
      .then((res) => {
        if (res.status === 201) {
          console.log(res.data);
          if (Platform.OS === "web") {
            window.alert("✅ Post created successfully!");
          } else {
            Alert.alert("✅ Success", "Post created successfully!");
          }
          router.back();
        } else {
          console.log("error");
        }
      })
      .catch(() => {
        if (Platform.OS === "web") {
          window.alert("❌ Failed to create post.");
        } else {
          Alert.alert("❌ Error", "Failed to create post.");
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backTxt}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Post</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter post title..."
          placeholderTextColor="#94a3b8"
          multiline
        />

        <Text style={styles.label}>Body</Text>
        <TextInput
          style={[styles.input, styles.bodyInput]}
          value={body}
          onChangeText={setBody}
          placeholder="Write your post content..."
          placeholderTextColor="#94a3b8"
          multiline
          textAlignVertical="top"
        />

        {/* Buttons */}
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.btn, styles.cancelBtn]}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelTxt}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.submitBtn, loading && { opacity: 0.6 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitTxt}>
              {loading ? "Submitting..." : "Submit"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eff6ff" },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingTop: 36,
    marginBottom: 8,
  },
  backTxt: { color: "#3b82f6", fontSize: 16, fontWeight: "600" },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#1e3a5f" },
  form: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    gap: 10,
    elevation: 2,
  },
  label: { fontSize: 13, fontWeight: "700", color: "#3b82f6" },
  input: {
    borderWidth: 1.5,
    borderColor: "#93c5fd",
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: "#1e3a5f",
    backgroundColor: "#f0f9ff",
  },
  bodyInput: { height: 160 },
  btnRow: { flexDirection: "row", gap: 12, marginTop: 8 },
  btn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelBtn: { backgroundColor: "#e2e8f0" },
  submitBtn: { backgroundColor: "#3b82f6" },
  cancelTxt: { color: "#475569", fontWeight: "bold", fontSize: 15 },
  submitTxt: { color: "#fff", fontWeight: "bold", fontSize: 15 },
});