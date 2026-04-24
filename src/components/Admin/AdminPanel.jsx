import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { useHotspots } from "../../hooks/useHotspots";
import AddHotspot from "./AddHotspot";
import AddCycle from "./AddCycle";
import { COLORS, TYPO } from "../../theme/theme";

const TABS = ["Hotspots", "Cycles", "Overview"];

export default function AdminPanel() {
  const hotspots = useHotspots();
  const [tab, setTab] = useState("Hotspots");

  const overview = useMemo(() => ({ totalHotspots: hotspots.length }), [hotspots]);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.tabRow}>
        {TABS.map((label) => (
          <Pressable key={label} style={[styles.tab, tab === label && styles.tabActive]} onPress={() => setTab(label)}>
            <Text style={[styles.tabText, tab === label && styles.tabTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {tab === "Hotspots" && <AddHotspot />}
      {tab === "Cycles" && <AddCycle />}
      {tab === "Overview" && (
        <View style={styles.card}>
          <Text style={styles.h2}>Platform Overview</Text>
          <Text style={styles.info}>Total hotspots: {overview.totalHotspots}</Text>
          <Text style={styles.info}>Use this panel to seed hotspots and cycles.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 14, gap: 14 },
  tabRow: { flexDirection: "row", gap: 8 },
  tab: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  tabActive: {
    borderColor: COLORS.primary,
    backgroundColor: "#EAF2FE",
  },
  tabText: { fontFamily: TYPO.bodyMedium, color: COLORS.text },
  tabTextActive: { color: COLORS.primary },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 8,
  },
  h2: { fontFamily: TYPO.heading, fontSize: 18, color: COLORS.text },
  info: { fontFamily: TYPO.body, color: COLORS.mutedText },
});
