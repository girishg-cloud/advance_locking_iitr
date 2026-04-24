import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, TYPO } from "../theme/theme";

export default function HomePage({ navigation }) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Cycle Pooling</Text>
      <Text style={styles.subtitle}>Unlock campus cycles in seconds and track your ride live.</Text>

      <Pressable style={styles.button} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.secondary]} onPress={() => navigation.navigate("Signup")}>
        <Text style={[styles.buttonText, styles.secondaryText]}>Sign up</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    padding: 20,
    gap: 12,
  },
  title: {
    fontFamily: TYPO.heading,
    fontSize: 34,
    color: COLORS.text,
  },
  subtitle: {
    fontFamily: TYPO.body,
    color: COLORS.mutedText,
    marginBottom: 10,
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  secondary: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  buttonText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
    fontSize: 16,
  },
  secondaryText: {
    color: COLORS.primary,
  },
});
