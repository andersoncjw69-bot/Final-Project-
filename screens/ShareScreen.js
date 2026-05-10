import React, { useState } from 'react';
import { View, TextInput, Button, Alert, Share } from 'react-native';
import CommunityAPI from '../services/CommunityAPI';

export default function ShareScreen() {

  const [text, setText] = useState('');

  const handleShare = async () => {
    if (!text.trim()) {
      Alert.alert('Enter something');
      return;
    }

    try {
      const result = await Share.share({
        message: text,
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
        setText('');
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        placeholder="Share something..."
        value={text}
        onChangeText={setText}
      />
      <Button title="Share" onPress={handleShare} />
    </View>
  );
}
