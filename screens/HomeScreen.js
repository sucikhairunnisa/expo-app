import React, { useState, useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/**
 * Helper component for Animated Cards with Spring Press scaling
 */
const PressableCard = ({ onPress, children, style, activeOpacity = 0.95 }) => {
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ width: '100%' }}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleValue }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

const HomeScreen = ({ navigation }) => {
  // Animation values for entrance
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpProfile = useRef(new Animated.Value(50)).current;
  const slideUpMenu = useRef(new Animated.Value(50)).current;
  const slideUpRecipes = useRef(new Animated.Value(50)).current;

  // Floating effect for profile avatar
  const avatarFloat = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance Animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideUpProfile, {
        toValue: 0,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.spring(slideUpMenu, {
        toValue: 0,
        friction: 7,
        delay: 150,
        useNativeDriver: true,
      }),
      Animated.spring(slideUpRecipes, {
        toValue: 0,
        friction: 8,
        delay: 250,
        useNativeDriver: true,
      }),
    ]).start();

    // Floating avatar animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(avatarFloat, {
          toValue: -6,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(avatarFloat, {
          toValue: 0,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [fadeAnim, slideUpProfile, slideUpMenu, slideUpRecipes, avatarFloat]);

  // Dynamic time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat Pagi 🌅';
    if (hour < 15) return 'Selamat Siang ☀️';
    if (hour < 19) return 'Selamat Sore 🌇';
    return 'Selamat Malam 🌙';
  };

  const student = {
    name: 'Suci Khairunnisa',
    nim: '23050733',
    major: 'Ilmu Komputer',
    class: 'Mahasiswa Aktif',
    semester: 'Semester 6',
    avatar: require('../assets/images/suci.jpg'),
  };

  const menuItems = [
    {
      id: 'biodata',
      title: 'Biodata / CV',
      subtitle: 'Info pribadi & karir',
      icon: 'person-outline',
      targetTab: 'Biodata',
    },
    {
      id: 'pendidikan',
      title: 'Pendidikan',
      subtitle: 'Riwayat studi lengkap',
      icon: 'school-outline',
      targetTab: 'Pendidikan',
    },
    {
      id: 'aktivitas',
      title: 'Aktivitas',
      subtitle: 'Kegiatan harian',
      icon: 'calendar-outline',
      targetTab: 'Aktivitas',
    },
    {
      id: 'resep',
      title: 'Recipe',
      subtitle: 'Koleksi resep',
      icon: 'restaurant-outline',
      targetTab: 'Recipe',
    },
  ];

  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(true);

  useEffect(() => {
    const fetchFeaturedRecipes = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/recipes?limit=6');
        const shuffled = (response.data.recipes || []).sort(() => Math.random() - 0.5);
        setFeaturedRecipes(shuffled);
      } catch (err) {
        console.error('Error fetching featured recipes:', err);
      } finally {
        setLoadingRecipes(false);
      }
    };
    fetchFeaturedRecipes();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>PortofolioKu</Text>
            <Text style={styles.headerGreeting}>{getGreeting()}</Text>
            <Text style={styles.headerUsername}>Halo, {student.name}</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.notificationButton}
            onPress={() => alert('Tidak ada notifikasi baru.')}
          >
            <Ionicons name="notifications-outline" size={22} color="#3D2F2F" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Profile Card */}
          <Animated.View style={{ transform: [{ translateY: slideUpProfile }] }}>
            <View style={styles.profileCard}>
              {/* Profile Image with float effect */}
              <Animated.View
                style={[
                  styles.avatarContainer,
                  { transform: [{ translateY: avatarFloat }] },
                ]}
              >
                <Image source={student.avatar} style={styles.profileAvatar} />
                <View style={styles.onlineIndicator} />
              </Animated.View>

              {/* Profile Details (Centered) */}
              <View style={styles.profileDetailsCentred}>
                <Text style={styles.studentNameCentred}>{student.name}</Text>
                <Text style={styles.studentNIMCentred}>NIM: {student.nim}</Text>
                <Text style={styles.studentMajorCentred}>{student.major}</Text>
                <Text style={styles.studentUnivCentred}>Universitas Yatsi Madani</Text>
              </View>

              {/* Spacing replaced badges */}
              <View style={styles.profileSpacing} />

              {/* Profile Description */}
              <Text style={styles.profileDescriptionCentred}>
                "Saya adalah Mahasiswa Program Studi Ilmu Komputer Universitas Yatsi Madani yang memiliki minat
                pada Mobile Development, Artificial Intelligence, UI/UX Design, dan Web Development."
              </Text>
            </View>
          </Animated.View>

          {/* Menu Utama Heading */}
          <View style={styles.sectionHeadingRow}>
            <View style={styles.sectionTitleWrapper}>
              <Ionicons name="grid-outline" size={20} color="#C89B6D" />
              <Text style={styles.sectionTitle}>Menu Utama</Text>
            </View>
          </View>

          {/* Menu Card Grid */}
          <Animated.View
            style={[styles.menuGrid, { transform: [{ translateY: slideUpMenu }] }]}
          >
            {menuItems.map((item) => (
              <View key={item.id} style={styles.gridCardContainer}>
                <PressableCard
                  onPress={() => navigation.navigate(item.targetTab)}
                  style={styles.gridMenuCard}
                >
                  <View style={styles.gridMenuIconWrapper}>
                    <Ionicons name={item.icon} size={26} color="#C89B6D" />
                  </View>
                  <Text style={styles.gridMenuTitle}>{item.title}</Text>
                  <Text style={styles.gridMenuSubtitle} numberOfLines={2}>
                    {item.subtitle}
                  </Text>
                </PressableCard>
              </View>
            ))}
          </Animated.View>

          {/* Recipe Pilihan Heading */}
          <View style={[styles.sectionHeadingRow, { marginTop: 28 }]}>
            <Text style={styles.sectionTitle}>Recipe Pilihan</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Recipe')}
            >
              <Text style={styles.seeAllButton}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          {/* Featured Recipe Horizontal Slider */}
          <Animated.View style={{ transform: [{ translateY: slideUpRecipes }] }}>
            {loadingRecipes ? (
              <View style={styles.recipeLoaderContainer}>
                <ActivityIndicator size="small" color="#C89B6D" />
                <Text style={styles.recipeLoaderText}>Memuat rekomendasi...</Text>
              </View>
            ) : (
              <FlatList
                horizontal
                data={featuredRecipes}
                keyExtractor={(item) => String(item.id)}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.recipeSlider}
                renderItem={({ item }) => {
                  const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;
                  const category = item.cuisine || item.category || 'Resep';
                  const title = item.name || item.title || 'Resep Lezat';
                  const rating = item.rating || '4.5';
                  const totalTime = (item.prepTimeMinutes || 0) + (item.cookTimeMinutes || 0);
                  const timeText = totalTime > 0 ? `${totalTime} Mnt` : '15 Mnt';

                  return (
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => navigation.navigate('DetailRecipe', { id: item.id })}
                      style={styles.recipeCard}
                    >
                      <Image source={imageSource} style={styles.recipeImage} resizeMode="cover" />
                      <View style={styles.recipeDetailsWrapper}>
                        <Text style={styles.recipeCategory}>{category}</Text>
                        <Text style={styles.recipeTitleText} numberOfLines={1}>
                          {title}
                        </Text>
                        <View style={styles.recipeMetaRow}>
                          <View style={styles.recipeRatingRow}>
                            <Ionicons name="star" size={14} color="#C89B6D" />
                            <Text style={styles.recipeRatingText}>{rating}</Text>
                          </View>
                          <View style={styles.recipeTimeRow}>
                            <Ionicons name="time-outline" size={14} color="#7A6A5F" />
                            <Text style={styles.recipeTimeText}>{timeText}</Text>
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </Animated.View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0', // Background utama
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3D2F2F', // Text Primary
    letterSpacing: 1.5,
  },
  headerGreeting: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A6A5F', // Text Secondary
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerUsername: {
    fontSize: 16,
    fontWeight: '700',
    color: '#C89B6D', // Primary
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF', // Card
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8D8C9', // Border
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 13,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E25C5C',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  profileCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4FD1C5',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  profileDetailsCentred: {
    alignItems: 'center',
    width: '100%',
  },
  studentNameCentred: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3D2F2F',
    textAlign: 'center',
  },
  studentNIMCentred: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A6A5F',
    marginTop: 4,
    textAlign: 'center',
  },
  studentMajorCentred: {
    fontSize: 14,
    fontWeight: '600',
    color: '#C89B6D',
    marginTop: 2,
    textAlign: 'center',
  },
  studentUnivCentred: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7A6A5F',
    marginTop: 2,
    textAlign: 'center',
  },
  profileSpacing: {
    height: 16,
  },
  profileDescriptionCentred: {
    fontSize: 13,
    color: '#3D2F2F',
    lineHeight: 20,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3D2F2F',
  },
  seeAllButton: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C89B6D', // Primary
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  gridCardContainer: {
    width: '48%',
    marginBottom: 4,
  },
  gridMenuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    minHeight: 130,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridMenuIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FAF3EA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  gridMenuTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#3D2F2F',
    textAlign: 'center',
  },
  gridMenuSubtitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7A6A5F',
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 14,
  },
  recipeSlider: {
    paddingRight: 24,
    gap: 14,
  },
  recipeCard: {
    width: 170,
    backgroundColor: '#FFFFFF', // Card
    borderRadius: 18, // Rounded 18 px
    borderWidth: 1,
    borderColor: '#E8D8C9',
    overflow: 'hidden',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 8,
  },
  recipeImage: {
    width: '100%',
    height: 100,
  },
  recipeDetailsWrapper: {
    padding: 12,
  },
  recipeCategory: {
    fontSize: 10,
    fontWeight: '700',
    color: '#7A6A5F',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  recipeTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3D2F2F',
    marginTop: 4,
  },
  recipeMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  recipeRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recipeRatingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3D2F2F',
  },
  recipeTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recipeTimeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#7A6A5F',
  },
  bottomSpacer: {
    height: Platform.OS === 'ios' ? 120 : 90,
  },
  recipeLoaderContainer: {
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    gap: 8,
    marginRight: 24,
    width: 170,
  },
  recipeLoaderText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#7A6A5F',
    textAlign: 'center',
  },
});
