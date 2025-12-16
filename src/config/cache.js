const NodeCache = require('node-cache');

// Create cache instance with TTL from env or default 1 hour
const cache = new NodeCache({
  stdTTL: process.env.CACHE_TTL || 3600,
  checkperiod: 600,
  useClones: false
});

// Cache middleware for Express
const cacheMiddleware = (duration) => {
  return (req, res, next) => {
    if (req.method !== 'GET') {
      return next();
    }

    const key = req.originalUrl || req.url;
    const cachedResponse = cache.get(key);

    if (cachedResponse) {
      return res.json(cachedResponse);
    }

    res.originalJson = res.json;
    res.json = (body) => {
      cache.set(key, body, duration || process.env.CACHE_TTL);
      res.originalJson(body);
    };

    next();
  };
};

// Clear cache by pattern
const clearCache = (pattern) => {
  const keys = cache.keys();
  const matchingKeys = keys.filter(key => key.includes(pattern));
  cache.del(matchingKeys);
};

module.exports = {
  cache,
  cacheMiddleware,
  clearCache
};
