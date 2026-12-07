const { SlashCommandBuilder } = require("@discordjs/builders");
const { exec } = require("node:child_process");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("status")
        .setDescription("Shows the status of the server."),
    async execute(interaction, client, Discord) {
        interaction.reply({
            content: "Fetching status...",
            ephemeral: true,
        });
        exec("python api.py status", (error, stdout, stderr) => {
            if (error || stderr) {
                console.error(error || stderr);
                return;
            }
            client.channels.cache.get("997863436207800390").send(`${interaction.user.tag} | ${interaction.user.id} used /status`);
            console.log(stdout);

            let result = JSON.parse(stdout);

            let obj = {
                offline: "https://i.imgur.com/ecg6qZw.png",
                online: "https://i.imgur.com/65Zd6VH.png",
            }

            const embed = new Discord.MessageEmbed();
            embed.setAuthor("Server Status", result.status === "offline" ? obj.offline : obj.online)
            embed.setColor(result.status === "offline" ? "#ff0000" : "#00ff00")
            if(result.status === "offline") {
                embed.setDescription("The server is offline.");
            }else{
                embed.setDescription("The server is online.");
                embed.addField("Players", `\`\`\`yaml\n${result["srv-info"].players}/${result["srv-info"].slots}\n\`\`\``, true);
                embed.addField("Max RAM", `\`\`\`yaml\n${result["srv-info"].ram}\`\`\``, true);
            }
            embed.setFooter(`Lanthanum SMP | ${interaction.user.tag} used /status`, interaction.guild.iconURL({ format: "png", dynamic: true, size: 1024 }));
            interaction.channel.send({
                embeds: [embed],
            })        
        });
    }
};