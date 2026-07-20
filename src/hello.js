export function greeting(name) {
  if (!name || !name.trim()) {
    return "Hello, world!";
  }
  return `Hello, ${name.trim()}!`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(greeting(process.argv[2]));
}
