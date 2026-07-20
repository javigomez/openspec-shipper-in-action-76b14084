export function greeting(name, language = "en") {
  if (language === "es") {
    if (!name || !name.trim()) {
      return "Hola, mundo!";
    }
    return `Hola, ${name.trim()}!`;
  }
  if (!name || !name.trim()) {
    return "Hello, world!";
  }
  return `Hello, ${name.trim()}!`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(greeting(process.argv[2], process.argv[3]));
}
