import { greetings, inspirationalMessages, dailyTasks } from "./messages.js";

// Generate a radnom index and returns that element from the array
const randomMessage = (messageArray) => {
  const randomIndex = Math.floor(Math.random() * messageArray.length);

  return messageArray[randomIndex];
};

// Returns local hour (0-23)
const timeOfDay = () => {
  const hour = new Date().getHours();
  return hour;
};

// Returns greeting array element based on local time
const greeting = () => {
  if (timeOfDay() >= 5 && timeOfDay() < 12) {
    return greetings[0];
  } else if (timeOfDay() >= 12 && timeOfDay() < 18) {
    return greetings[1];
  } else if (timeOfDay() >= 18 || timeOfDay() < 5) {
    return greetings[2];
  } else {
    console.error("Unexpected error during greetings time determination.");
  }
};

console.log(`${greeting()}
${randomMessage(inspirationalMessages)}
Todays task: ${randomMessage(dailyTasks)}`);
