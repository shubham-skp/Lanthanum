const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Shows the help menu."),
  async execute(interaction, client, Discord) {
    const embed = new Discord.MessageEmbed()
      .setTitle("Help Menu")
      .setColor("#0099ff")
      .setThumbnail(
        interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 })
      )
      .addField("/info", "\`\`\`yaml\nShows the information of the server\n\`\`\`.", true)
      .addField("/ip", "\`\`\`yaml\nShows the IP Address of the server.\n\`\`\`", true)
      .addField("/ops", "\`\`\`yaml\nShows the Opertors of the server.\n\`\`\`", true)
      .addField("/ping", "\`\`\`yaml\nShows the ping of the server.\n\`\`\`", true)
      .addField("/restart", "\`\`\`yaml\nRestarts the server.\n\`\`\`", true)
      .addField("/start", "\`\`\`yaml\nStarts the server.\n\`\`\`", true)
      .addField("/stop", "\`\`\`yaml\nStops the server.\n\`\`\`", true)
      .addField("/status", "\`\`\`yaml\nShows the status of the server.\n\`\`\`", true)
      .setFooter(
        `Lanthanum SMP`,
        interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 })
      );
    interaction.reply({
      embeds: [embed],
    });
  },
};
