/**
 * Mini AI Programming Assignment: OpenAI API Hello World
 *
 * This demonstrates basic OpenAI API integration using the Agents SDK.
 * Extracted from the Palette AI project's SafetyValidator agent.
 */

// Import the 'run' helper function in addition to 'Agent'
import { Agent, run } from "@openai/agents";
import * as dotenv from "dotenv";

// Load environment variables (OPENAI_API_KEY)
dotenv.config();

/**
 * Simple "Hello World" agent that generates creative greetings
 * using OpenAI's GPT-4 model
 */
async function createGreetingAgent() {
  // Initialize OpenAI Agent with configuration
  const greetingAgent = new Agent({
    name: "Creative Greeter",
    model: "gpt-4o-mini", // Using GPT-4 mini for cost efficiency
    instructions: `You are a creative greeting generator.
    Generate unique, fun "Hello World" messages that showcase different styles:
    - Classic programming style
    - Poetic style
    - Cooking/culinary style (since this is from a recipe app)
    - Scientific style

    Keep it short (2-3 sentences max) and engaging.`,
  });

  return greetingAgent;
}

/**
 * Main execution function
 */
async function main() {
  console.log("OpenAI API Hello World Demo\n");
  console.log("Creating greeting agent...\n");

  try {
    // Create the agent
    const agent = await createGreetingAgent();

    // Different greeting styles to test
    const prompts = [
      "Generate a classic programmer's Hello World",
      "Generate a poetic Hello World about cooking",
      "Generate a scientific Hello World about food chemistry",
    ];

    // Test each prompt
    for (const prompt of prompts) {
      console.log(`\nPrompt: ${prompt}`);
      console.log("─".repeat(60));

      // Make API call to OpenAI using the 'run' helper function
      // Pass the agent as the first argument and the prompt as the second
      const response = await run(agent, prompt);

      // Access the response text on the 'finalOutput' property
      console.log(`\nResponse:\n${response.finalOutput}\n`);
      console.log("─".repeat(60));
    }

    console.log("\nSuccessfully completed OpenAI API calls!");
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    throw error;
  }
}

// Run the demo
main();