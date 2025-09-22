
// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,   // Take input from the standard input (keyboard)
  output: process.stdout  // Output text to the console
});

// Title for the bot
const title = "THE CHATTER BOT";

// Initialize variables
let myName = "Guest12345";  // Default name if user doesn't provide one
let chatCount = 0;          // Counter to track how many times the user has chatted

/**
 * Function that repeatedly asks the user for input (chatting loop)
 */
function AskFunction() {
  // Prompt the user to say something (or type "exit" to quit)
  readline.question('Press Enter to continue to the next line. (type "exit" to quit): ', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("Thanks for hearing my story, " + myName + ". BYE!"); // Farewell message
      console.log("You've read " + chatCount + " lines."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    // If the user didn't type "exit", keep chatting
    //* console.log("You said: "+input);
    //* console.log("That's great", myName, "! Tell me more."); // Acknowledge the user's input

    // Increment chatCount by 1 each time the user chats
    chatCount = chatCount + 1;
    console.log("This is line " + chatCount); // Show how many chats have happened

   
    if (chatCount === 1) {
      console.log("Once upon a time...");
    }

    if (chatCount === 2) {
      console.log("There was a brave knight named " + myName);

    }

    if (chatCount === 3) {
      console.log(myName + " fought a dragon to save the kingdom.");

    }

    if (chatCount === 4) {
      console.log("The kingdom was saved, and " + myName + " was hailed as a hero!");

    }
     // If the user has chatted 5 times, end the conversation and prompt for payment
    if (chatCount === 5) {
      console.log("The end."); // Alert user they've hit the limit
      console.log("You have read through all 5 lines."); // Prompt for payment
      readline.close(); // End the chat
      return;
    }

    // Recursively call the AskFunction() to keep the chat going
    AskFunction();
  });
}

/**
 * Function to ask for the user's name before starting the conversation
 */
function AskName() {
  console.log("WELCOME TO THE " + title); // Display the bot title
  // Ask the user for their name (or to type "exit" to quit)
  readline.question('Hello, what is your name? (type "exit" to quit): ', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("Thanks for reading, BYE!"); // Farewell message
      readline.close(); // Close the input stream to end the program
      return;
    }

    // Assign the input string (user's name) to the myName variable
    myName = input;

    // After getting the name, start the conversation loop
    AskFunction();
  });
}

// Start the program by asking for the user's name
AskName();

// 1. The program introduces iteself with a title.
// 2. The program asks for the user's name.
// 3. After typing your name and pressing Enter, the program greets you with your name and asks to tell something about yourself.
// 4. The program repeats what you've said and encourages you to share more.
// 5. The program keeps track of how many times you've chatted.
// 6. After 5 interactions, the program tells you that you've reached the maximum limit and asks for payment based on the number of times you've chatted.
// 7. At any point, you can type "exit" to end the conversation and receive a farewell message along with the total number of interactions.

