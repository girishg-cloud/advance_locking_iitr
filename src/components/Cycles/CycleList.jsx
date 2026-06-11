import { StyleSheet, Text, View, FlatList } from "react-native";
import CycleCard from "./CycleCard";
import { isCycleOffline } from "../../firebase/cycles";
import { COLORS, TYPO } from "../../theme/theme";

export default function CycleList({ hotspot, cycles, onUnlock, onRide, onPark, userActiveCycle }) {
  const sorted = [...cycles].sort((a, b) => {
    const aOffline = (isCycleOffline(a) || a.status === "offline") && !a?.espControlled;
    const bOffline = (isCycleOffline(b) || b.status === "offline") && !b?.espControlled;
    return Number(aOffline) - Number(bOffline);
  });

  if (!hotspot) return null;

  return (
    <View style={styles.sheet}>
      <Text style={styles.title}>{hotspot.name}</Text>
      {sorted.length === 0 ? (
        <Text style={styles.empty}>No cycles available</Text>
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 10 }}
          renderItem={({ item }) => (
            <CycleCard
              cycle={item}
              onUnlock={onUnlock}
              onRide={onRide}
              onPark={onPark}
              userActiveCycle={userActiveCycle}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: "58%",
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 14,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  title: {
    fontFamily: TYPO.heading,
    fontSize: 20,
    color: COLORS.text,
  },
  empty: {
    fontFamily: TYPO.body,
    color: COLORS.mutedText,
    textAlign: "center",
    marginVertical: 20,
  },
});
