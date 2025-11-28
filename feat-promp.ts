// Test2.ts - Interactive greeting (name and age) with prompt-sync and validation
// Run with: npx ts-node Exercise/Test2.ts  OR  npx tsc && node Exercise/Test2.js

import promptSync = require('prompt-sync');

export type PromptFn = (promptText: string) => string;
export type LoggerFn = (message: string) => void;

const defaultPrompt: PromptFn = promptSync({ sigint: true });

export function askNonEmpty(promptText: string, prompt: PromptFn = defaultPrompt, logger: LoggerFn = console.log): string {
  while (true) {
    const input = prompt(promptText);
    if (input !== null && input.trim().length > 0) {
      return input.trim();
    }
    logger('Input cannot be empty. Please try again.');
  }
}

export function askNonNegativeInt(promptText: string, prompt: PromptFn = defaultPrompt, logger: LoggerFn = console.log): number {
  while (true) {
    const raw = prompt(promptText);
    const n = Number(raw);
    if (Number.isFinite(n) && Number.isInteger(n) && n >= 0) {
      return n;
    }
    logger('Please enter a valid non-negative integer.');
  }
}

export function main(prompt: PromptFn = defaultPrompt, logger: LoggerFn = console.log): void {
  const name: string = askNonEmpty('Enter your name: ', prompt, logger);
  const age: number = askNonNegativeInt('Enter your age: ', prompt, logger);

  const greeting: string = `Hello, my name is ${name} and I am ${age} years old.`;
  logger(greeting);
}

if (require.main === module) {
  // Only execute interactively when run directly (not when imported for testing)
  main();
}
