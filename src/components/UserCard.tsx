import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

interface UserCardProps {
  user: User;
  isFavourite: boolean;
  onPress: () => void;
  onFavouriteToggle: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, isFavourite, onPress, onFavouriteToggle }) => {
  return (
    <TouchableOpacity style={styles.userCard} onPress={onPress}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <Text style={styles.userPhone}>{user.phone}</Text>
      </View>

      <TouchableOpacity onPress={onFavouriteToggle}>
        <Ionicons
          name={isFavourite ? 'star' : 'star-outline'}
          size={24}
          color={isFavourite ? 'gold' : 'grey'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default UserCard;

const styles = StyleSheet.create({
  userCard: {
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#2c57f2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    color: 'white',
    fontFamily: 'IBMPlexMono-Regular',
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: { fontSize: 16, fontWeight: '500', marginBottom: 2, fontFamily: 'IBMPlexMono-Regular'},
  userEmail: { fontSize: 14, color: '#555', marginBottom: 2, fontFamily: 'IBMPlexMono-Regular' },
  userPhone: { fontSize: 14, color: '#555', fontFamily: 'IBMPlexMono-Regular' },
});
