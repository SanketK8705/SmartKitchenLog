import { useRouter } from "expo-router";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../../firebaseConfig";
import { globalStyles } from "../../styles/globalStyles";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Success", "You have logged out successfully!");
      router.replace("/auth/login");
    } catch (error) {
      console.error("Logout error:", error);
      Alert.alert("Error", "Failed to log out. Please try again.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0e0e0e" }}>
      <View style={globalStyles.container}>
        <Text
          style={[
            globalStyles.title,
            { color: "#f7b733", textAlign: "center", marginTop: 10 },
          ]}
        >
          👤 My Profile
        </Text>

        <View style={styles.profileCard}>
          <Text style={styles.label}>Logged in as:</Text>
          {user ? (
            <Text style={styles.email}>{user.email}</Text>
          ) : (
            <Text style={styles.email}>Loading user info...</Text>
          )}

          <View style={styles.divider} />

          <Text style={styles.info}>
            Welcome to <Text style={{ color: "#f7b733", fontWeight: "700" }}>Smart Kitchen Log</Text>!{" "}
            Here you can manage your recipes, pantry items, and more with ease.
          </Text>
        </View>

        <TouchableOpacity style={globalStyles.button} onPress={handleLogout}>
          <Text style={globalStyles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    marginTop: 50,
    backgroundColor: "#1c1c1e",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  email: {
    color: "#4ee2ff",
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#333",
    marginVertical: 10,
  },
  info: {
    color: "#bbb",
    fontSize: 15,
    lineHeight: 22,
  },
});
