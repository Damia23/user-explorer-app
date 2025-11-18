import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { User, useGetUsersQuery } from '../api/userApi';
import EmptyState from '../components/EmptyState';
import ScrollToTopButton from '../components/ScrollToTopButton';
import SortButton from '../components/SortButton';
import UserCard from '../components/UserCard';
import { RootState } from '../redux/store';
import { toggleFavourite } from '../redux/userSlice';

export default function UserFavouriteScreen() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const flatListRef = useRef<FlatList<User>>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { data: users, isLoading, error } = useGetUsersQuery();
  const { favourites, sortOrder } = useSelector((state: RootState) => state.userState);

  // Scroll to top function
  const scrollToTop = () => flatListRef.current?.scrollToOffset({ offset: 0, animated: true });

  // Show scroll-to-top button after scrolling 100px
  const handleScroll = (event: any) => setShowScrollTop(event.nativeEvent.contentOffset.y > 100);

  // Filter favourite users and sort
  const favouriteUsers = useMemo(() => {
    if (!users) return [];
    const favUsers = users.filter((user) => favourites.includes(user.id));
    return favUsers.sort((a, b) =>
      sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
  }, [users, favourites, sortOrder]);

  // Loading / Error / Empty states
  if (isLoading) return <CenteredMessage message="Loading users..." />;
  if (error) return <CenteredMessage message="Error loading users" />;
  if (favouriteUsers.length === 0) return <CenteredMessage><EmptyState message="No favourite user yet!" /></CenteredMessage>;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>My Favourites</Text>
      <View style={styles.headerRow}>
        <SortButton />
        <Text style={styles.totalText}>Total {favouriteUsers.length} users</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={favouriteUsers}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onScroll={handleScroll}
        scrollEventThrottle={16}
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
      />
      <ScrollToTopButton onPress={scrollToTop} visible={showScrollTop} />
    </SafeAreaView>
  );
}

// Reusable centered message wrapper
function CenteredMessage({ children, message }: { children?: React.ReactNode; message?: string }) {
  return (
    <View style={styles.centerContainer}>
      {children ?? <Text style={styles.centerText}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
  },
  centerText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
    alignItems: 'center'
  },
  totalText: {
    color: 'black',
    fontFamily: 'IBMPlexMono-Regular',
  },
  title: {
    fontSize: 20,
    fontFamily: 'IBMPlexMono-Regular',
    alignSelf: 'center',
    marginBottom: 10,
    marginTop: 20
  },
  separator: {
    height: 8,
  },
  listContent: {
    paddingBottom: 100,
  },
});


