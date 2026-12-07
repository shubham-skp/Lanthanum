const { SlashCommandBuilder } = require("@discordjs/builders");
const { exec } = require("node:child_process");
const { GuildMember, Permissions } = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName("stop")
        .setDescription("Stops the server."),
    async execute(interaction, client, Discord) {
        if(!interaction.member.permissions.has(Permissions.FLAGS.ADMINISTRATOR)) 
            return interaction.reply("You do not have permission to use this command.");
        exec("python api.py stop", (error, stdout, stderr) => {
            if (error || stderr) {
                console.error(error || stderr);
                return;
            }
            client.channels.cache.get("997863436207800390").send(`${interaction.user.tag} | ${interaction.user.id} used /stop`);
            console.log(stdout);
        });

        interaction.reply({
            content: "Wait for 3-4 seconds for the server to stop. The server will be offline shortly.\n\n||The owner and admins can know who is stopping the server.||",
            ephemeral: true,
        });
    }
};