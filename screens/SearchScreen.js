import React, { useState } from 'react';
import { View, SectionList, Text, TextInput } from 'react-native';
import CommunityAPI from '../services/CommunityAPI';

export default function SearchScreen() {

  const [results, setResults] = useState({
    events: [],
    locations: [],
    people: [],
  });

  const handleSearch = async (text) => {
    const data = await CommunityAPI.searchContent(text);
    setResults(data);
  };

  const sections = [
    { title: 'Events', data: results.events },
    { title: 'Locations', data: results.locations },
    { title: 'People', data: results.people },
  ].filter(section => section.data.length > 0);

  return (
    <View style={{ flex: 1 }}>
      <TextInput placeholder="Search..." onChangeText={handleSearch} />

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.title || item.location}</Text>}
        renderSectionHeader={({ section }) => (
          <Text>{section.title}</Text>
        )}
      />
    </View>
  );
}
