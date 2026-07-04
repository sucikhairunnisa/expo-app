import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Text, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SkillProgress = ({ name, icon, level }) => {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: level,
      duration: 1000,
      delay: 100,
      useNativeDriver: false,
    }).start();
  }, [level, animatedWidth]);

  const widthPercent = animatedWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <View style={styles.titleGroup}>
          {icon && <Ionicons name={icon} size={16} color="#C89B6D" style={styles.icon} />}
          <Text style={styles.name}>{name}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{Math.round(level * 100)}%</Text>
        </View>
      </View>
      
      <View style={styles.barBackground}>
        <Animated.View style={[styles.barFill, { width: widthPercent }]} />
      </View>
    </View>
  );
};

export default SkillProgress;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    marginRight: 2,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3D2F2F',
  },
  badge: {
    backgroundColor: '#FAF3EA',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8D8C9',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#C89B6D',
  },
  barBackground: {
    height: 10,
    backgroundColor: '#FAF3EA',
    borderRadius: 5,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#C89B6D',
    borderRadius: 5,
  },
});
