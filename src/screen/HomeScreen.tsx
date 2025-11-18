import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../components/SearchBar';
import TabItem from '../components/TabItem';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#e6f0ff', 'white', 'white']} style={styles.gradient}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome to User Explorer!🌏</Text>
          <SearchBar onPress={() => navigation.navigate('Search')} />
          <Text style={styles.infoText}> Use the tabs below to navigate between different views:</Text>

          <LinearGradient colors={['white', 'white', '#e6f0ff']} style={styles.tabInfo}>
            <TabItem icon="home" label="Home - This screen" />
            <TabItem icon="search" label="Search - Find users" />
            <TabItem icon="people" label="Users - View listed users" />
            <TabItem icon="heart" label="Favourites - Your saved users" />
            <View style={styles.emojiRow}>
              <Text>🪸🦑🐟🐠🐡🐙🪸</Text>
            </View>
          </LinearGradient>

        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  gradient: {
    flex: 1,
    padding: 18,
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: '600',
    color: 'black',
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'IBMPlexMono-Regular',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
    fontFamily: 'IBMPlexMono-Regular',
  },
  tabInfo: {
    width: '100%',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#d0d8e5',
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tabText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    fontFamily: 'IBMPlexMono-Regular',
  },
  emojiRow: {
    alignItems: 'center',
    paddingTop: 15,
  },
});

