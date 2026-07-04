import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProfileCard = ({ avatar, fullname, role, univ, location, email, phone }) => {
  return (
    <View style={styles.card}>
      <View style={styles.avatarContainer}>
        <Image source={avatar} style={styles.avatar} />
      </View>
      <Text style={styles.fullname}>{fullname}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.univ}>{univ}</Text>
      
      <View style={styles.divider} />
      
      <View style={styles.contactContainer}>
        <View style={styles.contactItem}>
          <Ionicons name="location-outline" size={16} color="#C89B6D" />
          <Text style={styles.contactText} numberOfLines={1}>{location}</Text>
        </View>
        <View style={styles.contactItem}>
          <Ionicons name="mail-outline" size={16} color="#C89B6D" />
          <Text style={styles.contactText} numberOfLines={1}>{email}</Text>
        </View>
        <View style={styles.contactItem}>
          <Ionicons name="call-outline" size={16} color="#C89B6D" />
          <Text style={styles.contactText} numberOfLines={1}>{phone}</Text>
        </View>
      </View>
    </View>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  card: {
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
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    width: 106,
    height: 106,
    borderRadius: 53,
    borderWidth: 3,
    borderColor: '#C89B6D', // Gold
    padding: 2,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  fullname: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3D2F2F',
    textAlign: 'center',
  },
  role: {
    fontSize: 14,
    fontWeight: '600',
    color: '#C89B6D',
    marginTop: 4,
    textAlign: 'center',
  },
  univ: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7A6A5F',
    marginTop: 2,
    textAlign: 'center',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#E8D8C9',
    marginVertical: 18,
  },
  contactContainer: {
    width: '100%',
    gap: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  contactText: {
    fontSize: 13,
    color: '#3D2F2F',
    fontWeight: '500',
    flex: 1,
  },
});
