import { useMemo, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { createCycle } from "../../firebase/cycles";
import { useHotspots } from "../../hooks/useHotspots";
import { COLORS, TYPO } from "../../theme/theme";

export default function AddCycle() {
  const hotspots = useHotspots();
  const [regNo, setRegNo] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [hotspotId, setHotspotId] = useState("");

  const selectedName = useMemo(
    () => hotspots.find((item) => item.id === hotspotId)?.name || "Tap to select hotspot",
    [hotspotId, hotspots]
  );

  async function onSubmit() {
    if (!hotspotId) {
      Alert.alert("Missing hotspot", "Select a hotspot for this cycle.");
      return;
    }

    try {
      await createCycle({ regNo, deviceId, hotspotId });
      setRegNo("");
      setDeviceId("");
      Alert.alert("Cycle added", "Cycle created successfully.");
    } catch (error) {
      Alert.alert("Failed", error.message || "Could not create cycle.");
    }
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Add Cycle</Text>
      <TextInput style={styles.input} placeholder="Registration Number" value={regNo} onChangeText={setRegNo} />
      <TextInput style={styles.input} placeholder="Device ID" value={deviceId} onChangeText={setDeviceId} />

      <Text style={styles.label}>Assign to hotspot</Text>
      <View style={styles.pickerWrap}>
        {hotspots.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => setHotspotId(item.id)}
            style={[styles.choice, hotspotId === item.id && styles.choiceActive]}
          >
            <Text style={[styles.choiceText, hotspotId === item.id && styles.choiceTextActive]}>{item.name}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.selected}>Selected: {selectedName}</Text>

      <Pressable style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>Create Cycle</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: 10 },
  title: { fontFamily: TYPO.heading, fontSize: 18, color: COLORS.text },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 10,
    fontFamily: TYPO.body,
  },
  label: { fontFamily: TYPO.bodyMedium, color: COLORS.text },
  pickerWrap: { gap: 8 },
  choice: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: COLORS.card,
  },
  choiceActive: {
    borderColor: COLORS.primary,
    backgroundColor: "#EAF2FE",
  },
  choiceText: { fontFamily: TYPO.body, color: COLORS.text },
  choiceTextActive: { color: COLORS.primary, fontFamily: TYPO.bodyMedium },
  selected: { fontFamily: TYPO.body, color: COLORS.mutedText },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
  },
});
