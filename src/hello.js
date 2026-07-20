export function greeting(name, language = "en", shout = false) {
  let message;

  if (language === "es") {
    if (!name || !name.trim()) {
      message = "Hola, mundo!";
    } else {
      message = `Hola, ${name.trim()}!`;
    }
  } else {
    if (!name || !name.trim()) {
      message = "Hello, world!";
    } else {
      message = `Hello, ${name.trim()}!`;
    }
  }

  return shout ? message.toUpperCase() : message;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const shout = args.includes("--shout");
  const positionalArgs = args.filter((a) => a !== "--shout");
  console.log(greeting(positionalArgs[0], positionalArgs[1], shout));
}
