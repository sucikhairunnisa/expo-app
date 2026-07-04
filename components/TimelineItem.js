import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TimelineItem = ({ role, company, period, desc, isLast = false }) => {
  return (
    <View style={styles.container}>
      {/* Left Timeline Indicator */}
      <View style={styles.leftCol}>
        <View style={styles.circle}>
          <Ionicons name="briefcase-outline" size={14} color="#FFFFFF" />
        </View>
        {!isLast && <View style={styles.line} />}
      </View>

      {/* Right Content */}
      <View style={styles.rightCol}>
        <View style={styles.header}>
          <Text style={styles.role}>{role}</Text>
          <Text style={styles.period}>{period}</Text>
        </View>
        <Text style={styles.company}>{company}</Text>
        <Text style={styles.desc}>{desc}</Text>
      </View>
    </View>
  );
};

export default TimelineItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
  },
  leftCol: {
    alignItems: 'center',
    marginRight: 16,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C89B6D', // Gold
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
    zIndex: 2,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#E8D8C9',
    marginTop: 4,
    marginBottom: 4,
    zIndex: 1,
  },
  rightCol: {
    flex: 1,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  role: {
    fontSize: 14,
    fontWeight: '800',
    color: '#3D2F2F',
    flex: 1,
    marginRight: 12,
  },
  period: {
    fontSize: 11,
    fontWeight: '600',
    color: '#C89B6D',
  },
  company: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A6A5F',
    marginTop: 2,
  },
  desc: {
    fontSize: 12,
    color: '#3D2F2F',
    lineHeight: 18,
    marginTop: 6,
  },
});
