import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUsersQuery } from '../api/userApi';
import { RootState } from '../redux/store';
import { toggleFavourite } from '../redux/userSlice';

interface RouteParams {
  userId: string;
}

export default function UserDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();

  const { userId } = route.params as RouteParams;
  const { data: users, isLoading, error } = useGetUsersQuery();
  const { favourites } = useSelector((state: RootState) => state.userState);

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (users && userId) {
      const foundUser = users.find((u: any) => u.id.toString() === userId);
      setUser(foundUser);
    }
  }, [users, userId]);

  const isFav = favourites.includes(user?.id);

  // Loading State
  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.infoText}>Loading user details...</Text>
      </SafeAreaView>
    );
  }

  // Error / Not Found
  if (error || !user) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.infoText}>User not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#e6f0ff', 'white', 'white']} style={styles.gradient}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding: 18}}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>User Details</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Avatar and Basic Info */}
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.userWebsite}>{user.website}</Text>

            {/* About User */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>About User:</Text>
              <Text style={styles.sectionText}>Username: {user.username}</Text>
              <Text style={styles.sectionText}>Phone: {user.phone}</Text>
              <Text style={styles.sectionText}>Website: {user.website}</Text>
            </View>

            {/* Address */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Address:</Text>
              <Text style={styles.sectionText}>{user.address.street}, {user.address.city}</Text>
              <Text style={styles.sectionText}>{user.address.zipcode}</Text>
            </View>

            {/* Company */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Company:</Text>
              <Text style={styles.sectionText}>Name: {user.company.name}</Text>
              <Text style={styles.sectionText}>Catch phrase: {user.company.catchPhrase}</Text>
              <Text style={styles.sectionText}>{user.company.bs}</Text>
            </View>

            {/* Favourite Button */}
            <TouchableOpacity 
              style={styles.favoriteButton} 
              onPress={() => dispatch(toggleFavourite(user.id))}
            >
              <Ionicons 
                name={isFav ? 'star' : 'star-outline'} 
                size={28} 
                color={isFav ? 'gold' : 'grey'} 
              />
              <Text style={styles.favoriteText}>
                {isFav ? 'Favourited' : 'Add to Favourites'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  gradient: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, marginTop: 10 },
  backButton: { padding: 8, borderRadius: 20, backgroundColor: 'white' },
  backButtonText: { 
    fontSize: 16, 
    color: '#007AFF', 
    fontWeight: '500', 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  title: { 
    flex: 1, 
    textAlign: 'center', 
    fontSize: 24, 
    fontWeight: '600', 
    color: 'black', 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  centerContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  infoText: { 
    fontSize: 16, 
    color: '#555', 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  userInfo: { 
    flex: 1 
  },
  avatarContainer: { 
    alignItems: 'center', 
    marginBottom: 20 
  },
  avatar: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: 'blue', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  avatarText: { 
    fontSize: 32, 
    color: 'white', 
    fontWeight: 'bold', 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  userName: { 
    fontSize: 24, 
    fontWeight: '600', 
    color: 'black', 
    textAlign: 'center', 
    marginBottom: 8, 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  userEmail: { 
    fontSize: 16, 
    color: '#666', 
    textAlign: 'center', 
    marginBottom: 4, 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  userWebsite: { 
    fontSize: 16, 
    color: '#666', 
    textAlign: 'center', 
    marginBottom: 20, 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  sectionContainer: { 
    backgroundColor: '#white', 
    borderRadius: 4, 
    padding: 8, 
    marginBottom: 16, 
    borderWidth: 1, 
    borderStyle: 'dotted', 
    borderColor: 'black' 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: 'black', 
    marginBottom: 5, 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  sectionText: { 
    fontSize: 14, 
    color: '#666', 
    marginBottom: 3, 
    fontFamily: 'IBMPlexMono-Regular' 
  },
  favoriteButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: 'white', 
    borderRadius: 25, 
    padding: 15, 
    borderWidth: 1, 
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 40
  },  
  favoriteText: { 
    fontSize: 16, 
    color: '#333', 
    marginLeft: 8, 
    fontWeight: '500', 
    fontFamily: 'IBMPlexMono-Regular' 
  },
});
