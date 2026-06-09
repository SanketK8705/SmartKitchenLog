import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TextInput, TouchableOpacity } from "react-native";
import { globalStyles } from "../../styles/globalStyles";

export default function EditRecipe() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState({ name: "", ingredients: "", steps: "" });

  useEffect(() => {
    const loadRecipe = async () => {
      const stored = JSON.parse(await AsyncStorage.getItem("recipes")) || [];
      const found = stored.find((r) => r.id === id);
      if (found) setRecipe(found);
      else Alert.alert("Error", "Recipe not found");
    };
    loadRecipe();
  }, [id]);

  const handleSave = async () => {
    if (!recipe.name || !recipe.ingredients || !recipe.steps) {
      Alert.alert("Please fill all fields");
      return;
    }

    const stored = JSON.parse(await AsyncStorage.getItem("recipes")) || [];
    const updated = stored.map((r) => (r.id === id ? recipe : r));
    await AsyncStorage.setItem("recipes", JSON.stringify(updated));
    Alert.alert("Success", "Recipe updated!");
    router.back();
  };

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Edit Recipe</Text>

      <TextInput
        style={globalStyles.input}
        placeholder="Recipe Name"
        placeholderTextColor="#888"
        value={recipe.name}
        onChangeText={(text) => setRecipe({ ...recipe, name: text })}
      />
      <TextInput
        style={[globalStyles.input, { height: 100 }]}
        placeholder="Ingredients"
        placeholderTextColor="#888"
        value={recipe.ingredients}
        onChangeText={(text) => setRecipe({ ...recipe, ingredients: text })}
        multiline
      />
      <TextInput
        style={[globalStyles.input, { height: 120 }]}
        placeholder="Steps"
        placeholderTextColor="#888"
        value={recipe.steps}
        onChangeText={(text) => setRecipe({ ...recipe, steps: text })}
        multiline
      />

      <TouchableOpacity style={globalStyles.button} onPress={handleSave}>
        <Text style={globalStyles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
