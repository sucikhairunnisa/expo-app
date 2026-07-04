import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

const LanguageItem = ({ language, percent }) => {
  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Text style={styles.language}>{language}</Text>
        <Text style={styles.percent}>{percent}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
};

export default LanguageItem;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    width: '100%',
  },
  textRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  language: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3D2F2F',
  },
  percent: {
    fontSize: 11,
    fontWeight: '600',
    color: '#C89B6D',
  },
  track: {
    height: 6,
    backgroundColor: '#FAF3EA',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#C89B6D',
    borderRadius: 3,
  },
});
