import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ServerSidebar() {
  const servers = [
    { id: '1', name: 'Home', icon: 'planet' },
    { id: '2', name: 'React', icon: 'logo-react' },
    { id: '3', name: 'Gaming', icon: 'game-controller' },
    { id: '4', name: 'Music', icon: 'musical-notes' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {servers.map((server, index) => (
          <View key={server.id} style={styles.serverWrapper}>
            {index === 1 && <View style={styles.activeIndicator} />}
            <TouchableOpacity 
              style={[
                styles.serverIcon, 
                index === 1 ? styles.activeServer : null
              ]}
            >
              <Ionicons 
                name={server.icon} 
                size={28} 
                color={index === 1 ? '#fff' : '#dcddde'} 
              />
            </TouchableOpacity>
          </View>
        ))}
        
        <View style={styles.separator} />
        
        <TouchableOpacity style={styles.serverIcon}>
          <Ionicons name="add" size={28} color="#1abc9c" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.serverIcon}>
          <Ionicons name="compass" size={28} color="#dcddde" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 72,
    backgroundColor: '#1e1e1e', // Slightly darker than Discord
    height: '100%',
    paddingTop: 10,
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  serverWrapper: {
    position: 'relative',
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: '25%',
    height: '50%',
    width: 4,
    backgroundColor: '#fff',
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  serverIcon: {
    width: 48,
    height: 48,
    borderRadius: 20, // slightly squarer than Discord's fully round default
    backgroundColor: '#2d2d2d',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  activeServer: {
    borderRadius: 14,
    backgroundColor: '#1abc9c', // Teal instead of Blurple
  },
  separator: {
    width: 32,
    height: 2,
    backgroundColor: '#2d2d2d',
    marginVertical: 8,
    borderRadius: 1,
  }
});
