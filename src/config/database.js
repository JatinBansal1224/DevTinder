const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDb = async () => {
  const url =
    "mongodb+srv://2025mussoorie_db_user:veJlSE8MTgsbOAAw@cluster0.nlqx3wb.mongodb.net/devTinder";
  await mongoose.connect(url);
};

module.exports = connectDb;