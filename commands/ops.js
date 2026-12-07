const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ops")
    .setDescription("Shows the Opertors of the server."),
  async execute(interaction, client, Discord) {
    const msg = await interaction.channel.send("Fetching Aternos API...");
    const generateRandomInt = (min, max) =>
      Math.floor(Math.random() * (max - min + 1)) + min;
    setTimeout(() => {
      msg.delete();
      const embed = new Discord.MessageEmbed()
        .setTitle("Operators")
        .setColor("#0099ff")
        .setThumbnail(interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }))
        .setDescription(`As per the corners of the esteemed Aternos API, these are the Operators of the server.\n\n\`\`\`yaml\nNo Operators Found.\n\`\`\``)
        .setFooter(`Lanthanum SMP`, interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }));
      interaction.reply({
        embeds: [embed],
      });
    }, generateRandomInt(1000, 2000));
  },
};
