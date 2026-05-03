import Redis from "ioredis";

// production k liye retryStrategy + gracefulshutdown use krna hai for best 


const redis = new Redis(process.env.REDIS_URI);

redis.on("connect", () => {
    console.log("\n Redis is connected ")
});

redis.on("error", (err) => {
    console.error("Redis error: ", err)
});

export  { redis };