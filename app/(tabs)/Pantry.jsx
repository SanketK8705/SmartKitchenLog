import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from "../../styles/globalStyles";

export default function Pantry() {
  const router = useRouter();
  const isFocused = useIsFocused();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Default featured recipes
  const defaultRecipes = [
    {
      id: "1",
      name: "🍝 Spaghetti Carbonara",
      ingredients:
        "Spaghetti, Eggs, Parmesan Cheese, Bacon, Black Pepper, Olive Oil",
      steps:
        "Cook spaghetti. In a bowl, whisk eggs and cheese. Fry bacon. Combine all with pasta and pepper.",
      createdAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: "2",
      name: "🥗 Greek Salad",
      ingredients:
        "Cucumber, Tomato, Feta Cheese, Olives, Onion, Olive Oil, Oregano",
      steps:
        "Chop veggies, mix with feta and olives. Drizzle with olive oil and oregano.",
      createdAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: "3",
      name: "🍪 Chocolate Chip Cookies",
      ingredients:
        "Flour, Butter, Sugar, Eggs, Vanilla, Chocolate Chips, Baking Soda, Salt",
      steps:
        "Mix ingredients, scoop dough onto tray, bake at 180°C for 10-12 mins.",
      createdAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: "4",
      name: "🍛 Butter Chicken",
      ingredients:
        "Chicken, Butter, Cream, Tomato Puree, Garlic, Ginger, Spices",
      steps:
        "Cook chicken with spices, simmer with butter, cream, and tomato puree until rich and thick.",
      createdAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: "5",
      name: "🥔 Mashed Potatoes",
      ingredients: "Potatoes, Butter, Milk, Salt, Pepper",
      steps:
        "Boil potatoes until soft, mash them, add butter, milk, salt, and pepper to taste.",
      createdAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: "6",
      name: "🍳 Omelette Deluxe",
      ingredients: "Eggs, Onion, Tomato, Cheese, Salt, Pepper",
      steps:
        "Whisk eggs, sauté onion and tomato, add mixture to pan, sprinkle cheese, and fold.",
      createdAt: new Date().toISOString(),
      featured: true,
    },
  ];

  // ✅ Load recipes and keep edits persistent
  const loadRecipes = async () => {
    try {
      setLoading(true);
      const raw = await AsyncStorage.getItem("recipes");
      const stored = raw ? JSON.parse(raw) : [];

      // If no data in AsyncStorage, initialize with defaults
      if (stored.length === 0) {
        await AsyncStorage.setItem("recipes", JSON.stringify(defaultRecipes));
        setRecipes(defaultRecipes);
      } else {
        setRecipes(stored);
      }
    } catch (err) {
      console.error("Load error:", err);
      setRecipes(defaultRecipes);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  useEffect(() => {
    if (isFocused) loadRecipes();
  }, [isFocused]);

  const handleEdit = (id) => {
    router.push(`/edit/${id}`);
  };

  const handleDelete = async (id) => {
    const confirmDelete =
      Platform.OS === "web"
        ? window.confirm("Are you sure you want to delete this recipe?")
        : await new Promise((resolve) =>
            Alert.alert("Delete Recipe", "Are you sure?", [
              { text: "Cancel", onPress: () => resolve(false) },
              { text: "Delete", style: "destructive", onPress: () => resolve(true) },
            ])
          );

    if (!confirmDelete) return;

    const filtered = recipes.filter((r) => r.id !== id);
    setRecipes(filtered);
    await AsyncStorage.setItem("recipes", JSON.stringify(filtered));
  };

  if (loading) {
    return (
      <SafeAreaView style={globalStyles.container}>
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 60 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0e0e0e" }}>
      <ScrollView style={globalStyles.container}>
        <Text
          style={[
            globalStyles.title,
            { color: "#4ee2ff", textAlign: "center", marginTop: 10 },
          ]}
        >
          📦 My Pantry
        </Text>

        {recipes.length === 0 ? (
          <Text
            style={[
              globalStyles.subtitle,
              { textAlign: "center", marginTop: 40, color: "#888" },
            ]}
          >
            No recipes yet. Add one from the Add tab!
          </Text>
        ) : (
          recipes.map((item) => (
            <View key={item.id} style={styles.recipeCard}>
              {item.image && (
                <Image
                  source={{ uri: item.image }}
                  style={{
                    width: "100%",
                    height: 180,
                    borderRadius: 10,
                    marginBottom: 10,
                  }}
                  resizeMode="cover"
                />
              )}

              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.recipeTitle}>{item.name}</Text>
                {item.featured && (
                  <Text style={styles.featuredBadge}>⭐ Featured</Text>
                )}
              </View>

              <Text style={styles.label}>Ingredients:</Text>
              <Text style={styles.text}>{item.ingredients}</Text>

              <Text style={styles.label}>Steps:</Text>
              <Text style={styles.text}>{item.steps}</Text>

              {item.createdAt && (
                <Text style={styles.dateText}>
                  Added: {new Date(item.createdAt).toLocaleString()}
                </Text>
              )}

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: "#4CAF50" }]}
                  onPress={() => handleEdit(item.id)}
                >
                  <Ionicons name="create-outline" size={18} color="#fff" />
                  <Text style={styles.actionText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: "#e53935" }]}
                  onPress={() => handleDelete(item.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#fff" />
                  <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  recipeCard: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  recipeTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    flex: 1,
  },
  featuredBadge: {
    backgroundColor: "#4ee2ff33",
    color: "#4ee2ff",
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 12,
  },
  label: {
    color: "#ccc",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },
  text: {
    color: "#aaa",
    marginBottom: 6,
    marginTop: 2,
    fontSize: 14,
  },
  dateText: {
    color: "#888",
    fontSize: 12,
    marginTop: 8,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 8,
  },
});
