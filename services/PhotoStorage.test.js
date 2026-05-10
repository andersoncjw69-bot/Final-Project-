import { PhotoStorage } from './PhotoStorage';

describe('PhotoStorage', () => {
  it('returns empty array when no data exists', async () => {
    const result = await PhotoStorage.getPhotos();
    expect(Array.isArray(result)).toBe(true);
  });

  it('adds photo correctly', async () => {
    const photo = { id: '1', uri: 'test.jpg' };
    const result = await PhotoStorage.addPhoto(photo);

    expect(result.length).toBeGreaterThan(0);
  });
});
