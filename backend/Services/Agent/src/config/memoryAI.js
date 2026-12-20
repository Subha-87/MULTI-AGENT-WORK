import { getMessages } from "../utils/getMessage.js";
import redis from "../../../../shared/redis/redis.js";


export const getMemory = async (conversationId) => {
  try {
    // Make redis key//
    const key = `messages-${conversationId}`;

    // Check Redis cache,Find Redis data besed on converstion id//
    const cached = await redis.get(key);
    if (cached) {
      return JSON.parse(cached); // if data found from redis return that data//
    }
    // if not found fetch messages from chat database(MongoDB)//
    const messages = await getMessages(conversationId);
    //console.log("database msg history:",messages)
   // Save messages in Redis for 24 hours//
    await redis.set(key,JSON.stringify(messages), "EX", 24 * 60 * 60);// save prefect format in redis//
    console.log("Messages saved in Redis");
    return messages;
  } catch (error) {
    console.error(error.message);
    return [];
  }
};

export const addMessage = async (conversationId, role, content) => {
  const key = `messages-${conversationId}`;
  const rawMessages = await redis.get(key);
  const messages = rawMessages ? JSON.parse(rawMessages) : [];
  // set message into redis//
  messages.push({
    role,
    content,
  });
  // check message limit//
  if (messages.length > 20) {
    messages.shift(); //->removed last messages//
  }
  await redis.set(key, JSON.stringify(messages));
};
