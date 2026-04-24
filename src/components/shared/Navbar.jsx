import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { COLORS, TYPO } from "../../theme/theme";

export default function Navbar({ onAdminPress }) {
  const { currentUser, userRole, logout } = useAuth();

  return (
    <View style={styles.root}>
      <View>
        <Text style={styles.title}>Cycle Pool</Text>
        <Text style={styles.subtitle}>{currentUser?.email || "Guest"}</Text>
      </View>

      <View style={styles.actions}>
        {userRole === "admin" && (
          <Pressable style={[styles.btn, styles.admin]} onPress={onAdminPress}>
            <Text style={styles.btnText}>Admin</Text>
          </Pressable>
        )}
        <Pressable style={[styles.btn, styles.logout]} onPress={logout}>
          <Text style={styles.btnText}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontFamily: TYPO.heading,
    fontSize: 20,
    color: COLORS.text,
  },
  subtitle: {
    fontFamily: TYPO.body,
    fontSize: 12,
    color: COLORS.mutedText,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  admin: {
    backgroundColor: COLORS.primary,
  },
  logout: {
    backgroundColor: COLORS.text,
  },
  btnText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
    fontSize: 12,
  },
});
