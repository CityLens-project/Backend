import { RedisCacheProvider } from "../../pkg/cache/redis.js";
import { env } from "../config/env.js";

export const cacheProvider = new RedisCacheProvider({
  // port: env.redis.port,
  // host: env.redis.host,
  // token: env.redis.token || "",
  url: env.redis.url,
});

async function testCacheServer() {
  await cacheProvider.set("key", "Redis cache connected successfully", 60);
  const test = await cacheProvider.get("key");
  console.log(test);
}
testCacheServer();
