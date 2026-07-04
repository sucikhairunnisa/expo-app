import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from '../components/ProfileCard';
import AboutCard from '../components/AboutCard';
import SkillProgress from '../components/SkillProgress';
import TimelineItem from '../components/TimelineItem';
import StatisticCard from '../components/StatisticCard';
import ToolItem from '../components/ToolItem';
import LanguageItem from '../components/LanguageItem';

const BiodataScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideUp, {
        toValue: 0,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideUp]);

  const profileInfo = {
    fullname: 'Suci Khairunnisa',
    role: 'Mahasiswa Ilmu Komputer',
    univ: 'Universitas Yatsi Madani',
    location: 'Tangerang, Banten, Indonesia',
    email: 'sucikhairunnisa005@gmail.com',
    phone: '085776542628',
    avatar: require('../assets/images/profile.jpg'),
  };

  const aboutDescription = 'Saya merupakan mahasiswa Program Studi Ilmu Komputer Universitas Yatsi Madani yang memiliki minat mendalam pada pengembangan perangkat lunak mandiri, perancangan antarmuka pengguna, dan penerapan kecerdasan buatan.';
  const aboutTags = ['Mobile Development', 'UI UX', 'Artificial Intelligence', 'React Native', 'Machine Learning'];

  const skills = [
    { name: 'React Native', level: 0.85, icon: 'logo-react' },
    { name: 'JavaScript', level: 0.9, icon: 'logo-javascript' },
    { name: 'UI Design', level: 0.8, icon: 'color-palette-outline' },
    { name: 'AI', level: 0.7, icon: 'hardware-chip-outline' },
    { name: 'Mobile Development', level: 0.85, icon: 'phone-portrait-outline' },
    { name: 'Web Development', level: 0.75, icon: 'globe-outline' },
  ];

  const experiences = [
    {
      role: 'Mobile Apps Developer Intern',
      company: 'Tech Solutions Corp',
      period: 'Feb 2026 - Present',
      desc: 'Membantu merancang dan mengimplementasikan modul aplikasi berbasis React Native dan Expo.',
    },
    {
      role: 'UI/UX Design Specialist (Freelance)',
      company: 'Digital Creative Studio',
      period: 'Juni 2025 - Des 2025',
      desc: 'Membuat mockup aplikasi, riset pengguna, dan mendesain antarmuka modern di Figma.',
    },
  ];

  const stats = [
    { label: 'Project', value: '15+', icon: 'folder-open-outline' },
    { label: 'Sertifikat', value: '8+', icon: 'ribbon-outline' },
    { label: 'Workshop', value: '12+', icon: 'calendar-outline' },
    { label: 'Pengalaman', value: '2 Tahun', icon: 'briefcase-outline' },
  ];

  const tools = [
    { name: 'React Native', icon: 'logo-react' },
    { name: 'Expo', icon: 'cube-outline' },
    { name: 'JavaScript', icon: 'logo-javascript' },
    { name: 'Figma', icon: 'color-palette-outline' },
    { name: 'Firebase', icon: 'cloud-outline' },
    { name: 'MySQL', icon: 'server-outline' },
    { name: 'NodeJS', icon: 'logo-nodejs' },
    { name: 'GitHub', icon: 'logo-github' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Biodata Diri</Text>
          <Text style={styles.headerSubtitle}>Curriculum Vitae</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Profile Card Component */}
          <ProfileCard
            avatar={profileInfo.avatar}
            fullname={profileInfo.fullname}
            role={profileInfo.role}
            univ={profileInfo.univ}
            location={profileInfo.location}
            email={profileInfo.email}
            phone={profileInfo.phone}
          />

          {/* About Card Component */}
          <AboutCard
            title="Tentang Saya"
            description={aboutDescription}
            tags={aboutTags}
          />

          {/* Skill Ratings Card */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Kemampuan & Keahlian</Text>
            {skills.map((skill, index) => (
              <SkillProgress
                key={index}
                name={skill.name}
                level={skill.level}
                icon={skill.icon}
              />
            ))}
          </View>

          {/* Experience Vertical Timeline Card */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Pengalaman Kerja & Magang</Text>
            <View style={styles.timelineWrapper}>
              {experiences.map((exp, index) => (
                <TimelineItem
                  key={index}
                  role={exp.role}
                  company={exp.company}
                  period={exp.period}
                  desc={exp.desc}
                  isLast={index === experiences.length - 1}
                />
              ))}
            </View>
          </View>

          {/* Statistics Grid (2x2) */}
          <View style={styles.statsGrid}>
            {stats.map((item, index) => (
              <StatisticCard
                key={index}
                label={item.label}
                value={item.value}
                icon={item.icon}
              />
            ))}
          </View>

          {/* Tools Grid */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Tools & Platform</Text>
            <View style={styles.toolsWrapper}>
              {tools.map((tool, index) => (
                <ToolItem
                  key={index}
                  name={tool.name}
                  icon={tool.icon}
                />
              ))}
            </View>
          </View>

          {/* Language Section */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Bahasa</Text>
            <LanguageItem language="Bahasa Indonesia" percent={100} />
            <LanguageItem language="English" percent={75} />
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

export default BiodataScreen;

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
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3D2F2F',
    marginBottom: 20,
  },
  timelineWrapper: {
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  toolsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: 8,
    marginTop: 8,
  },
  bottomSpacer: {
    height: Platform.OS === 'ios' ? 120 : 90,
  },
});
