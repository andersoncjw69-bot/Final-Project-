import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';

export default function ChannelSidebar() {
  const channels = [
    { id: '1', name: 'general' },
    { id: '2', name: 'events' },
    { id: '3', name: 'announcements' },
    { id: '4', name: 'help' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Explore & Share</Text>
        <Ionicons name="chevron-down" size={20} color="#fff" />
      </View>

      {/* Channels List */}
      <ScrollView style={styles.channelsList}>
        <View style={styles.categoryContainer}>
          <Ionicons name="chevron-down" size={12} color="#8e9297" />
          <Text style={styles.categoryText}>TEXT CHANNELS</Text>
        </View>

        {channels.map((channel, index) => (
          <TouchableOpacity 
            key={channel.id} 
            style={[styles.channelItem, index === 0 && styles.activeChannel]}
          >
            <Feather name="hash" size={20} color={index === 0 ? '#fff' : '#8e9297'} />
            <Text style={[styles.channelText, index === 0 && styles.activeChannelText]}>
              {channel.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* User Profile Bar */}
      <View style={styles.profileBar}>
        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100?img=12' }} 
              style={styles.avatar} 
            />
            <View style={styles.statusIndicator} />
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.usernameText}>User123</Text>
            <Text style={styles.statusText}>Online</Text>
          </View>
        </View>
        <View style={styles.profileActions}>
          <TouchableOpacity style={styles.actionIcon}>
            <Ionicons name="mic" size={20} color="#b9bbbe" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIcon}>
            <Ionicons name="headset" size={20} color="#b9bbbe" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIcon}>
            <Ionicons name="settings-sharp" size={20} color="#b9bbbe" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2f3136',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#202225',
    elevation: 2,
  },
  headerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  channelsList: {
    flex: 1,
    paddingTop: 16,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  categoryText: {
    color: '#8e9297',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  channelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    borderRadius: 4,
  },
  activeChannel: {
    backgroundColor: 'rgba(79, 84, 92, 0.32)',
  },
  channelText: {
    color: '#8e9297',
    fontSize: 15,
    marginLeft: 8,
    fontWeight: '500',
  },
  activeChannelText: {
    color: '#fff',
  },
  profileBar: {
    height: 52,
    backgroundColor: '#292b2f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3ba55c',
    borderWidth: 2,
    borderColor: '#292b2f',
  },
  nameContainer: {
    justifyContent: 'center',
  },
  usernameText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  statusText: {
    color: '#b9bbbe',
    fontSize: 11,
  },
  profileActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    padding: 6,
  }
});
