import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from "../../styles/globalStyles";

export default function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [image, setImage] = useState(null);

  const handleAddRecipe = async () => {
    if (!name || !ingredients || !steps) {
      Alert.alert("Missing Fields", "Please fill all fields before saving.");
      return;
    }

    const newRecipe = {
      id: Date.now().toString(),
      name,
      ingredients,
      steps,
      image,
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = await AsyncStorage.getItem("recipes");
      const stored = raw ? JSON.parse(raw) : [];
      const updated = [...stored, newRecipe];

      await AsyncStorage.setItem("recipes", JSON.stringify(updated));
      Alert.alert("Success", "Recipe added successfully!");
      setName("");
      setIngredients("");
      setSteps("");
      setImage(null);
    } catch (err) {
      console.error("Save recipe error:", err);
      Alert.alert("Error", "Failed to save recipe.");
    }
  };

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission Denied", "You need to grant access to photos!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets[0].uri) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0e0e0e" }}>
      <ScrollView style={globalStyles.container}>
        <Text
          style={[
            globalStyles.title,
            { color: "#f7b733", textAlign: "center", marginBottom: 10 },
          ]}
        >
          🍳 Add a New Recipe
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Recipe Name</Text>
          <TextInput
            placeholder="Enter recipe name..."
            placeholderTextColor="#777"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ingredients</Text>
          <TextInput
            placeholder="List the ingredients..."
            placeholderTextColor="#777"
            style={[styles.input, styles.multiline]}
            value={ingredients}
            onChangeText={setIngredients}
            multiline
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Steps</Text>
          <TextInput
            placeholder="Write the steps..."
            placeholderTextColor="#777"
            style={[styles.input, styles.multiline]}
            value={steps}
            onChangeText={setSteps}
            multiline
          />
        </View>

        {/* Image Preview */}
        {image && (
          <View style={{ alignItems: "center", marginBottom: 20 }}>
            <Image
              source={{ uri: image }}
              style={{
                width: "90%",
                height: 200,
                borderRadius: 12,
                marginTop: 10,
              }}
            />
            <Text style={{ color: "#aaa", marginTop: 8 }}>Preview Selected Image</Text>
          </View>
        )}

        {/* Pick Image Button */}
        <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
          <Ionicons name="image-outline" size={20} color="#fff" />
          <Text style={styles.imageButtonText}>Pick an Image</Text>
        </TouchableOpacity>

        {/* Save Button */}
        <TouchableOpacity style={globalStyles.button} onPress={handleAddRecipe}>
          <Text style={globalStyles.buttonText}>Save Recipe</Text>
        </TouchableOpacity>

        <View style={{ height: 50 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    color: "#ccc",
    fontWeight: "600",
    marginBottom: 6,
    fontSize: 15,
  },
  input: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#333",
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  imageButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4ee2ff33",
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#4ee2ff55",
  },
  imageButtonText: {
    color: "#4ee2ff",
    fontWeight: "600",
    marginLeft: 8,
    fontSize: 16,
  },
});
