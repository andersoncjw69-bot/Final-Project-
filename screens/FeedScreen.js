import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Image } from 'react-native';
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

  if (loading) return <ActivityIndicator />;

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={{ alignItems: 'center', marginVertical: 8 }}
            onPress={() => console.log(`Pressed: ${item.title}`)}
          >
            <Image 
              source={{ uri: `https://loremflickr.com/320/320/${item.category}` }} 
              style={{ width: 150, height: 150, borderRadius: 10, marginBottom: 8 }} 
            />
            <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
            <Text>{item.location}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
