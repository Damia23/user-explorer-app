import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SearchBarProps {
  onPress: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onPress }) => {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.searchButton} onPress={onPress}>
        <Text style={styles.placeholder}>Search for User</Text>
        <Ionicons name="search" size={18} color="#333" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  searchButton: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  placeholder: {
    fontSize: 16,
    color: '#888',
    fontFamily: 'IBMPlexMono-Regular',
  },
});
