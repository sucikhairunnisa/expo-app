import React, { useState, useEffect, useRef } from 'react';
import {
  Animated,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

const RecipeListScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideUp, {
        toValue: 0,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideUp]);

  const [categories, setCategories] = useState(['Semua']);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecipes = async (category) => {
    setLoading(true);
    setError(null);
    try {
      let url = 'https://dummyjson.com/recipes?limit=50';
      if (category !== 'Semua') {
        url = `https://dummyjson.com/recipes/tag/${category}`;
      }
      const response = await axios.get(url);
      const data = response.data.recipes || [];
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      setRecipes(shuffled);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Gagal memuat resep. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/recipes/tags');
        setCategories(['Semua', ...response.data]);
      } catch (err) {
        console.error('Error fetching tags:', err);
      }
    };
    fetchTags();
  }, []);

  useEffect(() => {
    fetchRecipes(selectedCategory);
  }, [selectedCategory]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Koleksi Resep</Text>
          <Text style={styles.headerSubtitle}>Menu Favorit Pilihan</Text>
        </View>

        {/* Categories Bar */}
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(item)}
                style={[
                  styles.categoryTab,
                  selectedCategory === item && styles.categoryTabActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryTabText,
                    selectedCategory === item && styles.categoryTabTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Grid List of Recipes */}
        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#C89B6D" />
            <Text style={styles.loadingText}>Memuat Resep...</Text>
          </View>
        ) : error ? (
          <View style={styles.centerContainer}>
            <Ionicons name="alert-circle-outline" size={48} color="#E25C5C" />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.retryButton}
              onPress={() => fetchRecipes(selectedCategory)}
            >
              <Text style={styles.retryButtonText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        ) : recipes.length === 0 ? (
          <View style={styles.centerContainer}>
            <Ionicons name="restaurant-outline" size={48} color="#7A6A5F" />
            <Text style={styles.errorText}>Tidak ada resep ditemukan.</Text>
          </View>
        ) : (
          <FlatList
            data={recipes}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            contentContainerStyle={styles.gridContainer}
            columnWrapperStyle={styles.gridRow}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;
              const category = item.cuisine || item.category || 'Resep';
              const title = item.name || item.title || 'Resep Lezat';
              const rating = item.rating || '4.5';
              const totalTime = (item.prepTimeMinutes || 0) + (item.cookTimeMinutes || 0);
              const timeText = totalTime > 0 ? `${totalTime} Mnt` : '15 Mnt';

              return (
                <TouchableOpacity
                  activeOpacity={0.95}
                  onPress={() => navigation.navigate('DetailRecipe', { id: item.id })}
                  style={styles.gridCard}
                >
                  <Image source={imageSource} style={styles.cardImage} resizeMode="cover" />
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardCategory}>{category}</Text>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {title}
                    </Text>

                    <View style={styles.metaRow}>
                      <View style={styles.ratingRow}>
                        <Ionicons name="star" size={14} color="#C89B6D" />
                        <Text style={styles.ratingText}>{rating}</Text>
                      </View>
                      <View style={styles.timeRow}>
                        <Ionicons name="time-outline" size={12} color="#7A6A5F" />
                        <Text style={styles.timeText}>{timeText}</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        )}
        <View style={styles.bottomSpacer} />
      </Animated.View>
    </SafeAreaView>
  );
};

export default RecipeListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3D2F2F',
    letterSpacing: 1.5,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A6A5F',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesList: {
    paddingHorizontal: 24,
    gap: 8,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8D8C9',
  },
  categoryTabActive: {
    backgroundColor: '#C89B6D',
    borderColor: '#C89B6D',
  },
  categoryTabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7A6A5F',
  },
  categoryTabTextActive: {
    color: '#FFFFFF',
  },
  gridContainer: {
    paddingHorizontal: 24,
    paddingTop: 4,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gridCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    overflow: 'hidden',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 110,
  },
  cardInfo: {
    padding: 12,
  },
  cardCategory: {
    fontSize: 9,
    fontWeight: '800',
    color: '#7A6A5F',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3D2F2F',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#3D2F2F',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  timeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7A6A5F',
  },
  bottomSpacer: {
    height: 100,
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
