const { SlashCommandBuilder } = require("@discordjs/builders");
const { exec } = require("node:child_process");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("info")
    .setDescription("Shows the information of the server."),
  async execute(interaction, client, Discord) {
    const msg = interaction.reply({
      content: "Fetching information...",
      ephemeral: true,
    })
    exec("python api.py info", (error, stdout, stderr) => {
      if (error || stderr) {
        console.error(error || stderr);
        return;
      }
      let obj = JSON.parse(stdout);
      const embed = new Discord.MessageEmbed()
        .setTitle("Server Information")
        .setColor("#0099ff")
        .setThumbnail(interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }))
        .addField("Name", `\`\`\`yaml\n${obj.name}\n\`\`\``, true)
        .addField("IP", `\`\`\`yaml\n${obj.ip}\n\`\`\``, true)
        .addField("Port", `\`\`\`yaml\n${obj.port}\n\`\`\``, true)
        .addField("Version", `\`\`\`yaml\n${obj.version}\n\`\`\``, true)
        .addField("Max Players", `\`\`\`yaml\n${obj.slots}\n\`\`\``, true)
        .addField("Software", `\`\`\`yaml\n${obj.software}\n\`\`\``, true)
        .setFooter(`Lanthanum SMP | ${interaction.user.tag} used /info`, interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }));
      interaction.channel.send({
        embeds: [embed],
      });
    });
  },
};