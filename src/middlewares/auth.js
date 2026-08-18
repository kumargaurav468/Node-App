const adminAuth = (req, res, next) => {
  console.log("Admin getting checked");
  const token = "abx";
  const isAdminAuthorized = token === "abx";
  if (!isAdminAuthorized) {
    res.status(401).send("Unauthorized");
  } else {
    next();
  }
};

module.exports = { adminAuth };
