import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo, useRef, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUsersQuery } from '../api/userApi';
import ScrollToTopButton from '../components/ScrollToTopButton';
import SortButton from '../components/SortButton';
import UserCard, { User } from '../components/UserCard';
import { RootState } from '../redux/store';
import { toggleFavourite } from '../redux/userSlice';

const UserListScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const flatListRef = useRef<FlatList<User>>(null);

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const { sortOrder, favourites } = useSelector((state: RootState) => state.userState);
  const { data: users, isLoading, error, refetch } = useGetUsersQuery();

  // Sort users based on sortOrder
  const sortedUsers = useMemo(() => {
    if (!users) return [];
    return [...users].sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      return sortOrder === 'asc'
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });
  }, [users, sortOrder]);

  // Show/hide scroll-to-top button
  const handleScroll = (event: any) => {
    setShowScrollTop(event.nativeEvent.contentOffset.y > 100);
  };

  const scrollToTop = () => flatListRef.current?.scrollToOffset({ offset: 0, animated: true });

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  };

  if (isLoading)
    return (
      <View style={styles.centerContainer}>
        <Text>Loading users...</Text>
      </View>
    );

  if (error)
    return (
      <View style={styles.centerContainer}>
        <Text>Error loading users</Text>
      </View>
    );

  const ListFooter = () => (
    <View style={styles.footer}>
      <Text style={styles.footerText}>End of list 🐟</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={['white', 'white', '#e6f0ff']} style={styles.gradient}>
        <Text style={styles.title}>User List</Text>
        <View style={styles.headerRow}>
          <SortButton />
          <Text style={styles.totalText}>Total {sortedUsers.length} users</Text>
        </View>
        <FlatList
          ref={flatListRef}
          data={sortedUsers}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <UserCard
              user={item}
              isFavourite={favourites.includes(item.id)}
              onPress={() =>
                navigation.navigate('UserDetailScreen', { userId: item.id.toString() })
              }
              onFavouriteToggle={() => dispatch(toggleFavourite(item.id))}
            />
          )}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          contentContainerStyle={styles.listContent}
          ListFooterComponent={ListFooter}
        />
      </LinearGradient>
      <ScrollToTopButton onPress={scrollToTop} visible={showScrollTop} />
    </SafeAreaView>
  );
};

export default UserListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 20
  },
  title: {
    fontSize: 20,
    fontFamily: 'IBMPlexMono-Regular',
    alignSelf: 'center',
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  totalText: {
    color: 'black',
    fontFamily: 'IBMPlexMono-Regular',
  },
  separator: {
    height: 10,
  },
  footer: {
    paddingVertical: 20,
    marginBottom: 20,
  },
  footerText: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    fontFamily: 'IBMPlexMono-Regular',
  },
  listContent: {
    paddingBottom: 40,
  },
});


