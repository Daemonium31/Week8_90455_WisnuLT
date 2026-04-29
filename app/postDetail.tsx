import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { getPostComments, getPostDetail, getUserDetail } from "../services/api";

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{
    id: string;
    userId: string;
  }>();
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      getComments();
    }
  }, []);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) {
        setUser(res.data);
        console.log(res.data);
      } else {
        console.log("error");
      }
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) {
        setPost(res.data);
        console.log(res.data);
      } else {
        console.log("error");
      }
    });
  };

  const getComments = () => {
    getPostComments(Number(id))
      .then((res) => {
        if (res.status === 200) {
          setComments(res.data);
        } else {
          console.log("error");
        }
      })
      .finally(() => setLoading(false));
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Back Button */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backTxt}>← Back</Text>
      </TouchableOpacity>

      {/* Post Card */}
      <View style={styles.card}>
        <Text style={styles.label}>POST #{post?.id}</Text>
        <Text style={styles.title}>{post?.title}</Text>
        <Text style={styles.body}>{post?.body}</Text>
      </View>

      {/* Author Card */}
      <View style={styles.card}>
        <Text style={styles.label}>POST CREATED BY</Text>
        <Text style={styles.authorName}>👤 {user?.name}</Text>
        <Text style={styles.authorDetail}>📧 {user?.email}</Text>
        <Text style={styles.authorDetail}>🌐 {user?.website}</Text>
        <Text style={styles.authorDetail}>🏢 {user?.company?.name}</Text>
      </View>

      {/* Comments Section */}
      <Text style={styles.commentsTitle}>
        💬 Comments ({comments.length})
      </Text>

      {comments.map((comment) => (
        <View key={comment.id} style={styles.commentCard}>
          <Text style={styles.commentName}>{comment.name}</Text>
          <Text style={styles.commentEmail}>{comment.email}</Text>
          <Text style={styles.commentBody}>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, backgroundColor: "#eff6ff" },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  backBtn: { marginBottom: 8 },
  backTxt: { color: "#3b82f6", fontSize: 16, fontWeight: "600" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    gap: 8,
    elevation: 2,
  },
  label: { fontSize: 11, color: "#3b82f6", fontWeight: "bold" },
  title: { fontSize: 17, fontWeight: "bold", color: "#1e3a5f" },
  body: { fontSize: 14, color: "#475569", lineHeight: 22 },
  authorName: { fontSize: 16, fontWeight: "bold", color: "#1e3a5f" },
  authorDetail: { fontSize: 13, color: "#64748b" },
  commentsTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1e3a5f",
    marginTop: 8,
  },
  commentCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    gap: 4,
    elevation: 1,
    borderLeftWidth: 4,
    borderLeftColor: "#3b82f6",
  },
  commentName: { fontSize: 13, fontWeight: "bold", color: "#1e3a5f" },
  commentEmail: { fontSize: 11, color: "#3b82f6" },
  commentBody: { fontSize: 13, color: "#475569", marginTop: 4, lineHeight: 20 },
});