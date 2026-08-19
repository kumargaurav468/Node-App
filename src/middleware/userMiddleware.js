const { verifyToken } = require("../utils/jwt");

const userMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("Auth Header:", authHeader);
    if (!authHeader) {
      return res.status(401).json({
        message: "Token not found",
      });
    }
    const [bearer, token] = authHeader.split(" ");
    console.log("Received Token:", token);
    if (bearer !== "Bearer" || !token) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }
    const isValidToken = verifyToken(token);
    console.log("Verified User:", isValidToken);
    req.user = isValidToken;
    next();
  } catch (error) {
    console.error(error.message);
    return res.status(401).json({ message: "Invalid Token" });
  }
};

module.exports = { userMiddleware };
