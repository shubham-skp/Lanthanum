const { SlashCommandBuilder } = require("@discordjs/builders");
const { exec } = require("node:child_process");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("start")
    .setDescription("Starts the server."),
  async execute(interaction, client, Discord) {
    exec("python api.py start", (error, stdout, stderr) => {
      if (error || stderr) {
        console.error(error || stderr);
        return;
      }
      client.channels.cache.get("997863436207800390").send(`${interaction.user.tag} | ${interaction.user.id} used /start`);
      console.log(stdout);
    });

    interaction.reply({
      content: "Wait for 3-4 minutes for the server to start. The server will be online shortly.\n\n||The owner and admins can know who is starting the server.||",
      ephemeral: true,
    });
  },
};
