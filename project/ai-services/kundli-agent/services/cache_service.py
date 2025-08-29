"""
Cache Service - Handles caching for improved performance
"""

import json
import time
import logging
from typing import Any, Optional

logger = logging.getLogger(__name__)

class CacheService:
    def __init__(self, use_redis=False):
        self.use_redis = use_redis
        self.memory_cache = {}
        self.redis_client = None
        
        if use_redis:
            try:
                import redis
                self.redis_client = redis.Redis(
                    host='localhost',
                    port=6379,
                    db=0,
                    decode_responses=True
                )
                # Test connection
                self.redis_client.ping()
                logger.info("Redis cache initialized successfully")
            except Exception as e:
                logger.warning(f"Redis not available, falling back to memory cache: {str(e)}")
                self.use_redis = False
    
    def get(self, key: str) -> Optional[Any]:
        """Get value from cache"""
        try:
            if self.use_redis and self.redis_client:
                value = self.redis_client.get(key)
                if value:
                    return json.loads(value)
            else:
                # Memory cache with expiration
                if key in self.memory_cache:
                    data, expiry = self.memory_cache[key]
                    if time.time() < expiry:
                        return data
                    else:
                        del self.memory_cache[key]
            
            return None
            
        except Exception as e:
            logger.error(f"Error getting from cache: {str(e)}")
            return None
    
    def set(self, key: str, value: Any, ttl: int = 3600) -> bool:
        """Set value in cache with TTL (time to live) in seconds"""
        try:
            if self.use_redis and self.redis_client:
                self.redis_client.setex(key, ttl, json.dumps(value, default=str))
            else:
                # Memory cache with expiration
                expiry = time.time() + ttl
                self.memory_cache[key] = (value, expiry)
                
                # Clean up expired entries periodically
                self._cleanup_memory_cache()
            
            return True
            
        except Exception as e:
            logger.error(f"Error setting cache: {str(e)}")
            return False
    
    def delete(self, key: str) -> bool:
        """Delete key from cache"""
        try:
            if self.use_redis and self.redis_client:
                self.redis_client.delete(key)
            else:
                if key in self.memory_cache:
                    del self.memory_cache[key]
            
            return True
            
        except Exception as e:
            logger.error(f"Error deleting from cache: {str(e)}")
            return False
    
    def clear(self) -> bool:
        """Clear all cache"""
        try:
            if self.use_redis and self.redis_client:
                self.redis_client.flushdb()
            else:
                self.memory_cache.clear()
            
            return True
            
        except Exception as e:
            logger.error(f"Error clearing cache: {str(e)}")
            return False
    
    def _cleanup_memory_cache(self):
        """Clean up expired entries from memory cache"""
        try:
            current_time = time.time()
            expired_keys = [
                key for key, (_, expiry) in self.memory_cache.items()
                if current_time >= expiry
            ]
            
            for key in expired_keys:
                del self.memory_cache[key]
                
        except Exception as e:
            logger.error(f"Error cleaning up memory cache: {str(e)}")
    
    def get_stats(self) -> dict:
        """Get cache statistics"""
        try:
            if self.use_redis and self.redis_client:
                info = self.redis_client.info()
                return {
                    'type': 'redis',
                    'keys': info.get('db0', {}).get('keys', 0),
                    'memory_usage': info.get('used_memory_human', 'Unknown')
                }
            else:
                return {
                    'type': 'memory',
                    'keys': len(self.memory_cache),
                    'memory_usage': 'Unknown'
                }
                
        except Exception as e:
            logger.error(f"Error getting cache stats: {str(e)}")
            return {'type': 'unknown', 'keys': 0, 'memory_usage': 'Unknown'}