const { SlashCommandBuilder } = require("@discordjs/builders");
const ip = "LanthanumMC.aternos.me:42364";

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ip")
    .setDescription("Shows the IP of the server."),
  async execute(interaction, client, Discord) {
    const embed = new Discord.MessageEmbed()
      .setTitle("Server IP")
      .setColor("#0099ff")
      .setThumbnail(interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }))
      .addField("For Java", `\`\`\`yaml\nIP: ${ip}\n\`\`\``, false)
      .addField("For Bedrock/Pocket", `\`\`\`yaml\nIP: ${ip.split(":")[0]}\nPort: ${ip.split(":")[1]}\n\`\`\``, false)
      .setFooter(`Lanthanum SMP`, interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }));
    interaction.reply({
      embeds: [embed],
    });

  },
};
