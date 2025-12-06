import { createClient } from "redis";
export const redisClient = createClient();


redisClient.on("connect", ()=> console.log("redis Connected"));
redisClient.on("error", (err)=> console.log("redis Error: ", err));

redisClient.connect();