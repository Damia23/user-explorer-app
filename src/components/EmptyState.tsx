import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
  message: string;
  lottieSource?: any; // optional, default to ghost animation
}

const EmptyState: React.FC<EmptyStateProps> = ({
  message,
  lottieSource = require('../../assets/lottie/ghost.json'),
}) => {
  return (
    <View style={styles.container}>
      <LottieView source={lottieSource} autoPlay loop style={styles.lottie} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
  },
  lottie: {
    width: 200,
    height: 200,
  },
  text: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'IBMPlexMono-Regular',
  },
});
