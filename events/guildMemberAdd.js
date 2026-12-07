module.exports = {
  name: "guildMemberAdd",
  async execute(member) {
    console.log(`[+] ${member.user.tag} has joined ${member.guild.name}`);
    if (member.guild.id !== "996250976287735839") return;
    if (member.user.bot) {
      setTimeout(() => {
        if (member.roles.cache.some(role => role.id === "996264820791857152")) {
            member.roles.remove("996264820791857152");
            member.roles.add("996265241639927819")
        }
      }, 2000);
      return;
    }
    client.channels.cache
      .get("996250976782655520")
      .send(`**[+]** ${member.user} has joined ${member.guild.name}`);
  },
};
