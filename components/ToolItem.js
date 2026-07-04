import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ToolItem = ({ name, icon }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon || 'cube-outline'} size={20} color="#C89B6D" />
      </View>
      <Text style={styles.name} numberOfLines={1}>{name}</Text>
    </View>
  );
};

export default ToolItem;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '22%', // ~4 items per row
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8D8C9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    marginBottom: 6,
  },
  name: {
    fontSize: 10,
    fontWeight: '700',
    color: '#3D2F2F',
    textAlign: 'center',
  },
});
