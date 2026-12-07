require("dotenv").config();

module.exports = {
  name: "ready",
  once: true,
  execute(client, commands) {
    console.log(
      `=> ${client.user.tag} is ready in ${
        client.guilds.cache.size
      } servers with ${client.users.cache.size} ${
        client.users.cache.size <= 1 ? "user" : "users"
      }.`
    );
    require("../src/regiter")(commands);
  },
};
