require("dotenv").config();
const PORT = process.env.PORT;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;

if (!JWT_SECRET) {
  throw new Error("Secret key is not defined in environment variables");
}
module.exports = { PORT, JWT_SECRET, JWT_EXPIRES_IN };
