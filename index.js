require("http")
  .createServer((req, res) => {
    res.write("Lanthanum");
    res.end();
  })
  .listen(8080);
const { Client, Intents } = require("discord.js");
global.Discord = require("discord.js");
//const AllIntents = new Intents(32509);
//AllIntents.remove(4096);
global.client = new Client({
  intents: [
    Intents.FLAGS.GUILDS,
    Intents.FLAGS.GUILD_MESSAGES,
    Intents.FLAGS.GUILD_MEMBERS,
    Intents.FLAGS.GUILD_PRESENCES,
    Intents.FLAGS.GUILD_MESSAGE_REACTIONS
  ],
  disableMentions: "everyone",
});
client.config = require("./config");
require("./src/loader");
client.login(client.config.app.token);