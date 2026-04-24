import { Pressable, StyleSheet, Text, View } from "react-native";
import { isCycleOffline } from "../../firebase/cycles";
import { COLORS, TYPO } from "../../theme/theme";

function statusMeta(cycle) {
  const offline = isCycleOffline(cycle) || cycle.status === "offline";
  if (offline) return { label: "offline", color: COLORS.danger };
  if (cycle.status === "in_use") return { label: "in_use", color: COLORS.warning };
  return { label: "available", color: COLORS.available };
}

export default function CycleCard({ cycle, onUnlock, userActiveCycle }) {
  const status = statusMeta(cycle);
  const disabled = status.label !== "available" || Boolean(userActiveCycle);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.regNo}>{cycle.regNo}</Text>
        <View style={[styles.badge, { backgroundColor: status.color }]}>
          <Text style={styles.badgeText}>{status.label}</Text>
        </View>
      </View>

      <Pressable style={[styles.button, disabled && styles.disabled]} disabled={disabled} onPress={() => onUnlock(cycle)}>
        <Text style={styles.buttonText}>{disabled ? "Unavailable" : "Unlock Cycle"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  regNo: {
    fontFamily: TYPO.heading,
    color: COLORS.text,
    fontSize: 18,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
    fontSize: 12,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
  },
  disabled: {
    opacity: 0.5,
  },
});
