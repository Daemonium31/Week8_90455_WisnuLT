import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { getPosts } from "../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts()
      .then((res) => {
        if (res.status === 200) {
          setPosts(res.data);
          console.log(res.data);
        } else {
          console.log("error");
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📋 Posts</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => router.push("/newPost")}
        >
          <Text style={styles.addBtnText}>+ Add Post</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          {posts.map((post) => (
            <Pressable
              key={post.id}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/postDetail",
                  params: { id: post.id, userId: post.userId },
                })
              }
            >
              <Text style={styles.postNumber}>Post #{post.id}</Text>
              <Text style={styles.postTitle} numberOfLines={2}>
                {post.title}
              </Text>
              <Text style={styles.postBody} numberOfLines={2}>
                {post.body}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eff6ff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 52,
    backgroundColor: "#dbeafe",
    elevation: 3,
  },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#1e3a5f" },
  addBtn: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: { color: "#fff", fontWeight: "bold" },
  list: { padding: 16, gap: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    gap: 6,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  postNumber: { fontSize: 12, color: "#3b82f6", fontWeight: "600" },
  postTitle: { fontSize: 15, fontWeight: "bold", color: "#1e3a5f" },
  postBody: { fontSize: 13, color: "#64748b" },
});