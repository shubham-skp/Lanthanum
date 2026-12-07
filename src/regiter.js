const { REST } = require("@discordjs/rest");
const { Routes } = require("discord-api-types/v9");
const rest = new REST({
  version: "9",
}).setToken(client.config.app.token);

async function register(commands) {
  try {
    if (client.config.app.mode === "production") {
      await rest.put(Routes.applicationCommands(client.user.id), {
        body: commands,
      });
      console.log("[/] Successfully loaded commands globally!");
    } else {
      await rest.put(
        Routes.applicationGuildCommands(client.user.id, "996250976287735839"),
        {
          body: commands,
        }
      );
      console.log("[/] Successfully loaded commands locally!");
    }
  } catch (error) {
    if (error) console.log(error);
  }
}

module.exports = register;
