import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface TabItemProps {
  icon: string;
  label: string;
}

const TabItem: React.FC<TabItemProps> = ({ icon, label }) => {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={20} color="#007AFF" />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

export default TabItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    fontFamily: 'IBMPlexMono-Regular',
  },
});
