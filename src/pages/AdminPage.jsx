import { View, Text, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import AdminPanel from "../components/Admin/AdminPanel";
import { COLORS, TYPO } from "../theme/theme";

export default function AdminPage() {
  const { userRole } = useAuth();

  if (userRole !== "admin") {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Admin access only</Text>
      </View>
    );
  }

  return <AdminPanel />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
  },
  title: {
    fontFamily: TYPO.heading,
    color: COLORS.text,
  },
});
