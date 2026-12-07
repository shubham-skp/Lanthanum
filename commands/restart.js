const { SlashCommandBuilder } = require("@discordjs/builders");
const { exec } = require("node:child_process");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("restart")
        .setDescription("Restarts the server."),    
    async execute(interaction, client, Discord) {
        if(!interaction.member.permissions.has(Permissions.FLAGS.ADMINISTRATOR)) 
            return interaction.reply("You do not have permission to use this command.");
        exec("python api.py restart", (error, stdout, stderr) => {
            if (error || stderr) {
                console.error(error || stderr);
                return;
            }
            client.channels.cache.get("997863436207800390").send(`${interaction.user.tag} | ${interaction.user.id} used /restart`);
            console.log(stdout);
        });

        interaction.reply({
            content: "Wait for 3-4 minutes for the server to restart. The server will be online shortly.\n\n||The owner and admins can know who is restarting the server.||",
            ephemeral: true,
        });
    }
};