const path = require("path");
const dotenv = require("dotenv");

const env = process.env.NODE_ENV || "dev";

dotenv.config({
  path: path.resolve(process.cwd(), `.env.${env}`)
});

module.exports = {
  env,
  port: process.env.PORT,
  db: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    pass: process.env.DB_PASS,
  }
};
