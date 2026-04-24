import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { COLORS, TYPO } from "../../theme/theme";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
    gap: 12,
  },
  label: {
    fontFamily: TYPO.body,
    color: COLORS.mutedText,
    fontSize: 14,
  },
});
