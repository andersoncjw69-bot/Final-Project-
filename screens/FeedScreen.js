import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Image, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import CommunityAPI from '../services/CommunityAPI';

export default function FeedScreen() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await CommunityAPI.fetchEvents();
      setEvents(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5865F2" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="menu" size={24} color="#fff" style={styles.menuIcon} />
        <Feather name="hash" size={24} color="#8e9297" />
        <Text style={styles.headerTitle}>general</Text>
      </View>

      <FlatList
        contentContainerStyle={styles.listContent}
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.messageContainer}>
            <Image 
              source={{ uri: `https://i.pravatar.cc/100?img=${index + 1}` }} 
              style={styles.avatar} 
            />
            <View style={styles.messageContent}>
              <View style={styles.messageHeader}>
                <Text style={styles.username}>{item.organizer}</Text>
                <Text style={styles.timestamp}>Today at 10:45 AM</Text>
              </View>
              <Text style={styles.messageText}>
                <Text style={{fontWeight: 'bold'}}>{item.title}</Text>{"\n"}
                {item.description}
              </Text>
              <View style={styles.attachment}>
                <View style={styles.attachmentContent}>
                  <Text style={styles.attachmentTitle}>Event Location</Text>
                  <Text style={styles.attachmentDesc}>{item.location}</Text>
                </View>
              </View>
            </View>
          </View>
        )}
      />

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.inputBox}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="add-circle" size={24} color="#b9bbbe" />
          </TouchableOpacity>
          <TextInput 
            style={styles.textInput}
            placeholder="Message #general"
            placeholderTextColor="#72767d"
          />
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="happy" size={24} color="#b9bbbe" />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#36393f',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#36393f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#202225',
    backgroundColor: '#36393f',
    elevation: 4,
  },
  menuIcon: {
    marginRight: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  listContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 16,
    marginTop: 2,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  username: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  timestamp: {
    color: '#72767d',
    fontSize: 12,
  },
  messageText: {
    color: '#dcddde',
    fontSize: 15,
    lineHeight: 22,
  },
  attachment: {
    marginTop: 8,
    backgroundColor: '#2f3136',
    borderLeftWidth: 4,
    borderLeftColor: '#5865F2',
    borderRadius: 4,
    padding: 12,
  },
  attachmentTitle: {
    color: '#5865F2',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  attachmentDesc: {
    color: '#dcddde',
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#36393f',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#40444b',
    borderRadius: 24,
    paddingHorizontal: 16,
    minHeight: 44,
  },
  textInput: {
    flex: 1,
    color: '#dcddde',
    fontSize: 15,
    paddingVertical: 10,
  },
  iconButton: {
    paddingHorizontal: 4,
  }
});
