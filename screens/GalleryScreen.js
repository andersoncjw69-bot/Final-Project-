import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Image,
  Text,
  RefreshControl,
  ActivityIndicator
} from 'react-native';

import { PhotoStorage } from '../services/PhotoStorage';
import { ImageOptimizer } from '../services/ImageOptimizer';

const GalleryScreen = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadPhotos = async () => {
    try {
      const data = await PhotoStorage.getPhotos();
      setPhotos(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadPhotos();
    setRefreshing(false);
  }, []);

  const renderItem = useCallback(({ item }) => {
    return (
      <Image
        source={ImageOptimizer.optimizeForList(item.uri)}
        style={{ width: 120, height: 120, margin: 5, borderRadius: 8 }}
      />
    );
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (photos.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No photos yet</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={photos}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        numColumns={3}
        contentContainerStyle={{ padding: 10 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </View>
  );

};

export default GalleryScreen;
