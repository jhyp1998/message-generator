import { greetings, inspirationalMessages, dailyTasks } from "./messages.js";

const randomMessage = (messageArray) => {
  const randomIndex = Math.floor(Math.random() * messageArray.length);

  return messageArray[randomIndex];
};

console.log(`${randomMessage(greetings)}
${randomMessage(inspirationalMessages)}
Todays task: ${randomMessage(dailyTasks)}`);
