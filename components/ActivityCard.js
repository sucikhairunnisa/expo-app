import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ActivityCard = ({ id, time, title, category, completed, onPress }) => {
  const animatedOpacity = useRef(new Animated.Value(completed ? 0.6 : 1)).current;

  useEffect(() => {
    Animated.timing(animatedOpacity, {
      toValue: completed ? 0.6 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [completed, animatedOpacity]);

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Akademik':
        return '#C89B6D'; // Primary / Gold
      case 'Desain':
        return '#FF8B8B'; // Soft Red
      case 'Organisasi':
        return '#4FD1C5'; // Teal
      case 'Belajar':
        return '#9F7AEA'; // Purple
      default:
        return '#7A6A5F'; // Soft Grey
    }
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Akademik':
        return 'school-outline';
      case 'Desain':
        return 'color-palette-outline';
      case 'Organisasi':
        return 'people-outline';
      case 'Belajar':
        return 'book-outline';
      default:
        return 'ellipse-outline';
    }
  };

  const catColor = getCategoryColor(category);
  const catIcon = getCategoryIcon(category);

  return (
    <Animated.View style={[styles.cardContainer, { opacity: animatedOpacity }]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={styles.pressable}
      >
        {/* Left Section: Checkbox */}
        <View style={styles.leftCol}>
          <View
            style={[
              styles.checkbox,
              { borderColor: catColor },
              completed && { backgroundColor: catColor },
            ]}
          >
            {completed && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
          </View>
        </View>

        {/* Center Section: Details */}
        <View style={styles.centerCol}>
          <View style={styles.metaRow}>
            <View style={styles.timeContainer}>
              <Ionicons name="time-outline" size={12} color="#7A6A5F" />
              <Text style={styles.timeText}>{time}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: catColor + '12' }]}>
              <Ionicons name={catIcon} size={10} color={catColor} style={styles.badgeIcon} />
              <Text style={[styles.badgeText, { color: catColor }]}>{category}</Text>
            </View>
          </View>
          <Text style={[styles.title, completed && styles.titleCompleted]}>
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default ActivityCard;

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8D8C9',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 12,
    overflow: 'hidden',
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
  },
  leftCol: {
    marginRight: 16,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerCol: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7A6A5F',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeIcon: {
    marginRight: 4,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3D2F2F',
    lineHeight: 20,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#A5968A',
  },
});
