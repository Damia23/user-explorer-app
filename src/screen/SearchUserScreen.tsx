import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { User, useGetUsersQuery } from '../api/userApi';
import EmptyState from '../components/EmptyState';
import UserCard from '../components/UserCard';
import { RootState } from '../redux/store';
import { toggleFavourite } from '../redux/userSlice';

export default function SearchUserScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { data: users = [], isLoading, error } = useGetUsersQuery();
  const { favourites } = useSelector((state: RootState) => state.userState);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  // Filter logic
  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setFilteredUsers(users);
      return;
    }

    const lower = query.toLowerCase();
    const results = users.filter(
      (user) =>
        user.name.toLowerCase().includes(lower) ||
        user.email.toLowerCase().includes(lower)
    );

    setFilteredUsers(results);
  };

  // Initialize once user data loads
  useEffect(() => {
    if (users.length > 0) setFilteredUsers(users);
  }, [users]);

  if (isLoading) {
    return (
      <CenteredWrapper>
        <Text>Loading users...</Text>
      </CenteredWrapper>
    );
  }

  if (error) {
    return (
      <CenteredWrapper>
        <Text>Error loading users</Text>
      </CenteredWrapper>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={['#e6f0ff', 'white', 'white']}
        style={styles.gradient}
      >
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChangeText={handleSearch}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Ionicons name="search" size={16} style={styles.searchIcon} />
        </View>

        <Text style={styles.resultsText}>
          {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''} found
        </Text>

        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <UserCard
              user={item}
              isFavourite={favourites.includes(item.id)}
              onPress={() =>
                navigation.navigate('UserDetailScreen', {
                  userId: item.id.toString(),
                })
              }
              onFavouriteToggle={() => dispatch(toggleFavourite(item.id))}
            />
          )}
          ListEmptyComponent={
            <EmptyState message={ searchQuery ? 'No users found' : 'Start typing to search users'}/>
          }
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

function CenteredWrapper({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView style={styles.centeredContainer}>
      <View style={styles.centeredContainer}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f0ff',
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 16,
    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: 'grey',
    fontFamily: 'IBMPlexMono-Regular',
  },
  searchIcon: {
    color: '#333',
    marginLeft: 8,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'IBMPlexMono-Regular',
    marginBottom: 8,
    marginLeft: 4,
  },
  listContent: {
    paddingBottom: 30,
  },
  separator: {
    height: 10,
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyLottie: {
    width: 200,
    height: 200,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'IBMPlexMono-Regular',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
