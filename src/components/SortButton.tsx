import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { toggleSortOrder } from '../redux/userSlice';

const SortButton: React.FC = () => {
  const dispatch = useDispatch();
  const sortOrder = useSelector((state: RootState) => state.userState.sortOrder);

  return (
    <TouchableOpacity
      onPress={() => dispatch(toggleSortOrder())}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#e6f0ff', '#e6f0ff', '#e6f0ff']}
        style={styles.gradientButton}
      >
        <Text style={styles.text}>Sort | {sortOrder === 'asc' ? 'A–Z' : 'Z–A'}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default SortButton;

const styles = StyleSheet.create({
  gradientButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '500',
    color: 'black',
    fontFamily: 'IBMPlexMono-Regular',
    fontSize: 14,
  },
});

