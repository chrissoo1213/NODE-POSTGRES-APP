const app = require("./app");
const { connectDB, sequelize } = require("./config/database");
const config = require("./config/config");

const start = async () => {
  await connectDB();
  await sequelize.sync();
  
  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });
};

start();
