import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'photos_v1';

export const PhotoStorage = {
  async getPhotos() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      const parsed = data ? JSON.parse(data) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.log('getPhotos error:', error);
      return [];
    }
  },

  async savePhotos(photos) {
    try {
      if (!Array.isArray(photos)) throw new Error('Photos must be array');
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
    } catch (error) {
      console.log('savePhotos error:', error);
    }
  },

  async addPhoto(photo) {
    if (!photo?.id || !photo?.uri) return [];

    const photos = await this.getPhotos();
    const updated = [{ ...photo, createdAt: Date.now() }, ...photos];

    await this.savePhotos(updated);
    return updated;
  },

  async clearPhotos() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.log('clearPhotos error:', error);
    }
  }
};
