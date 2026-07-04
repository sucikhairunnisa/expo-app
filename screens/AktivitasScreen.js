import React, { useState, useEffect, useRef } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActivityCard from '../components/ActivityCard';
import FloatingButton from '../components/FloatingButton';
import ProgressCircle from '../components/ProgressCircle';

const AktivitasScreen = () => {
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

  // Tasks state
  const [tasks, setTasks] = useState([
    { id: 1, time: '07:00 - 16:00', title: 'Bekerja', category: 'Karier', completed: true },
    { id: 2, time: '18:30 - 20:00', title: 'Jadwal kelas pertama', category: 'Akademik', completed: false },
    { id: 3, time: '20:00 - 21:30', title: 'Jadwal kelas kedua', category: 'Akademik', completed: false },
    { id: 4, time: '21:40 - 22:20', title: 'Perjalanan pulang', category: 'Keseharian', completed: true },
    { id: 5, time: '22:30 - 05:00', title: 'Istirahat', category: 'Istirahat', completed: false },
    { id: 6, time: '05:00 - 07:00', title: 'Siap siap berangkat bekerja', category: 'Karier', completed: false },
  ]);

  // Modal form states
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newCategory, setNewCategory] = useState('Akademik');

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = () => {
    if (!newTitle.trim() || !newTime.trim()) {
      Alert.alert('Perhatian', 'Harap isi semua kolom!');
      return;
    }
    const newTask = {
      id: Date.now(),
      time: newTime,
      title: newTitle,
      category: newCategory,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTitle('');
    setNewTime('');
    setNewCategory('Akademik');
    setModalVisible(false);
  };

  const getFormattedDate = () => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const date = new Date();
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTextCol}>
            <Text style={styles.headerDate}>{getFormattedDate()}</Text>
            <Text style={styles.headerGreeting}>Semoga aktivitas hari ini berjalan lancar.</Text>
          </View>
          <View style={styles.headerIconContainer}>
            <Ionicons name="calendar-outline" size={22} color="#C89B6D" />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Summary Row */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Ionicons name="list-outline" size={20} color="#C89B6D" />
              <Text style={styles.summaryValue}>{totalTasks}</Text>
              <Text style={styles.summaryLabel}>Hari Ini</Text>
            </View>
            <View style={styles.summaryCard}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#4FD1C5" />
              <Text style={[styles.summaryValue, { color: '#4FD1C5' }]}>{completedTasks}</Text>
              <Text style={styles.summaryLabel}>Selesai</Text>
            </View>
            <View style={styles.summaryCard}>
              <Ionicons name="time-outline" size={20} color="#FF8B8B" />
              <Text style={[styles.summaryValue, { color: '#FF8B8B' }]}>{pendingTasks}</Text>
              <Text style={styles.summaryLabel}>Belum</Text>
            </View>
          </View>

          {/* Agenda Section */}
          <Text style={styles.sectionTitle}>Agenda Tugas</Text>
          <View style={styles.taskList}>
            {tasks.map((task) => (
              <ActivityCard
                key={task.id}
                time={task.time}
                title={task.title}
                category={task.category}
                completed={task.completed}
                onPress={() => toggleTask(task.id)}
              />
            ))}
          </View>

          {/* Statistics Progress Circle */}
          <View style={styles.statsCard}>
            <Text style={styles.statsCardTitle}>Progress Hari Ini</Text>
            <View style={styles.statsContentRow}>
              <ProgressCircle
                total={totalTasks}
                completed={completedTasks}
                size={110}
                strokeWidth={9}
              />
              <View style={styles.statsTextCol}>
                <Text style={styles.statsHeading}>Luar Biasa!</Text>
                <Text style={styles.statsSubtext}>
                  Anda telah menyelesaikan {completedTasks} dari {totalTasks} agenda harian Anda.
                </Text>
              </View>
            </View>
          </View>

          {/* Quote Card */}
          <View style={styles.quoteCard}>
            <Ionicons name="ribbon" size={22} color="#C89B6D" style={styles.quoteIcon} />
            <Text style={styles.quoteText}>
              "Sedikit kemajuan setiap hari akan menghasilkan perubahan besar."
            </Text>
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>

        {/* Floating Action Button */}
        <FloatingButton onPress={() => setModalVisible(true)} />

        {/* Modal Tambah Aktivitas */}
        <Modal
          visible={modalVisible}
          animationType="fade"
          transparent={true}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <Animated.View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Tambah Aktivitas</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={22} color="#7A6A5F" />
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nama Aktivitas</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Misal: Belajar React Native"
                  placeholderTextColor="#A5968A"
                  value={newTitle}
                  onChangeText={setNewTitle}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Waktu / Jam</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Misal: 19:30 - 21:00"
                  placeholderTextColor="#A5968A"
                  value={newTime}
                  onChangeText={setNewTime}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Kategori</Text>
                <View style={styles.categorySelector}>
                  {['Akademik', 'Desain', 'Organisasi', 'Belajar'].map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setNewCategory(cat)}
                      style={[
                        styles.catOption,
                        newCategory === cat && styles.catOptionActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.catOptionText,
                          newCategory === cat && styles.catOptionTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleAddTask}
                style={styles.saveButton}
              >
                <Text style={styles.saveButtonText}>Simpan</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Modal>
      </Animated.View>
    </SafeAreaView>
  );
};

export default AktivitasScreen;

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
    paddingBottom: 12,
  },
  headerTextCol: {
    flex: 1,
    marginRight: 16,
  },
  headerDate: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3D2F2F',
    letterSpacing: 0.5,
  },
  headerGreeting: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A6A5F',
    marginTop: 4,
  },
  headerIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8D8C9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#C89B6D',
    marginVertical: 4,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#7A6A5F',
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3D2F2F',
    marginBottom: 16,
  },
  taskList: {
    marginBottom: 24,
  },
  statsCard: {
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
  statsCardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#3D2F2F',
    marginBottom: 16,
  },
  statsContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  statsTextCol: {
    flex: 1,
  },
  statsHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#C89B6D',
  },
  statsSubtext: {
    fontSize: 12,
    color: '#7A6A5F',
    lineHeight: 18,
    marginTop: 4,
    fontWeight: '500',
  },
  quoteCard: {
    backgroundColor: '#FAF3EA',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    alignItems: 'center',
    marginBottom: 20,
  },
  quoteIcon: {
    marginBottom: 8,
  },
  quoteText: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#7A6A5F',
    textAlign: 'center',
    lineHeight: 18,
    fontWeight: '600',
  },
  bottomSpacer: {
    height: Platform.OS === 'ios' ? 120 : 90,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(61, 47, 47, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3D2F2F',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7A6A5F',
    marginBottom: 6,
  },
  textInput: {
    height: 48,
    backgroundColor: '#FFFBF7',
    borderWidth: 1,
    borderColor: '#E8D8C9',
    borderRadius: 12,
    paddingHorizontal: 16,
    color: '#3D2F2F',
    fontSize: 14,
  },
  categorySelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFBF7',
    borderWidth: 1,
    borderColor: '#E8D8C9',
    borderRadius: 10,
  },
  catOptionActive: {
    backgroundColor: '#C89B6D',
    borderColor: '#C89B6D',
  },
  catOptionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7A6A5F',
  },
  catOptionTextActive: {
    color: '#FFFFFF',
  },
  saveButton: {
    height: 48,
    backgroundColor: '#C89B6D',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
