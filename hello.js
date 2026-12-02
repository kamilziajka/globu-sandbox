const args = process.argv.slice(2);
const shout = args.includes('--shout');
const name = args.find((arg) => arg !== '--shout');

const greeting = name ? `Hello, ${name}, from Globu` : 'Hello from Globu';

console.log(shout ? greeting.toUpperCase() : greeting);
