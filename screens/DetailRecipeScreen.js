import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';

/**
 * DetailRecipeScreen Component
 * Displays mock details for recipe based on the passed recipe ID.
 */
const DetailRecipeScreen = ({ route, navigation }) => {
  const { id } = route.params;

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecipeDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`https://dummyjson.com/recipes/${id}`);
      setRecipe(response.data);
    } catch (err) {
      console.error('Error fetching recipe details:', err);
      setError('Gagal memuat detail resep. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipeDetails();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#7A6A5F" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail Resep</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#C89B6D" />
          <Text style={styles.loadingText}>Memuat Detail Resep...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !recipe) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#7A6A5F" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail Resep</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.centerContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#E25C5C" />
          <Text style={styles.errorText}>{error || 'Resep tidak ditemukan.'}</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.retryButton}
            onPress={fetchRecipeDetails}
          >
            <Text style={styles.retryButtonText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const prepTime = recipe.prepTimeMinutes || 0;
  const cookTime = recipe.cookTimeMinutes || 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#7A6A5F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Resep</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Main Details Card */}
        <LinearGradient
          colors={['#FFFFFF', '#FFFBF7']}
          style={styles.detailsCard}
        >
          {recipe.image ? (
            <Image
              source={{ uri: recipe.image }}
              style={styles.recipeImage}
              resizeMode="cover"
            />
          ) : null}

          <View style={[styles.badge, { backgroundColor: '#C89B6D20', marginTop: recipe.image ? 16 : 0 }]}>
            <Text style={[styles.badgeText, { color: '#C89B6D' }]}>
              {recipe.cuisine ? recipe.cuisine.toUpperCase() : 'RESEP'}
            </Text>
          </View>

          <Text style={styles.recipeTitle}>{recipe.name}</Text>

          {/* Dynamic Meta Info Row */}
          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={18} color="#C89B6D" />
              <Text style={styles.metaValue}>{prepTime + cookTime} Mnt</Text>
              <Text style={styles.metaLabel}>Durasi</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={18} color="#C89B6D" />
              <Text style={styles.metaValue}>{recipe.caloriesPerServing || 0} Cal</Text>
              <Text style={styles.metaLabel}>Kalori</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="people-outline" size={18} color="#C89B6D" />
              <Text style={styles.metaValue}>{recipe.servings || 0} Porsi</Text>
              <Text style={styles.metaLabel}>Porsi</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="ribbon-outline" size={18} color="#C89B6D" />
              <Text style={styles.metaValue}>{recipe.difficulty || 'Easy'}</Text>
              <Text style={styles.metaLabel}>Kesulitan</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Ingredients Section */}
          <Text style={styles.sectionHeading}>Bahan-bahan</Text>
          {recipe.ingredients && recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.listItem}>
              <Ionicons name="checkmark-circle-outline" size={18} color="#C89B6D" />
              <Text style={styles.listItemText}>{ingredient}</Text>
            </View>
          ))}

          <View style={styles.divider} />

          {/* Steps Section */}
          <Text style={styles.sectionHeading}>Langkah Pembuatan</Text>
          {recipe.instructions && recipe.instructions.map((step, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
};;

export default DetailRecipeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3D2F2F',
  },
  placeholder: {
    width: 44,
  },
  scrollContent: {
    padding: 24,
  },
  detailsCard: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3D2F2F',
    marginBottom: 10,
  },
  recipeDescription: {
    fontSize: 14,
    color: '#7A6A5F',
    lineHeight: 22,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8D8C9',
    marginVertical: 20,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3D2F2F',
    marginBottom: 16,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  listItemText: {
    fontSize: 14,
    color: '#3D2F2F',
    fontWeight: '500',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#C89B6D',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: '#3D2F2F',
    lineHeight: 20,
  },
  recipeImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFBF7',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    marginTop: 16,
    marginBottom: 8,
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3D2F2F',
    marginTop: 4,
  },
  metaLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: '#7A6A5F',
    textTransform: 'uppercase',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
    color: '#7A6A5F',
  },
  errorText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
    color: '#7A6A5F',
    textAlign: 'center',
    lineHeight: 20,
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#C89B6D',
    borderRadius: 20,
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
