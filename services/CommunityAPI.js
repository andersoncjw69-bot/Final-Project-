const MOCK_EVENTS = [
  {
    id: 1,
    title: 'Community Cleanup Day',
    description: 'Join us for cleanup',
    category: 'volunteer',
    location: 'Central Park',
    organizer: 'Green Team',
  },
  {
    id: 2,
    title: 'Food Festival',
    description: 'Enjoy local food',
    category: 'food',
    location: 'City Square',
    organizer: 'Food Club',
  },
];

export default class CommunityAPI {

  // ✅ TODO #1
  static async fetchEvents() {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_EVENTS;
    } catch (error) {
      throw new Error('Failed to load events');
    }
  }

  // ✅ TODO #2
  static async searchContent(query) {
    try {
      if (!query || query.length < 2) {
        return { events: [], locations: [], people: [] };
      }

      const q = query.toLowerCase();

      const events = MOCK_EVENTS.filter(e =>
        e.title.toLowerCase().includes(q)
      );

      const locations = MOCK_EVENTS.filter(e =>
        e.location.toLowerCase().includes(q)
      );

      const people = MOCK_EVENTS.filter(e =>
        e.organizer.toLowerCase().includes(q)
      );

      return { events, locations, people };

    } catch (error) {
      throw new Error('Search failed');
    }
  }

  // Share feature (simple mock)
  static async shareContent(content) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      return { success: true };
    } catch (e) {
      throw new Error('Share failed');
    }
  }
}
