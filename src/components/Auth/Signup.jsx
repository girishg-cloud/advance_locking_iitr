import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { COLORS, TYPO } from "../../theme/theme";
import { formatFirebaseAuthError } from "../../utils/firebaseError";

export default function Signup({ navigation }) {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Missing fields", "Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Passwords must match.");
      return;
    }

    setLoading(true);
    try {
      await signup(email.trim(), password, name.trim());
    } catch (error) {
      const formatted = formatFirebaseAuthError(error, "Could not create account.");
      Alert.alert(formatted.title, formatted.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput style={styles.input} placeholder="Full name" value={name} onChangeText={setName} />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <TextInput
        style={styles.input}
        placeholder="Confirm password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <Pressable style={[styles.button, loading && styles.disabled]} onPress={onSubmit} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Creating..." : "Sign up"}</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: COLORS.background,
    padding: 20,
    gap: 12,
  },
  title: {
    fontFamily: TYPO.heading,
    fontSize: 30,
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: TYPO.body,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "white",
    fontFamily: TYPO.bodyMedium,
    fontSize: 16,
  },
  disabled: {
    opacity: 0.6,
  },
  link: {
    marginTop: 8,
    textAlign: "center",
    fontFamily: TYPO.bodyMedium,
    color: COLORS.primary,
  },
});
