import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { createHotspot } from "../../firebase/hotspots";
import { COLORS, TYPO } from "../../theme/theme";

export default function AddHotspot() {
  const [name, setName] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");

  async function onSubmit() {
    try {
      await createHotspot({ name, latitude: lat, longitude: lng });
      setName("");
      setLat("");
      setLng("");
      Alert.alert("Hotspot added", "New hotspot created successfully.");
    } catch (error) {
      Alert.alert("Failed", error.message || "Could not create hotspot.");
    }
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Add Hotspot</Text>
      <TextInput style={styles.input} placeholder="Hotspot name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Latitude" value={lat} onChangeText={setLat} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Longitude" value={lng} onChangeText={setLng} keyboardType="numeric" />
      <Pressable style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>Create Hotspot</Text>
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
