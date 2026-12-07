module.exports = {
  name: "interactionCreate",
  async execute(interaction) {
    if (!interaction.isCommand()) return;
    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) return;
    try {
      await command.execute(interaction, client, Discord);
    } catch (error) {
      if (error) console.error(error);
      await interaction.reply({
        content: "Something went wrong!",
        ephemeral: true,
      });
    }
  },
};
