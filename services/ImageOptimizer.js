export const ImageOptimizer = {
  optimizeForList(uri) {
    return {
      uri,
      cache: 'force-cache',
    };
  },

  getThumbnail(uri) {
    return {
      uri,
      cache: 'force-cache',
    };
  }
};
