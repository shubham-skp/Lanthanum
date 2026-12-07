const { Collection } = require("discord.js");
const fs = require("fs");

console.log("Loading Events...");
const eventFiles = fs
  .readdirSync("events")
  .filter((file) => file.endsWith(".js"));
for (const file of eventFiles) {
  const event = require(`../events/${file}`);
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, commands));
  } else {
    client.on(event.name, (...args) => event.execute(...args, commands));
  }
  console.log(`-> Loaded Event - ${file}`);
}

console.log("Loading Commands...");
const commandFiles = fs
  .readdirSync("commands")
  .filter((file) => file.endsWith(".js"));
const commands = [];
client.commands = new Collection();
for (const file of commandFiles) {
  const command = require(`../commands/${file}`);
  commands.push(command.data.toJSON());
  client.commands.set(command.data.name, command);
  console.log(`-> Loaded Command - ${file}`);
}
