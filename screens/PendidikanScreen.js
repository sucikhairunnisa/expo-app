import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const PendidikanScreen = () => {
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

  const educationHistory = [
    {
      level: 'Universitas',
      school: 'Universitas Yatsi Madani',
      major: 'S1 - Ilmu Komputer',
      period: '2023 - Sekarang',
      status: 'Mahasiswa Aktif - Semester 6',
      desc: 'Fokus pada Mobile Application Development, Rekayasa Perangkat Lunak, dan UI/UX Design.',
      icon: 'school',
    },
    {
      level: 'SMA',
      school: 'SMA Negeri 1 Kabupaten Tangerang',
      major: 'MIPA (Matematika & Ilmu Pengetahuan Alam)',
      period: '2020 - 2023',
      status: 'Lulus',
      desc: 'Aktif dalam kelas dan organisasi di sekolah.',
      icon: 'ribbon-outline',
    },
    {
      level: 'SMP',
      school: 'SMP Negeri 1 Balaraja',
      major: 'Pendidikan Menengah Pertama',
      period: '2017 - 2020',
      status: 'Lulus',
      desc: 'Mengikuti ekstrakulikuler paskibra dan juga pmr.',
      icon: 'book-outline',
    },
    {
      level: 'SD',
      school: 'MI Nurul Adzim',
      major: 'Pendidikan Dasar',
      period: '2011 - 2017',
      status: 'Lulus',
      desc: 'Mengembangkan minat awal pada sains dan komputer dasar.',
      icon: 'pencil-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Pendidikan</Text>
          <Text style={styles.headerSubtitle}>Riwayat Studi</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.timelineContainer}>
            {educationHistory.map((edu, index) => {
              const isLast = index === educationHistory.length - 1;

              return (
                <View key={index} style={styles.timelineItem}>
                  {/* Left Timeline Line and Circle */}
                  <View style={styles.timelineLeft}>
                    <View style={styles.timelineCircle}>
                      <Ionicons name={edu.icon} size={16} color="#FFFFFF" />
                    </View>
                    {!isLast && <View style={styles.timelineLine} />}
                  </View>

                  {/* Right Education Card */}
                  <View style={styles.educationCard}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.levelText}>{edu.level}</Text>
                      <Text style={styles.periodText}>{edu.period}</Text>
                    </View>
                    <Text style={styles.schoolText}>{edu.school}</Text>
                    {edu.major ? <Text style={styles.majorText}>{edu.major}</Text> : null}

                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{edu.status}</Text>
                    </View>

                    <Text style={styles.descText}>{edu.desc}</Text>
                  </View>
                </View>
              );
            })}
          </View>
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

export default PendidikanScreen;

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
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  timelineContainer: {
    paddingLeft: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16,
  },
  timelineCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#C89B6D', // Primary
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E8D8C9', // Border
    marginTop: 4,
    marginBottom: -24,
    zIndex: 1,
  },
  educationCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  levelText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#C89B6D',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  periodText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7A6A5F',
  },
  schoolText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3D2F2F',
  },
  majorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7A6A5F',
    marginTop: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FAF3EA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8D8C9',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#C89B6D',
  },
  descText: {
    fontSize: 12,
    color: '#3D2F2F',
    lineHeight: 18,
  },
  bottomSpacer: {
    height: 100,
  },
});
