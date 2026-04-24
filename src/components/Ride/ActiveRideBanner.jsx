import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, TYPO } from "../../theme/theme";

function formatDuration(startMs) {
  const sec = Math.floor((Date.now() - startMs) / 1000);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function ActiveRideBanner({ cycleRegNo, startTime, onEndRide }) {
  const startMs = useMemo(() => startTime?.toMillis?.() || Date.now(), [startTime]);
  const [duration, setDuration] = useState(formatDuration(startMs));

  useEffect(() => {
    const timer = setInterval(() => setDuration(formatDuration(startMs)), 1000);
    return () => clearInterval(timer);
  }, [startMs]);

  return (
    <View style={styles.root}>
      <View>
        <Text style={styles.title}>Active Ride: {cycleRegNo || "Cycle"}</Text>
        <Text style={styles.subtitle}>Duration: {duration}</Text>
      </View>

      <Pressable style={styles.button} onPress={onEndRide}>
        <Text style={styles.buttonText}>End Ride</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    margin: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontFamily: TYPO.heading,
    fontSize: 16,
    color: COLORS.text,
  },
  subtitle: {
    fontFamily: TYPO.body,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  button: {
    backgroundColor: COLORS.danger,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  buttonText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
  },
});
