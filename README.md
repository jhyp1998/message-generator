# Daily Spark

**Daily Spark** is a command-line motivational message generator built with JavaScript. Each execution combines a time-based greeting, a randomly selected inspirational message, and a daily challenge to create a personalised experience.

## Features

- **Time-Based Greetings:** Automatically displays an appropriate greeting (Good Morning, Good Afternoon, or Good Evening) based on the user's local time.
- **Inspirational Messages:** Randomly selects a motivational message from a predefined collection.
- **Daily Challenges:** Suggests a randomly selected activity to encourage productivity, creativity, or personal well-being.
- **Dynamic Message Generation:** Combines all three components into a formatted message each time the application runs.

## Technologies

- **JavaScript (ES6+)** — Application logic and message generation.
- **Node.js** — Executes the JavaScript application locally.
- **Git & GitHub** — Version control and project management.

## Getting Started

### Prerequisites

- Node.js installed on your computer.
- Git (if cloning the repository).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/jhyp1998/message-generator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd message-generator
   ```

3. Run the application:

   ```bash
   node main.js
   ```

No additional dependencies are required.

## Example Output

```text
Good Morning!
Progress matters more than perfection.
Todays task: Spend 15 minutes learning something new.
```

The greeting changes according to the local time, while the inspirational message and daily challenge are randomly selected on each execution.

## Project Structure

- **main.js** — Contains the application logic, including random message selection, time-based greetings, and terminal output.
- **messages.js** — Stores the predefined greetings, inspirational messages, and daily challenges.
- **README.md** — Provides project information and usage instructions.
- **.gitignore** — Specifies files and directories excluded from version control.
